// Carte d'un exercice perso : même balisage que les exercices du site, badge « Perso »
// et la liste des chapitres utilisés.
import { htmlExercice } from '../exercice-html';
import { preparerIndices } from '../indices';
import { nommerChapitresUtilises } from './catalogue';
import { rendreEnLignePerso, rendreMarkdownPerso } from './rendu';
import type { ChapitreCatalogue, ExercicePerso } from './types';

export function htmlCartePerso(exo: ExercicePerso, catalogue: ChapitreCatalogue[], libelle: string) {
  const indices = preparerIndices(exo.indices.filter((i) => i.trim()));
  return htmlExercice({
    ancre: `perso-${exo.id}`,
    libelle,
    titreHtml: exo.titre.trim() ? rendreEnLignePerso(exo.titre) : '<span class="vide">Sans titre</span>',
    difficulte: exo.difficulte,
    dureeEstimee: exo.type === 'controle' ? exo.duree_estimee : null,
    mobilises: exo.chapitre ? nommerChapitresUtilises(catalogue, exo) : [],
    libelleChapitres: 'Chapitres utilisés',
    enonceHtml: exo.enonce.trim() ? rendreMarkdownPerso(exo.enonce) : '<p class="vide">Énoncé à écrire.</p>',
    indices: indices.map((i) => ({ html: rendreMarkdownPerso(i.texte), etiquette: i.etiquette })),
    correctionHtml: exo.correction.trim()
      ? rendreMarkdownPerso(exo.correction)
      : '<p class="vide">Correction à écrire.</p>',
    perso: true,
  });
}
