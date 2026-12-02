// Sélection de texte → « Définition ? » ou « Demander à l'IA » (pages de chapitre, voir
// SelectionGlossaire.astro).
//
// Quand le texte sélectionné dans le contenu correspond à un terme, un symbole ou un alias du
// glossaire (sans tenir compte des majuscules ni des accents), une petite puce « Définition ? »
// apparaît sous la sélection. Un clic ouvre la bulle de définition ; si plusieurs entrées
// correspondent (« n », « F »…), la bulle propose d'abord la liste.
// L'index des clés est inclus dans la page (généré au build). Le contenu des bulles vient de
// /glossaire.json (fichier statique du site, généré au build), chargé seulement quand une
// puce apparaît.
//
// Le glossaire répond toujours en premier. Si rien ne correspond, la puce devient « Demander à
// l'IA » : un clic envoie la sélection (300 caractères au plus) et le titre du chapitre à la
// route /api/expliquer du site (functions/api/expliquer.js, Workers AI). La réponse est affichée
// en texte brut. Une seule demande à la fois, avec une pause de 3 s entre deux demandes. Si la
// route n'existe pas (astro dev) ou échoue, seule la bulle affiche un message d'erreur.
import { fermerBulle, bulleOuverte, ouvrirBulle } from './glossaire-bulle';
import { normaliser, texteSymbole } from './glossaire-valider.mjs';

interface IndexSelection {
  cles: Record<string, string[]>;
  symboles: Record<string, string[]>;
  termes: Record<string, string>;
  chapitres: Record<string, string>;
}

const LONGUEUR_MAX = 60;
const DELAI = 250;
// Zones où la sélection est ignorée : champs de saisie, recherche, bulles du glossaire.
const IGNORER =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), dialog, .terme-bulle, .gl-puce, [data-glossaire-ignorer]';

// Assistant IA
const LONGUEUR_MAX_IA = 300;
const PAUSE_IA = 3000;
const DELAI_MAX_IA = 20000;
const INDISPONIBLE = 'L’assistant est indisponible pour le moment.';
const NOTE_IA = 'Réponse générée par une IA, à vérifier dans le cours.';

let contenus: Promise<Record<string, string> | null> | undefined;
function chargerContenus() {
  contenus ??= fetch('/glossaire.json')
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  return contenus;
}

const echapper = (texte: string) =>
  texte.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const pause = (ms: number) => new Promise((fin) => window.setTimeout(fin, ms));

/** Élément <span class="…"> contenant du texte brut (jamais interprété comme du HTML). */
function span(classe: string, texte = ''): HTMLSpanElement {
  const el = document.createElement('span');
  el.className = classe;
  el.textContent = texte;
  return el;
}

/** Deux plages qui couvrent exactement le même texte. */
function memePlage(a: Range | null, b: Range | null): boolean {
  if (!a || !b) return false;
  try {
    return a.compareBoundaryPoints(Range.START_TO_START, b) === 0 && a.compareBoundaryPoints(Range.END_TO_END, b) === 0;
  } catch {
    return false; // plages dans des documents différents
  }
}

/** Texte d'une plage : chaque formule KaTeX entière est remplacée par son code LaTeX. */
function texteDeLaPlage(plage: Range): string {
  const debut = (plage.startContainer instanceof Element ? plage.startContainer : plage.startContainer.parentElement)?.closest('.katex');
  const fin = (plage.endContainer instanceof Element ? plage.endContainer : plage.endContainer.parentElement)?.closest('.katex');
  // Sélection à l'intérieur d'une seule formule : on prend la formule entière.
  if (debut && debut === fin) return debut.querySelector('annotation')?.textContent ?? '';
  const morceau = plage.cloneContents();
  for (const k of morceau.querySelectorAll('.katex')) k.replaceWith(k.querySelector('annotation')?.textContent ?? '');
  // Restes de formules coupées (la partie MathML, cachée, doublerait le texte) et copies
  // masquées du LaTeX destinées à la recherche du site.
  for (const m of morceau.querySelectorAll('.katex-mathml, annotation, .tex-index')) m.remove();
  return morceau.textContent ?? '';
}

export function activerSelection() {
  const donnees = document.getElementById('glossaire-index');
  const zone = document.getElementById('contenu');
  if (!donnees || !zone || !window.getSelection) return;
  let index: IndexSelection;
  try {
    index = JSON.parse(donnees.textContent ?? '');
  } catch {
    return;
  }
  const titreChapitre = donnees.dataset.chapitre || document.title;

  const puce = document.createElement('button');
  puce.type = 'button';
  puce.className = 'gl-puce';
  puce.textContent = 'Définition ?';
  puce.hidden = true;
  const bulle = document.createElement('div');
  bulle.className = 'terme-bulle gl-bulle-selection';
  bulle.id = 'glossaire-bulle-selection';
  bulle.setAttribute('role', 'tooltip');
  bulle.setAttribute('data-pagefind-ignore', '');
  puce.setAttribute('aria-describedby', bulle.id);
  document.body.append(puce, bulle);

  let ids: string[] = [];
  /** « glossaire » : la puce ouvre une définition ; « ia » : elle interroge l'assistant. */
  let mode: 'glossaire' | 'ia' = 'glossaire';
  let question = '';
  /** Sélection qui a fait apparaître la puce, et celle à côté de laquelle la bulle s'ouvre. */
  let plage: Range | null = null;
  let plageBulle: Range | null = null;
  let minuteur: number | undefined;
  let boutonEnfonce = false;
  /** Numéro du contenu affiché dans la bulle : une réponse arrivée trop tard n'écrase rien. */
  let affichage = 0;
  let iaEnCours = false;
  /** Heure (Date.now) à partir de laquelle une nouvelle demande peut partir. */
  let iaProchaine = 0;
  const reponsesIA = new Map<string, string>();

  /** Entrées correspondant à un texte : d'abord celles du chapitre ouvert, puis les symboles de même casse. */
  function chercher(texte: string): string[] {
    const brut = texte.replace(/\s+/g, ' ').trim();
    if (!brut || brut.length > LONGUEUR_MAX) return [];
    const simple = texteSymbole(brut);
    const norm = normaliser(brut);
    let trouves = [...(index.symboles[brut] ?? []), ...(index.symboles[simple] ?? []), ...(index.cles[norm] ?? []), ...(index.cles[normaliser(simple)] ?? [])];
    if (!trouves.length) {
      // Pluriel simple : « masses molaires » → « masse molaire ».
      const singulier = norm.replace(/([a-z]{3,})[sx](?=\s|$)/g, '$1');
      trouves = index.cles[singulier] ?? [];
    }
    const ici = (id: string) => (index.chapitres?.[id] && location.pathname.startsWith(index.chapitres[id]) ? 0 : 1);
    return [...new Set(trouves)].sort((a, b) => ici(a) - ici(b));
  }

  /** Dernière ligne de la sélection (la puce et la bulle se placent dessous). */
  function rectangle(r: Range | null): DOMRect | null {
    if (!r) return null;
    const rects = r.getClientRects();
    return rects.length ? rects[rects.length - 1] : r.getBoundingClientRect();
  }

  function placerPuce() {
    const rect = rectangle(plage);
    if (puce.hidden || !rect) return;
    const tactile = window.matchMedia('(pointer: coarse)').matches;
    // Sur téléphone, on laisse la place aux poignées de sélection.
    const ecart = tactile ? 30 : 8;
    const largeurVue = document.documentElement.clientWidth;
    const { width, height } = puce.getBoundingClientRect();
    let haut = rect.bottom + ecart;
    if (haut + height > window.innerHeight - 8) haut = rect.top - ecart - height;
    const gauche = Math.max(8, Math.min(rect.right - width / 2, largeurVue - width - 8));
    puce.style.left = `${Math.round(gauche)}px`;
    puce.style.top = `${Math.round(Math.max(8, haut))}px`;
  }

  /** Puce « Demander à l'IA » désactivée pendant une demande (elle garde le focus). */
  function majPuce() {
    if (mode === 'ia' && iaEnCours) puce.setAttribute('aria-disabled', 'true');
    else puce.removeAttribute('aria-disabled');
  }

  function cacherPuce() {
    puce.hidden = true;
    ids = [];
    plage = null;
  }

  function analyser() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return cacherPuce();
    const r = sel.getRangeAt(0);
    const conteneur = r.commonAncestorContainer;
    const el = conteneur instanceof Element ? conteneur : conteneur.parentElement;
    const actif = document.activeElement;
    if (!el || !zone!.contains(el) || el.closest(IGNORER) || actif?.closest('input, textarea, [contenteditable]')) return cacherPuce();
    const texte = texteDeLaPlage(r);
    const trouves = chercher(texte);
    if (trouves.length) {
      mode = 'glossaire';
      ids = trouves;
      puce.textContent = 'Définition ?';
      void chargerContenus();
    } else {
      // Rien dans le glossaire : on propose l'assistant (sélection courte, avec au moins une lettre ou un chiffre).
      const brut = texte.replace(/\s+/g, ' ').trim();
      if (!brut || brut.length > LONGUEUR_MAX_IA || !/[\p{L}\p{N}]/u.test(brut)) return cacherPuce();
      mode = 'ia';
      ids = [];
      question = brut;
      puce.textContent = 'Demander à l’IA';
    }
    plage = r.cloneRange();
    majPuce();
    puce.hidden = false;
    placerPuce();
  }

  function planifier() {
    window.clearTimeout(minuteur);
    if (boutonEnfonce) return;
    minuteur = window.setTimeout(analyser, DELAI);
  }

  async function afficher(id: string) {
    const jeton = ++affichage;
    const titre = index.termes[id] ?? id;
    bulle.innerHTML = `<span class="gl-entete"><span class="gl-terme">${echapper(titre)}</span></span><span class="gl-definition">Chargement…</span>`;
    const tous = await chargerContenus();
    if (jeton !== affichage) return;
    bulle.innerHTML =
      tous?.[id] ??
      `<span class="gl-entete"><span class="gl-terme">${echapper(titre)}</span></span><a class="gl-lien" href="/glossaire/#${encodeURIComponent(id)}">Voir la définition dans le glossaire</a>`;
    ouvrir();
  }

  // Ouvre la bulle (ou la replace si son contenu a changé), à côté de la sélection du clic.
  function ouvrir() {
    ouvrirBulle({ bulle, ancre: () => rectangle(plageBulle), declencheur: puce, epinglee: true });
  }

  function afficherListe(liste: string[]) {
    affichage += 1;
    bulle.innerHTML =
      `<span class="gl-entete"><span class="gl-terme">Plusieurs définitions</span></span>` +
      `<span class="gl-choix">${liste
        .map((id) => `<button type="button" data-id="${echapper(id)}">${echapper(index.termes[id] ?? id)}</button>`)
        .join('')}</span>`;
    ouvrir();
  }

  /** Réponse de l'assistant pour une sélection, ou null si elle n'a pas pu être obtenue. */
  async function interrogerIA(texte: string): Promise<string | null> {
    const attente = iaProchaine - Date.now();
    if (attente > 0) await pause(attente);
    const controle = new AbortController();
    const delai = window.setTimeout(() => controle.abort(), DELAI_MAX_IA);
    try {
      const r = await fetch('/api/expliquer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texte, chapitre: titreChapitre }),
        signal: controle.signal,
      });
      // 403, 404 (pas de route, par exemple avec astro dev), 429, 500… : message d'erreur.
      if (!r.ok) return null;
      const donnees = await r.json();
      const reponse = typeof donnees?.reponse === 'string' ? donnees.reponse.trim() : '';
      return reponse || null;
    } catch {
      return null; // réseau coupé, délai dépassé, réponse illisible
    } finally {
      window.clearTimeout(delai);
    }
  }

  /** Bulle de l'assistant : la question, puis « Réflexion en cours… », remplacé par la réponse. */
  async function demanderIA(texte: string) {
    const jeton = ++affichage;
    bulle.replaceChildren();
    const entete = span('gl-entete');
    entete.append(span('gl-terme', 'Explication de l’IA'));
    const zoneReponse = span('gl-definition gl-ia-reponse');
    // Lue par les lecteurs d'écran quand la réponse remplace « Réflexion en cours… ».
    zoneReponse.setAttribute('aria-live', 'polite');
    bulle.append(entete, span('gl-ia-question', `« ${texte} »`), zoneReponse);

    const cle = `${titreChapitre}\n${texte}`;
    let reponse = reponsesIA.get(cle) ?? null;
    const dejaConnue = reponse !== null;
    if (!dejaConnue) {
      zoneReponse.textContent = 'Réflexion en cours…';
      ouvrir();
      iaEnCours = true;
      majPuce();
      reponse = await interrogerIA(texte);
      iaEnCours = false;
      iaProchaine = Date.now() + PAUSE_IA;
      majPuce();
      if (reponse) reponsesIA.set(cle, reponse);
      // Entre-temps, la bulle a affiché autre chose : on n'écrase rien.
      if (jeton !== affichage) return;
    }
    zoneReponse.textContent = reponse ?? INDISPONIBLE;
    zoneReponse.classList.toggle('gl-ia-erreur', !reponse);
    if (reponse) bulle.append(span('gl-ia-note', NOTE_IA));
    // Bulle refermée pendant la demande : elle ne se rouvre pas toute seule.
    if (dejaConnue || bulleOuverte()?.bulle === bulle) ouvrir();
  }

  // Le bouton ne doit pas effacer la sélection en prenant le focus (souris).
  puce.addEventListener('mousedown', (e) => e.preventDefault());
  puce.addEventListener('click', () => {
    // Demande en cours : les clics suivants sont ignorés (une seule requête à la fois).
    if (puce.getAttribute('aria-disabled') === 'true') return;
    // Second clic pour la même sélection : on referme ; pour une autre sélection, on l'affiche.
    if (bulleOuverte()?.bulle === bulle && memePlage(plage, plageBulle)) {
      fermerBulle();
      return;
    }
    plageBulle = plage;
    if (mode === 'ia') void demanderIA(question);
    else if (ids.length === 1) void afficher(ids[0]);
    else if (ids.length > 1) afficherListe(ids);
  });
  bulle.addEventListener('click', (e) => {
    const choix = (e.target as Element).closest<HTMLButtonElement>('button[data-id]');
    if (choix?.dataset.id) void afficher(choix.dataset.id);
  });

  document.addEventListener('selectionchange', planifier);
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && !puce.contains(e.target as Node)) boutonEnfonce = true;
  });
  document.addEventListener('pointerup', () => {
    if (!boutonEnfonce) return;
    boutonEnfonce = false;
    planifier();
  });
  document.addEventListener('keyup', (e) => {
    if (e.shiftKey || e.key.startsWith('Arrow')) planifier();
  });
  window.addEventListener('scroll', placerPuce, { capture: true, passive: true });
  window.addEventListener('resize', placerPuce, { passive: true });
}
