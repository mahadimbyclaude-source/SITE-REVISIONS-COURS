// « Mes exercices » : exercices créés dans le navigateur, stockés en localStorage.
import type { Difficulte } from '../catalogue';

export type TypeExercice = 'application' | 'controle';

export interface ExercicePerso {
  id: string;
  /**
   * Chapitre principal, « classe/matière/chapitre » (ex. « premiere/maths/derivation ») :
   * rangement dans la liste et dossier de l'export .md.
   */
  chapitre: string;
  titre: string;
  type: TypeExercice;
  /** Exercice d'application uniquement (chaîne vide sinon). */
  notion: string;
  difficulte: Difficulte;
  /** Exo type contrôle uniquement, en minutes (null sinon). */
  duree_estimee: number | null;
  /**
   * Autres chapitres utilisés par l'exercice (tous types), en clés « classe/matière/chapitre ».
   * Ils sont indiqués sur l'exercice (« Chapitres utilisés »), avec le chapitre principal.
   * (Les anciennes sauvegardes y mettaient des slugs : voir normaliserChapitres.)
   */
  chapitres_mobilises: string[];
  enonce: string;
  indices: string[];
  correction: string;
  cree_le: string;
  modifie_le: string;
}

/** Contenu du formulaire de l'éditeur (identifiant et dates en moins). */
export type DonneesExercice = Omit<ExercicePerso, 'id' | 'cree_le' | 'modifie_le'>;

/** Chapitre du site, fourni aux pages par le composant DonneesChapitres.astro. */
export interface ChapitreCatalogue {
  cle: string;
  classe: string;
  classeNom: string;
  matiere: string;
  matiereCourt: string;
  slug: string;
  titre: string;
  numero: number;
  url: string;
  /** Notions des exercices d'application du site, proposées dans l'éditeur. */
  notions: string[];
}

export const DIFFICULTES_PAR_TYPE: Record<TypeExercice, Difficulte[]> = {
  application: ['Facile', 'Moyen'],
  controle: ['Moyen', 'Difficile', 'Très difficile'],
};

export const NOMS_TYPES: Record<TypeExercice, string> = {
  application: 'Exercice d’application',
  controle: 'Exo type contrôle',
};
