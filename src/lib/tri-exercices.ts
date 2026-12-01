// Tri des exercices d'un onglet par difficulté (onglets « Exercices d'application »
// et « Exos type contrôle »). Les cartes sont déplacées dans le DOM, sans être recréées :
// les indices déjà affichés et les corrections ouvertes sont conservés.
//
// Balisage attendu (voir [...onglet].astro) :
//   [data-tri-racine]          contient le menu et toutes les cartes article.exo[data-difficulte]
//     [data-tri] select        le menu (caché tant que le script n'a pas démarré)
//     [data-liste-triee]       (application) liste à plat, utilisée quand on trie
//     [data-groupe-notion]     (application) sections par notion, cachées quand on trie
//     [data-notions]           (application) sommaire des notions, caché quand on trie

export type ModeTri = 'chapitre' | 'facile' | 'difficile';
const MODES: ModeTri[] = ['chapitre', 'facile', 'difficile'];
const CLE = 'tri-exercices';

function lireMode(): ModeTri {
  try {
    const m = localStorage.getItem(CLE);
    return MODES.includes(m as ModeTri) ? (m as ModeTri) : 'chapitre';
  } catch {
    return 'chapitre';
  }
}

function ecrireMode(mode: ModeTri) {
  try {
    if (mode === 'chapitre') localStorage.removeItem(CLE);
    else localStorage.setItem(CLE, mode);
  } catch {
    // Stockage indisponible (navigation privée…) : le tri marche quand même, sans mémoire.
  }
}

export function activerTri() {
  const racine = document.querySelector<HTMLElement>('[data-tri-racine]');
  const menu = racine?.querySelector<HTMLElement>('[data-tri]');
  const select = menu?.querySelector<HTMLSelectElement>('select');
  if (!racine || !menu || !select) return;

  const exos = [...racine.querySelectorAll<HTMLElement>('article.exo[data-difficulte]')];
  if (exos.length < 2) return;
  const origine = exos.map((e) => ({ e, parent: e.parentElement! }));
  const rang = new Map(exos.map((e, i) => [e, i]));
  const niveau = (e: HTMLElement) => Number(e.dataset.difficulte);

  const listeTriee = racine.querySelector<HTMLElement>('[data-liste-triee]');
  const groupes = [...racine.querySelectorAll<HTMLElement>('[data-groupe-notion]')];
  const notions = racine.querySelector<HTMLElement>('[data-notions]');

  function appliquer(mode: ModeTri) {
    const sens = mode === 'difficile' ? -1 : 1;
    const tries =
      mode === 'chapitre'
        ? exos
        : [...exos].sort((a, b) => sens * (niveau(a) - niveau(b)) || rang.get(a)! - rang.get(b)!);

    if (listeTriee) {
      // Application : à plat quand on trie, regroupé par notion sinon.
      const aPlat = mode !== 'chapitre';
      if (aPlat) for (const e of tries) listeTriee.append(e);
      else for (const { e, parent } of origine) parent.append(e);
      listeTriee.hidden = !aPlat;
      for (const g of groupes) g.hidden = aPlat;
      if (notions) notions.hidden = aPlat;
    } else {
      // Contrôle : une seule liste, réordonnée sur place.
      for (const e of tries) e.parentElement!.append(e);
    }
    racine!.toggleAttribute('data-tri-actif', mode !== 'chapitre');
  }

  const initial = lireMode();
  select.value = initial;
  if (initial !== 'chapitre') {
    appliquer(initial);
    // Lien vers un exercice précis (#app-03…) : on y revient après le réordonnancement.
    const cible = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    cible?.scrollIntoView();
  }
  select.addEventListener('change', () => {
    const mode = MODES.includes(select.value as ModeTri) ? (select.value as ModeTri) : 'chapitre';
    appliquer(mode);
    ecrireMode(mode);
  });
  menu.hidden = false;
}
