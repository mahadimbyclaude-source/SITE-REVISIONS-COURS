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

import { signalerModification } from './compte/modifications';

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

function ecrireFaits(faits: Set<string>) {
  try {
    if (faits.size === 0) localStorage.removeItem(CLE);
    else localStorage.setItem(CLE, JSON.stringify({ version: 1, ids: [...faits].sort() }));
  } catch {
    // Stockage indisponible (navigation privée…) : les cases marchent quand même, sans mémoire.
    return;
  }
  signalerModification(CLE);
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

  for (const c of cases) {
    c.addEventListener('change', () => {
      if (c.checked) faits.add(c.dataset.exoFait!);
      else faits.delete(c.dataset.exoFait!);
      ecrireFaits(faits);
      afficher();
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
