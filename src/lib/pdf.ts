// PDF d'exercices : un PDF par chapitre et par catégorie (application, contrôle, masochiste).
// Ils sont générés par « npm run pdf » (scripts/generer-pdf.mjs) dans public/pdf/, qui écrit
// aussi le manifeste src/data/pdf.json (empreinte, nombre de pages). Le build vérifie qu'ils
// sont à jour (scripts/verifier-pdf.mjs).
import manifeste from '../data/pdf.json';
import { ONGLETS } from './catalogue';

export type CategoriePdf = 'application' | 'controle' | 'masochiste';

const onglet = (id: CategoriePdf) => ONGLETS.find((o) => o.id === id)!;

export const CATEGORIES_PDF: Record<CategoriePdf, { nom: string; slug: string; consigne: string }> = {
  application: {
    nom: onglet('application').nom,
    slug: onglet('application').slug,
    consigne: 'Une notion à la fois : des exercices courts pour t’entraîner sur une seule méthode du chapitre.',
  },
  controle: {
    nom: onglet('controle').nom,
    slug: onglet('controle').slug,
    consigne:
      'Comme en devoir surveillé : chronomètre-toi avec la durée estimée et rédige entièrement avant de regarder le corrigé.',
  },
  masochiste: {
    nom: onglet('masochiste').nom,
    slug: onglet('masochiste').slug,
    consigne:
      'Uniquement des exercices très difficiles, mais tous faisables avec le cours : chaque question se ramène à une méthode du chapitre.',
  },
};

interface EntreeManifeste {
  empreinte: string;
  pages: number;
}

/** Le PDF d'une catégorie du chapitre, s'il a été généré : lien, nom du fichier téléchargé, pages. */
export function pdfDuChapitre(
  chapitre: { classe: string; matiere: string; slug: string; titre: string },
  categorie: CategoriePdf,
) {
  const { nom, slug } = CATEGORIES_PDF[categorie];
  const cle = `${chapitre.classe}/${chapitre.matiere}/${chapitre.slug}/${slug}`;
  const entree = (manifeste as Record<string, EntreeManifeste>)[cle];
  if (!entree) return undefined;
  return {
    url: `/pdf/${cle}.pdf`,
    nomFichier: `${chapitre.titre} - ${nom}.pdf`.replace(/[\\/:*?"<>|]/g, ''),
    pages: entree.pages,
  };
}
