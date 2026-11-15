// Catalogue des chapitres du site, injecté dans la page au build (DonneesChapitres.astro).
import { chapitresUtilises } from './chapitres';
import type { ChapitreCatalogue, ExercicePerso } from './types';

export function lireCatalogue(): ChapitreCatalogue[] {
  try {
    const el = document.getElementById('catalogue-chapitres');
    return el?.textContent ? (JSON.parse(el.textContent) as ChapitreCatalogue[]) : [];
  } catch {
    return [];
  }
}

export function chapitreParCle(catalogue: ChapitreCatalogue[], cle: string) {
  return catalogue.find((c) => c.cle === cle);
}

/** Chapitres utilisés par un exercice (principal en premier), avec leur titre et leur lien. */
export function nommerChapitresUtilises(catalogue: ChapitreCatalogue[], exo: ExercicePerso) {
  return chapitresUtilises(exo).map((cle) => {
    const c = chapitreParCle(catalogue, cle);
    return c ? { titre: c.titre, url: c.url } : { titre: cle.split('/').pop() ?? cle };
  });
}
