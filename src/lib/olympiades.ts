// Rubrique « Road to Olympiades » (/olympiades/) : préparation aux Olympiades nationales de
// mathématiques de Première, en étapes de plus en plus difficiles.
//
// Un exercice de la rubrique est un fichier du dossier de son étape, avec « type: olympiade » :
//   src/content/chapitres/olympiades/maths/etape-1/exercices/01-….md
// Ces dossiers n'ont pas de cours.mdx : ce ne sont pas des chapitres, ils n'apparaissent dans aucune
// matière. Les exercices sont numérotés de 1 à N d'une étape à l'autre. Chaque étape a un PDF,
// /pdf/olympiades/<etape>.pdf (« npm run pdf »).
//
// Ajouter une étape = une entrée dans ETAPES et un dossier du même nom (rien à changer ailleurs).
import { getCollection, type CollectionEntry } from 'astro:content';
import manifeste from '../data/pdf.json';

type Exercice = CollectionEntry<'exercices'>;
export type ExerciceOlympiade = Exercice & { data: Extract<Exercice['data'], { type: 'olympiade' }> };

export const OLYMPIADES = {
  nom: 'Road to Olympiades',
  accroche: 'Prépare les Olympiades de maths de Première en partant de zéro, avec une difficulté qui monte pas à pas',
  /** Session préparée (affiche officielle du ministère, Éduscol). */
  session: '2027',
  epreuve: { date: '2027-03-10', texte: 'mercredi 10 mars 2027' },
  inscriptions: 'vendredi 19 février 2027',
};

export interface EtapeOlympiades {
  /** Segment d'URL et nom du dossier : /olympiades/<slug>/. */
  slug: string;
  nom: string;
  accroche: string;
  /** Rythme conseillé. */
  rythme: string;
  objectif: string;
  /** Petite boîte à outils en haut de l'étape (Markdown en ligne, formules $…$ possibles). */
  outils: { nom: string; texte: string }[];
  /** Sous-titres dans la page : premier numéro d'ordre (dans l'étape) de chaque groupe. */
  groupes?: { titre: string; de: number }[];
}

export const ETAPES: EtapeOlympiades[] = [
  {
    slug: 'etape-1',
    nom: 'Échauffement',
    accroche: 'Essayer, observer, expliquer : le collège et la Seconde suffisent',
    rythme: '10 jours',
    objectif:
      'Prendre l’habitude de chercher sans connaître la méthode à l’avance. Aucun de ces exercices ne demande une formule compliquée.',
    outils: [
      {
        nom: 'Essayer des petits cas',
        texte: 'Remplace $100$ par $1$, $2$, $3$, $4$. Note les résultats dans un tableau : une régularité apparaît souvent.',
      },
      {
        nom: 'Expliquer pourquoi',
        texte: 'Une régularité observée n’est pas une preuve. Demande-toi toujours pourquoi elle va continuer.',
      },
      {
        nom: 'Traiter tous les cas',
        texte: 'Fais la liste des possibilités dans un ordre logique, pour n’en oublier aucune.',
      },
      {
        nom: 'Le contre-exemple',
        texte: 'Pour prouver qu’une phrase est fausse, un seul exemple qui la contredit suffit.',
      },
    ],
  },
  {
    slug: 'etape-2',
    nom: 'Les bons outils',
    accroche: 'Parité, divisibilité, dénombrement, aires : les outils qui servent partout',
    rythme: '2 semaines',
    objectif: 'Connaître les outils de base des olympiades, un par exercice, et savoir quand les sortir.',
    outils: [
      { nom: 'Pair ou impair', texte: 'Un entier pair s’écrit $2k$, un entier impair s’écrit $2k + 1$, avec $k$ entier.' },
      {
        nom: 'Multiple et diviseur',
        texte: '$b$ est un multiple de $a$ (ou $a$ divise $b$) quand $b = a \\times k$ avec $k$ entier.',
      },
      {
        nom: 'La division euclidienne',
        texte: 'Tout entier $n$ s’écrit $n = bq + r$ avec $0 \\leq r < b$. Le reste $r$ ne peut prendre que $b$ valeurs.',
      },
      {
        nom: 'Compter par étapes',
        texte: '$p$ choix, puis $q$ choix à chaque fois : cela fait $p \\times q$ possibilités.',
      },
      { nom: 'Passer par le contraire', texte: 'La probabilité de « au moins un » vaut $1$ moins la probabilité de « aucun ».' },
      { nom: 'Un carré est positif', texte: 'De $(a - b)^2 \\geq 0$, on tire presque toutes les inégalités du lycée.' },
    ],
  },
  {
    slug: 'etape-3',
    nom: 'Raisonner',
    accroche: 'Absurde, tiroirs, invariants, coloriages : les raisonnements des olympiades',
    rythme: '2 semaines',
    objectif: 'Apprendre les grandes façons de prouver, surtout pour montrer que quelque chose est impossible.',
    outils: [
      {
        nom: 'Raisonner par l’absurde',
        texte: 'Suppose le contraire de ce que tu veux prouver, puis cherche une contradiction.',
      },
      {
        nom: 'Le principe des tiroirs',
        texte: 'Si l’on range $n + 1$ objets dans $n$ tiroirs, un tiroir contient au moins deux objets.',
      },
      {
        nom: 'L’invariant',
        texte: 'Cherche une quantité qui ne change pas (une somme, une parité, un reste) quand on applique la règle du jeu.',
      },
      {
        nom: 'Le coloriage',
        texte: 'Pour un pavage, colorie les cases en deux couleurs et compte combien de cases de chaque couleur couvre une pièce.',
      },
      {
        nom: 'La disjonction des cas',
        texte: 'Sépare les entiers selon leur reste dans la division par $2$, $3$ ou $4$, puis traite chaque cas.',
      },
    ],
  },
  {
    slug: 'etape-4',
    nom: 'Ça se corse',
    accroche: 'Des problèmes en plusieurs parties, où il faut combiner deux idées',
    rythme: '2 semaines',
    objectif: 'Tenir sur un problème long : utiliser les questions précédentes et rédiger une vraie démonstration.',
    outils: [
      {
        nom: 'Prouver les deux sens',
        texte: '« $A$ si et seulement si $B$ » demande deux preuves : si $A$ alors $B$, puis si $B$ alors $A$.',
      },
      {
        nom: 'De proche en proche',
        texte: 'Si une propriété vraie à un rang l’est encore au suivant, elle se transmet à tous les rangs à partir du premier.',
      },
      {
        nom: 'La symétrie',
        texte: 'Dans un jeu ou une figure, imiter l’adversaire ou prendre un symétrique simplifie souvent tout.',
      },
      {
        nom: 'La somme des entiers',
        texte: '$1 + 2 + \\cdots + n = \\dfrac{n(n + 1)}{2}$ : à connaître par cœur.',
      },
      {
        nom: 'La première étape',
        texte: 'En probabilités, regarde ce qui se passe au premier coup : on retombe souvent sur la situation de départ.',
      },
    ],
  },
  {
    slug: 'etape-5',
    nom: 'Niveau olympiades',
    accroche: 'Des problèmes complets, du niveau de l’épreuve',
    rythme: '2 semaines',
    objectif:
      'Chaque exercice se cherche en 45 minutes à une heure, comme le jour de l’épreuve. Ne pas tout finir est normal.',
    outils: [
      {
        nom: 'Lire une définition nouvelle',
        texte: 'Le sujet invente souvent un mot. Avant tout calcul, trouve un exemple qui convient et un exemple qui ne convient pas.',
      },
      {
        nom: 'Se servir des questions précédentes',
        texte: 'Une question « en déduire » se fait presque toujours avec le résultat juste au-dessus, même si tu ne l’as pas prouvé.',
      },
      {
        nom: 'Chercher un maximum',
        texte: 'Il faut deux choses : un exemple qui atteint la valeur, et une preuve qu’on ne peut pas la dépasser.',
      },
      {
        nom: 'La somme géométrique',
        texte: '$1 + q + \\cdots + q^n = \\dfrac{1 - q^{n+1}}{1 - q}$ pour $q \\neq 1$.',
      },
    ],
  },
  {
    slug: 'etape-6',
    nom: 'Olympiades blanches',
    accroche: 'Deux sujets complets de quatre exercices, dans les conditions de l’épreuve',
    rythme: 'La dernière semaine',
    objectif:
      'Un sujet par séance de quatre heures : deux heures pour les deux premiers exercices, une pause, puis deux heures pour les deux derniers.',
    outils: [
      {
        nom: 'Lire tout le sujet',
        texte: 'Prends cinq minutes pour lire les exercices, puis commence par celui qui t’inspire le plus.',
      },
      {
        nom: 'Admettre et avancer',
        texte: 'Bloqué ? Écris « j’admets le résultat de la question 2 » et continue : les questions suivantes comptent aussi.',
      },
      {
        nom: 'Montrer sa recherche',
        texte: 'Un cas particulier traité, une conjecture ou une piste bien expliquée ont de la valeur : écris-les sur ta copie.',
      },
      { nom: 'Rédiger court', texte: 'Une idée par phrase, une conclusion à chaque question, et les réponses encadrées.' },
    ],
    groupes: [
      { titre: 'Olympiade blanche n° 1', de: 1 },
      { titre: 'Olympiade blanche n° 2', de: 5 },
    ],
  },
];

/** Classe et matière fictives des dossiers d'étapes (premiers segments des identifiants d'exercices). */
const DOSSIER = 'olympiades/maths';

export const cheminEtape = (etape: EtapeOlympiades) => `${DOSSIER}/${etape.slug}`;
export const urlOlympiades = (etape?: EtapeOlympiades) => (etape ? `/olympiades/${etape.slug}/` : '/olympiades/');
export const numeroEtape = (etape: EtapeOlympiades) => ETAPES.findIndex((e) => e.slug === etape.slug) + 1;

export const estOlympiade = (exo: Exercice): exo is ExerciceOlympiade => exo.data.type === 'olympiade';

/** Étapes qui ont au moins un exercice, avec leurs exercices dans l'ordre et le numéro du premier. */
export async function etapesOlympiades() {
  const tous = (await getCollection('exercices')).filter(estOlympiade);
  let suivant = 1;
  return ETAPES.map((etape) => {
    const exos = tous
      .filter((e) => e.id.startsWith(`${cheminEtape(etape)}/exercices/`))
      .sort((a, b) => a.data.ordre - b.data.ordre || a.id.localeCompare(b.id));
    const premier = suivant;
    suivant += exos.length;
    return { etape, exos, premier };
  }).filter(({ exos }) => exos.length > 0);
}

/** Exercices d'une étape, répartis sous ses sous-titres (un seul groupe sans titre s'il n'y en a pas). */
export function groupesEtape(etape: EtapeOlympiades, exos: ExerciceOlympiade[]) {
  if (!etape.groupes) return [{ titre: undefined, exos }];
  return etape.groupes.map((g, i) => {
    const fin = etape.groupes![i + 1]?.de ?? Infinity;
    return { titre: g.titre, exos: exos.filter((e) => e.data.ordre >= g.de && e.data.ordre < fin) };
  });
}

/** Le PDF de l'étape, s'il a été généré. */
export function pdfEtape(etape: EtapeOlympiades) {
  const cle = `olympiades/${etape.slug}`;
  const entree = (manifeste as Record<string, { empreinte: string; pages: number }>)[cle];
  return (
    entree && {
      url: `/pdf/${cle}.pdf`,
      nomFichier: `${OLYMPIADES.nom} - Étape ${numeroEtape(etape)}.pdf`,
      pages: entree.pages,
    }
  );
}
