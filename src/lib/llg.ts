// Rubrique « LLG » : exercices du niveau des grands lycées parisiens (Louis-le-Grand, Henri-IV…).
//
// Un exercice de la rubrique est un fichier du dossier de son chapitre, avec « type: llg » :
//   src/content/chapitres/terminale/maths/suites/exercices/llg-01-….md
// Il s'affiche sur la page de son niveau (/llg/terminale/), sous le titre de son chapitre, et pas
// dans les onglets du chapitre. Chaque niveau a un PDF, /pdf/llg/<niveau>.pdf (« npm run pdf »).
//
// Les niveaux sont aussi listés dans scripts/pdf-liste.mjs : ajouter un niveau aux deux endroits.
import manifeste from '../data/pdf.json';
import { chapitresDe, type Chapitre } from './contenu';

export interface NiveauLlg {
  /** Segment d'URL : /llg/<slug>/. */
  slug: string;
  nom: string;
  accroche: string;
  /** Chapitres d'où viennent les exercices. */
  classe: string;
  matiere: string;
}

export const NIVEAUX_LLG: NiveauLlg[] = [
  {
    slug: 'premiere',
    nom: 'Première',
    accroche: 'Spécialité maths, avec les outils du programme de Première',
    classe: 'premiere',
    matiere: 'maths',
  },
  {
    slug: 'terminale',
    nom: 'Terminale',
    accroche: 'Spécialité maths, avec les outils du programme de Terminale',
    classe: 'terminale',
    matiere: 'maths',
  },
  {
    slug: 'maths-expertes',
    nom: 'Maths expertes',
    accroche: 'Terminale, option maths expertes : complexes, arithmétique, matrices et graphes',
    classe: 'terminale',
    matiere: 'maths-expertes',
  },
];

export const LLG = {
  nom: 'LLG',
  accroche: 'Des exercices du niveau des grands lycées (Louis-le-Grand, Henri-IV…), en Première et en Terminale',
  titre: 'LLG : le niveau des grands lycées',
};

export const urlLlg = (niveau?: NiveauLlg) => (niveau ? `/llg/${niveau.slug}/` : '/llg/');

/** Niveau de la rubrique qui correspond à une matière du site (/terminale/maths/ → « Terminale »). */
export const niveauLlg = (classe: string, matiere: string) =>
  NIVEAUX_LLG.find((n) => n.classe === classe && n.matiere === matiere);

/** Chapitres du niveau, dans l'ordre du programme, et ceux qui ont au moins un exercice LLG. */
export async function exercicesLlg(niveau: NiveauLlg) {
  const voisins = await chapitresDe(niveau.classe, niveau.matiere);
  const chapitres: Chapitre[] = voisins.filter((c) => c.llg.length > 0);
  return { voisins, chapitres, exos: chapitres.flatMap((c) => c.llg) };
}

/** Le PDF du niveau, s'il a été généré. */
export function pdfLlg(niveau: NiveauLlg) {
  const cle = `llg/${niveau.slug}`;
  const entree = (manifeste as Record<string, { empreinte: string; pages: number }>)[cle];
  return entree && { url: `/pdf/${cle}.pdf`, nomFichier: `LLG - ${niveau.nom}.pdf`, pages: entree.pages };
}
