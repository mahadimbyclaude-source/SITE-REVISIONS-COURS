// Règles de validation d'un exercice perso : les mêmes que pour les exercices du site
// (schéma de src/content.config.ts), plus « pas de : dans le titre ».
import { DIFFICULTES_PAR_TYPE, type DonneesExercice } from './types';

export function validerExercice(e: Partial<DonneesExercice>, chapitresConnus: Set<string>): string[] {
  const erreurs: string[] = [];
  const vide = (s?: string) => !s || !s.trim();

  if (vide(e.chapitre)) erreurs.push('Choisis le chapitre principal.');
  else if (!chapitresConnus.has(e.chapitre!)) erreurs.push('Le chapitre principal n’existe pas sur le site.');
  if ((e.chapitres_mobilises ?? []).some((c) => !chapitresConnus.has(c))) {
    erreurs.push('Un des autres chapitres utilisés n’existe pas sur le site.');
  }

  if (vide(e.titre)) erreurs.push('Le titre est obligatoire.');
  else if (/[:：]/.test(e.titre!)) erreurs.push('Le titre ne doit pas contenir « : ».');

  if (e.type !== 'application' && e.type !== 'controle') {
    erreurs.push('Choisis le type d’exercice.');
  } else {
    const permises = DIFFICULTES_PAR_TYPE[e.type];
    if (!e.difficulte || !permises.includes(e.difficulte)) {
      erreurs.push(
        e.type === 'application'
          ? 'Exercice d’application : difficulté « Facile » ou « Moyen ».'
          : 'Exo type contrôle : difficulté « Moyen », « Difficile » ou « Très difficile ».',
      );
    }
    if (e.type === 'application' && vide(e.notion)) {
      erreurs.push('Indique la notion travaillée (exercice d’application).');
    }
    if (e.type === 'controle' && (!Number.isInteger(e.duree_estimee) || (e.duree_estimee ?? 0) <= 0)) {
      erreurs.push('Indique une durée estimée en minutes (nombre entier positif).');
    }
  }

  if (vide(e.enonce)) erreurs.push('L’énoncé est obligatoire.');

  const indices = e.indices ?? [];
  if (indices.some((i) => vide(i))) erreurs.push('Un indice est vide : complète-le ou supprime-le.');
  if (indices.filter((i) => !vide(i)).length < 2) {
    erreurs.push('Il faut au moins deux indices progressifs (piste générale, puis plus précis).');
  }

  if (vide(e.correction)) erreurs.push('La correction est obligatoire.');
  return erreurs;
}
