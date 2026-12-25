// Collections de contenu.
//
// Arborescence : src/content/chapitres/<classe>/<matiere>/<chapitre>/
//   cours.mdx              → onglet « Cours » (son frontmatter décrit le chapitre)
//   fiche.mdx              → onglet « Fiche de révision »
//   exercices/<nom>.md     → un fichier par exercice ; le champ `type` choisit l'onglet
//                            (application, controle, ou masochiste pour les exos très difficiles
//                            du chapitre) ; « llg » range l'exercice dans la rubrique LLG (/llg/)
//   olympiades/maths/etape-N/exercices/<nom>.md → rubrique « Road to Olympiades » (type « olympiade »)
//
// Ajouter un chapitre = créer un dossier avec ces fichiers. Rien d'autre à modifier.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const BASE = './src/content/chapitres';

// Identifiant = chemin relatif sans extension, ex. « premiere/maths/derivation/cours ».
const idDepuisChemin = ({ entry }: { entry: string }) =>
  entry.replace(/\\/g, '/').replace(/\.mdx?$/, '');

const cours = defineCollection({
  loader: glob({ pattern: '*/*/*/cours.{md,mdx}', base: BASE, generateId: idDepuisChemin }),
  schema: z.object({
    titre: z.string(),
    ordre: z.number().int(),
    description: z.string(),
  }),
});

const fiches = defineCollection({
  loader: glob({ pattern: '*/*/*/fiche.{md,mdx}', base: BASE, generateId: idDepuisChemin }),
  schema: z.object({
    titre: z.string().optional(),
  }),
});

// Texte Markdown pouvant contenir du LaTeX ($…$ et $$…$$).
const markdown = z.string().trim().min(1);

const champsCommuns = {
  titre: z.string(),
  ordre: z.number().int().optional(),
  enonce: markdown,
  indices: z
    .array(markdown)
    .min(2, 'Il faut au moins deux indices progressifs (piste générale, puis plus précis).'),
  correction: markdown,
};

const exerciceApplication = z.object({
  ...champsCommuns,
  type: z.literal('application'),
  // Une seule méthode du chapitre, regroupée par notion dans l'onglet.
  notion: z.string(),
  difficulte: z.enum(['Facile', 'Moyen'], {
    errorMap: () => ({ message: 'Exercice d’application : difficulté « Facile » ou « Moyen ».' }),
  }),
  chapitres_mobilises: z.array(z.string()).optional(),
  duree_estimee: z.number().int().positive().optional(),
});

const exerciceControle = z.object({
  ...champsCommuns,
  type: z.literal('controle'),
  difficulte: z.enum(['Moyen', 'Difficile', 'Très difficile'], {
    errorMap: () => ({
      message: 'Exo type contrôle : difficulté « Moyen », « Difficile » ou « Très difficile ».',
    }),
  }),
  // Slugs de chapitres (ex. « second-degre ») ou texte libre (ex. « Fonctions (Seconde) »).
  chapitres_mobilises: z.array(z.string()).min(1),
  // En minutes.
  duree_estimee: z.number().int().positive(),
});

// Exo « masochiste » : comme un exo type contrôle, mais toujours « Très difficile » (faisable
// avec le cours, à condition de bien l'utiliser). Onglet « Masochiste » du chapitre.
const exerciceMasochiste = exerciceControle.extend({
  type: z.literal('masochiste'),
  difficulte: z.literal('Très difficile', {
    errorMap: () => ({ message: 'Exo masochiste : difficulté « Très difficile » uniquement.' }),
  }),
});

// Exo « LLG » : du niveau des grands lycées parisiens (énoncé court, peu guidé). Il ne s'affiche pas
// dans les onglets du chapitre, mais dans la rubrique LLG (voir src/lib/llg.ts).
const exerciceLlg = exerciceControle.extend({
  type: z.literal('llg'),
  difficulte: z.enum(['Difficile', 'Très difficile'], {
    errorMap: () => ({ message: 'Exo LLG : difficulté « Difficile » ou « Très difficile ».' }),
  }),
});

// Exo « olympiade » : rubrique « Road to Olympiades » (voir src/lib/olympiades.ts), rangé par étape et
// non par chapitre. Le thème est affiché sur la carte ; « ordre » donne la place dans l'étape.
export const THEMES_OLYMPIADES = [
  'Algèbre',
  'Algorithmes',
  'Arithmétique',
  'Dénombrement',
  'Géométrie',
  'Jeux et stratégies',
  'Logique',
  'Probabilités',
  'Suites',
] as const;
const exerciceOlympiade = z.object({
  ...champsCommuns,
  type: z.literal('olympiade'),
  ordre: z.number().int().positive(),
  theme: z.enum(THEMES_OLYMPIADES),
  difficulte: z.enum(['Facile', 'Moyen', 'Difficile', 'Très difficile']),
  duree_estimee: z.number().int().positive(),
  chapitres_mobilises: z.array(z.string()).optional(),
});

const exercices = defineCollection({
  loader: glob({ pattern: '*/*/*/exercices/*.{md,mdx}', base: BASE, generateId: idDepuisChemin }),
  schema: z.discriminatedUnion('type', [exerciceApplication, exerciceControle, exerciceMasochiste, exerciceLlg, exerciceOlympiade]),
});

export const collections = { cours, fiches, exercices };
