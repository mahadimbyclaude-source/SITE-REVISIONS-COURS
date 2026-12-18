// « Exercices faits » : une case « Fait » sur chaque exercice du site, mémorisée dans le
// navigateur (localStorage), et un compteur « 3 exercices faits sur 8 » en haut des onglets.
//
// La clé d'un exercice est l'identifiant de son fichier (premiere/maths/suites/exercices/ctl-07-…) :
// un exercice coché l'est aussi sur les autres pages où il apparaît (exercices personnalisés).
//
// Balisage attendu :
//   input[data-exo-fait="<id>"]   dans label.exo-fait[hidden], dans article.exo (exercice-html.ts)
//   [data-progression]            compteur caché (ProgressionExercices.astro), avec
//     [data-progression-texte]    le texte, et [data-progression-jauge] la barre
//
// Avec un compte, la liste est aussi enregistrée dans le compte (voir compte/synchro.ts).
//
// Points : une case qui porte data-points (exercice du site qui rapporte des points) est envoyée
// tout de suite au serveur quand ce navigateur est connecté (compte/points.ts) : message
// « +20 points » et total du bandeau mis à jour. Serveur injoignable : la case reste cochée et
// part avec la synchronisation habituelle (les points seront comptés à ce moment-là). Refus du
// serveur (trop de changements d'un coup…) : la case est remise comme avant, avec un message.

import { oublierConnexion, pseudoConnecte } from './compte/api';
import { signalerModification } from './compte/modifications';
import { annoncer, envoyerCase, formaterPoints, memoriserTotal } from './compte/points';

const CLE = 'exercices-faits';
// Préférence « Masquer les exercices faits », commune à tous les onglets d'exercices.
const CLE_MASQUER = 'masquer-exercices-faits';

function lireMasquer() {
  try {
    return localStorage.getItem(CLE_MASQUER) === 'oui';
  } catch {
    return false;
  }
}

function ecrireMasquer(masquer: boolean) {
  try {
    if (masquer) localStorage.setItem(CLE_MASQUER, 'oui');
    else localStorage.removeItem(CLE_MASQUER);
  } catch {
    // Stockage indisponible : la case marche quand même, sans mémoire.
  }
}

export function lireFaits(): Set<string> {
  try {
    const donnees = JSON.parse(localStorage.getItem(CLE) ?? 'null');
    const ids: unknown[] = Array.isArray(donnees?.ids) ? donnees.ids : [];
    return new Set(ids.filter((id): id is string => typeof id === 'string'));
  } catch {
    return new Set();
  }
}

/** synchroniser : faux quand le serveur a déjà reçu le changement (route des points). */
function ecrireFaits(faits: Set<string>, { synchroniser = true } = {}) {
  try {
    if (faits.size === 0) localStorage.removeItem(CLE);
    else localStorage.setItem(CLE, JSON.stringify({ version: 1, ids: [...faits].sort() }));
  } catch {
    // Stockage indisponible (navigation privée…) : les cases marchent quand même, sans mémoire.
    return;
  }
  if (synchroniser) signalerModification(CLE);
}

let conseilDonne = false;

/** Visiteur sans compte qui coche un exercice à points : une seule fois par page. */
function conseillerConnexion() {
  if (conseilDonne) return;
  conseilDonne = true;
  annoncer('Connecte-toi pour gagner des points.', { lien: { href: '/compte/', texte: 'Se connecter' }, duree: 6000 });
}

export function texteProgression(faits: number, total: number) {
  if (total > 0 && faits === total) return `Tous les exercices sont faits (${total} sur ${total})`;
  const s = faits > 1 ? 's' : '';
  return `${faits} exercice${s} fait${s} sur ${total}`;
}

export function activerExercicesFaits() {
  const cases = [...document.querySelectorAll<HTMLInputElement>('input[data-exo-fait]')];
  if (cases.length === 0) return;
  const progression = document.querySelector<HTMLElement>('[data-progression]');
  const texte = progression?.querySelector<HTMLElement>('[data-progression-texte]');
  const jauge = progression?.querySelector<HTMLElement>('[data-progression-jauge]');
  const ids = new Set(cases.map((c) => c.dataset.exoFait!));
  let faits = lireFaits();

  function afficher() {
    for (const c of cases) {
      const fait = faits.has(c.dataset.exoFait!);
      c.checked = fait;
      c.closest('article.exo')?.toggleAttribute('data-fait', fait);
    }
    if (progression && texte && jauge) {
      const n = [...ids].filter((id) => faits.has(id)).length;
      texte.textContent = texteProgression(n, ids.size);
      jauge.style.width = `${(100 * n) / ids.size}%`;
      progression.toggleAttribute('data-complet', n === ids.size);
      progression.hidden = false;
    }
  }

  function changer(id: string, fait: boolean, options?: { synchroniser?: boolean }) {
    if (fait) faits.add(id);
    else faits.delete(id);
    ecrireFaits(faits, options);
    afficher();
  }

  async function envoyerAuCompte(c: HTMLInputElement, id: string, fait: boolean, points: number) {
    const etiquette = c.closest<HTMLElement>('label.exo-fait');
    etiquette?.setAttribute('aria-busy', 'true');
    const r = await envoyerCase(id, fait);
    etiquette?.removeAttribute('aria-busy');
    if (r.statut === 200 && r.donnees) {
      memoriserTotal(r.donnees.total);
      if (r.donnees.change) {
        annoncer(`${fait ? '+' : '−'}${formaterPoints(points)} · total : ${formaterPoints(r.donnees.total)}`, {
          type: fait ? 'gain' : 'info',
        });
      }
      return;
    }
    if (r.statut === 401) {
      // Session expirée : ce navigateur n'est plus connecté, la case reste cochée ici.
      oublierConnexion();
      annoncer('Ta session a expiré : reconnecte-toi pour gagner des points.', {
        type: 'erreur',
        lien: { href: '/compte/', texte: 'Se connecter' },
        duree: 8000,
      });
      return;
    }
    if (r.statut === 0 || r.statut === 503) {
      signalerModification(CLE);
      annoncer('Serveur injoignable : la case est gardée sur cet appareil, tes points seront comptés dès que la connexion revient.', {
        type: 'erreur',
        duree: 8000,
      });
      return;
    }
    // Refus (trop de changements d'un coup, exercice inconnu…) : la case revient comme avant,
    // sauf si l'élève l'a déjà rechangée entre-temps.
    if (faits.has(id) === fait) changer(id, !fait, { synchroniser: false });
    annoncer(r.erreur ?? 'La case n’a pas pu être enregistrée. Réessaie dans un moment.', { type: 'erreur', duree: 8000 });
  }

  for (const c of cases) {
    c.addEventListener('change', () => {
      const id = c.dataset.exoFait!;
      const points = Number(c.dataset.points) || 0;
      const versLeCompte = points > 0 && pseudoConnecte() !== null;
      changer(id, c.checked, { synchroniser: !versLeCompte });
      if (versLeCompte) void envoyerAuCompte(c, id, c.checked, points);
      else if (points > 0 && c.checked) conseillerConnexion();
    });
    c.closest<HTMLElement>('label.exo-fait')!.hidden = false;
  }

  // « Masquer les exercices faits » : l'attribut sur la page cache les cartes cochées (global.css).
  const masquer = progression?.querySelector<HTMLInputElement>('input[data-masquer-faits]');
  if (masquer) {
    const appliquerMasquer = (oui: boolean) => {
      masquer.checked = oui;
      document.body.toggleAttribute('data-masquer-faits', oui);
    };
    appliquerMasquer(lireMasquer());
    masquer.addEventListener('change', () => {
      ecrireMasquer(masquer.checked);
      appliquerMasquer(masquer.checked);
    });
  }

  // Coché dans un autre onglet du navigateur : on se remet à jour.
  window.addEventListener('storage', (e) => {
    if (e.key !== CLE && e.key !== null) return;
    faits = lireFaits();
    afficher();
  });

  afficher();
}
