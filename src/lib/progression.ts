// Progression et reprise, mémorisées dans le navigateur (localStorage), et aussi dans le compte
// de l'élève s'il est connecté (voir compte/synchro.ts) :
//
// - « Reprendre là où tu en étais » : chaque onglet de chapitre enregistre la dernière page vue
//   (enregistrerVisite), et l'accueil propose d'y revenir (afficherReprendre).
// - Progression par chapitre sur la page d'une matière : à partir des exercices cochés « Fait »
//   (voir exercices-faits.ts), une barre par chapitre et un total pour la matière
//   (afficherProgressionMatiere). Rien ne s'affiche tant qu'aucun exercice n'est coché.
//
// Balisage attendu :
//   [data-visite]                     onglet de chapitre : data-titre, data-onglet, data-lieu
//   a[data-reprendre]                 accueil : lien caché, avec [data-reprendre-titre] et [data-reprendre-detail]
//   [data-progression-matiere]        page de matière : total caché, avec [data-progression-texte]
//                                     et [data-progression-jauge]
//   a[data-chapitre][data-exos]       une carte de chapitre : « classe/matière/chapitre » et les noms
//                                     de fichiers de ses exercices, séparés par des espaces ;
//                                     elle contient [data-progression-chapitre] (caché) avec
//                                     [data-progression-texte] et [data-progression-jauge]

import { signalerModification } from './compte/modifications';
import { lireFaits } from './exercices-faits';

const CLE_VISITE = 'derniere-visite';

interface Visite {
  url: string;
  titre: string;
  onglet: string;
  lieu: string;
}

export function enregistrerVisite() {
  const el = document.querySelector<HTMLElement>('[data-visite]');
  if (!el) return;
  const visite: Visite = {
    url: location.pathname,
    titre: el.dataset.titre ?? '',
    onglet: el.dataset.onglet ?? '',
    lieu: el.dataset.lieu ?? '',
  };
  const texte = JSON.stringify(visite);
  try {
    // Même page qu'avant (rechargement) : rien à enregistrer, ni à envoyer au compte.
    if (localStorage.getItem(CLE_VISITE) === texte) return;
    localStorage.setItem(CLE_VISITE, texte);
  } catch {
    // Stockage indisponible : pas de reprise, sans gêner la page.
    return;
  }
  signalerModification(CLE_VISITE);
}

function lireVisite(): Visite | null {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_VISITE) ?? 'null');
    if (typeof v?.url !== 'string' || !v.url.startsWith('/') || typeof v.titre !== 'string') return null;
    return { url: v.url, titre: v.titre, onglet: String(v.onglet ?? ''), lieu: String(v.lieu ?? '') };
  } catch {
    return null;
  }
}

export function afficherReprendre() {
  const lien = document.querySelector<HTMLAnchorElement>('a[data-reprendre]');
  if (!lien) return;

  function afficher() {
    const visite = lireVisite();
    lien!.hidden = !visite;
    if (!visite) return;
    lien!.href = visite.url;
    lien!.querySelector('[data-reprendre-titre]')!.textContent = visite.titre;
    lien!.querySelector('[data-reprendre-detail]')!.textContent = [visite.onglet, visite.lieu].filter(Boolean).join(' · ');
  }

  // Mise à jour reçue du compte, ou visite dans un autre onglet du navigateur.
  window.addEventListener('storage', (e) => {
    if (e.key === CLE_VISITE || e.key === null) afficher();
  });
  afficher();
}

function texteChapitre(faits: number, total: number) {
  if (total === 0) return 'Pas encore d’exercice';
  if (faits === total) return `Terminé : ${total} exercice${total > 1 ? 's' : ''} sur ${total}`;
  return `${faits} sur ${total} exercice${total > 1 ? 's' : ''}`;
}

function remplir(el: HTMLElement, texte: string, faits: number, total: number) {
  el.querySelector('[data-progression-texte]')!.textContent = texte;
  el.querySelector<HTMLElement>('[data-progression-jauge]')!.style.width = total ? `${(100 * faits) / total}%` : '0';
  el.toggleAttribute('data-complet', total > 0 && faits === total);
  el.hidden = false;
}

export function afficherProgressionMatiere() {
  const cartes = [...document.querySelectorAll<HTMLAnchorElement>('a[data-chapitre][data-exos]')];
  const resume = document.querySelector<HTMLElement>('[data-progression-matiere]');
  if (cartes.length === 0 || !resume) return;

  function afficher() {
    const faits = lireFaits();
    let totalFaits = 0;
    let total = 0;
    const etats = cartes.map((carte) => {
      const noms = (carte.dataset.exos ?? '').split(' ').filter(Boolean);
      const n = noms.filter((nom) => faits.has(`${carte.dataset.chapitre}/exercices/${nom}`)).length;
      totalFaits += n;
      total += noms.length;
      return { carte, n, total: noms.length };
    });
    // Rien de coché dans la matière : la page garde son allure d'origine.
    const visible = totalFaits > 0;
    for (const { carte, n, total: t } of etats) {
      const el = carte.querySelector<HTMLElement>('[data-progression-chapitre]')!;
      if (visible) remplir(el, texteChapitre(n, t), n, t);
      else el.hidden = true;
    }
    if (visible) {
      const s = totalFaits > 1 ? 's' : '';
      remplir(resume, `Ta progression : ${totalFaits} exercice${s} fait${s} sur ${total}`, totalFaits, total);
    } else {
      resume.hidden = true;
    }
  }

  // Coché dans un autre onglet du navigateur, ou retour arrière depuis un chapitre.
  window.addEventListener('storage', afficher);
  window.addEventListener('pageshow', afficher);
  afficher();
}
