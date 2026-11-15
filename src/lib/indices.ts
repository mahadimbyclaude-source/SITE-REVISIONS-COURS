// Indices progressifs : étiquettes et comportement du bouton « Indice ».
// Partagé entre les exercices du site (au build) et les exercices perso (dans le navigateur).

// Un indice qui commence par « Piste générale : » ou « Plus précis : » : ce mot devient
// l'étiquette de l'indice au lieu d'être répété dans le texte.
const PREFIXE_INDICE = /^\s*(piste générale|plus précis)\s*:\s*/i;

export interface IndicePrepare {
  texte: string;
  etiquette?: string;
}

export function preparerIndices(textes: string[]): IndicePrepare[] {
  const n = textes.length;
  return textes.map((brut, i) => {
    const m = brut.match(PREFIXE_INDICE);
    if (m) {
      const reste = brut.slice(m[0].length);
      return { texte: reste.charAt(0).toUpperCase() + reste.slice(1), etiquette: m[1].toLowerCase() };
    }
    const etiquette = n > 1 && i === 0 ? 'piste générale' : n > 1 && i === n - 1 ? 'plus précis' : undefined;
    return { texte: brut, etiquette };
  });
}

/** Un clic sur « Indice » affiche l'indice suivant. Sans effet sur un bloc déjà activé. */
export function activerIndices(racine: ParentNode = document) {
  for (const bloc of racine.querySelectorAll<HTMLElement>('[data-indices]:not([data-indices-actif])')) {
    bloc.setAttribute('data-indices-actif', '');
    const bouton = bloc.querySelector<HTMLButtonElement>('.btn-indice');
    if (!bouton) continue;
    const texte = bouton.querySelector('.btn-indice-texte')!;
    const compteur = bouton.querySelector('.btn-indice-compteur')!;
    const indices = [...bloc.querySelectorAll<HTMLElement>('.indice')];

    bouton.addEventListener('click', () => {
      const suivant = indices.find((li) => li.hidden);
      if (!suivant) return;
      suivant.hidden = false;
      const affiches = indices.filter((li) => !li.hidden).length;
      compteur.textContent = `${affiches} sur ${indices.length}`;
      if (affiches === indices.length) {
        texte.textContent = 'Tous les indices sont affichés';
        bouton.disabled = true;
      } else {
        texte.textContent = 'Indice suivant';
      }
    });
  }
}
