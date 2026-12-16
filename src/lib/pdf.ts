// PDF des chapitres : un PDF du cours, un de la fiche de révision, et un PDF par catégorie
// d'exercices (application, contrôle, masochiste). Ils sont générés par « npm run pdf » (scripts/generer-pdf.mjs) dans
// public/pdf/, qui écrit aussi le manifeste src/data/pdf.json (empreinte, nombre de pages).
// Le build vérifie qu'ils sont à jour (scripts/verifier-pdf.mjs).
import manifeste from '../data/pdf.json';
import { ONGLETS } from './catalogue';

export type CategorieExos = 'application' | 'controle' | 'masochiste';
export type CategoriePdf = 'cours' | 'fiche' | CategorieExos;

const nomOnglet = (id: CategoriePdf) => ONGLETS.find((o) => o.id === id)!.nom;

/** nom : affiché dans le PDF ; fichier : nom du PDF (le même que l'onglet, « cours » pour le cours). */
export const CATEGORIES_PDF: Record<CategoriePdf, { nom: string; fichier: string; consigne: string }> = {
  cours: {
    nom: nomOnglet('cours'),
    fichier: 'cours',
    consigne: '',
  },
  fiche: {
    nom: nomOnglet('fiche'),
    fichier: 'fiche',
    consigne: 'L’essentiel du chapitre, à connaître par cœur.',
  },
  application: {
    nom: nomOnglet('application'),
    fichier: 'exercices-application',
    consigne: 'Une notion à la fois : des exercices courts pour t’entraîner sur une seule méthode du chapitre.',
  },
  controle: {
    nom: nomOnglet('controle'),
    fichier: 'exos-controle',
    consigne:
      'Comme en devoir surveillé : chronomètre-toi avec la durée estimée et rédige entièrement avant de regarder le corrigé.',
  },
  masochiste: {
    nom: nomOnglet('masochiste'),
    fichier: 'masochiste',
    consigne:
      'Uniquement des exercices très difficiles, mais tous faisables avec le cours : chaque question se ramène à une méthode du chapitre.',
  },
};

interface EntreeManifeste {
  empreinte: string;
  pages: number;
}

/** Le PDF du chapitre pour cette catégorie, s'il a été généré : lien, nom du fichier téléchargé, pages. */
export function pdfDuChapitre(
  chapitre: { classe: string; matiere: string; slug: string; titre: string },
  categorie: CategoriePdf,
) {
  const { nom, fichier } = CATEGORIES_PDF[categorie];
  const cle = `${chapitre.classe}/${chapitre.matiere}/${chapitre.slug}/${fichier}`;
  const entree = (manifeste as Record<string, EntreeManifeste>)[cle];
  if (!entree) return undefined;
  return {
    url: `/pdf/${cle}.pdf`,
    nomFichier: `${chapitre.titre} - ${nom}.pdf`.replace(/[\\/:*?"<>|]/g, ''),
    pages: entree.pages,
  };
}
