// Glossaire du site : chargement et validation de src/data/glossaire.yaml, puis rendu HTML
// (KaTeX au build) des bulles <Terme>, de la page /glossaire et du JSON de la sélection de texte.
//
// Ajouter une entrée : un bloc dans le YAML suffit (voir l'en-tête du fichier), puis
// « npm run check:glossaire ».
import yaml from 'js-yaml';
import katex from 'katex';
import source from '../data/glossaire.yaml?raw';
import { katexOptions } from './math/katex-options.mjs';
import { DEBUT_FORMULE, FIN_FORMULE } from './math/constantes.mjs';
import { clesEntree, formesSymbole, normaliser, validerGlossaire } from './glossaire-valider.mjs';
import { rendreMarkdownEnLigne } from './markdown';
import { echapperHtml } from './texte';
import { urlChapitre } from './catalogue';
import { tousLesChapitres } from './contenu';

export type Categorie = 'maths' | 'physique-chimie' | 'logique';
export type ClasseGlossaire = 'premiere' | 'terminale';

export interface EntreeGlossaire {
  id: string;
  terme: string;
  symbole?: string;
  categorie: Categorie;
  classe?: ClasseGlossaire;
  aliases?: string[];
  unite?: string;
  definition: string;
  formule?: string;
  /** Chemin du chapitre, par exemple « premiere/physique-chimie/quantite-de-matiere ». */
  chapitre?: string;
}

export const NOMS_CATEGORIES: Record<Categorie, string> = {
  maths: 'Maths',
  'physique-chimie': 'Physique-chimie',
  logique: 'Notations',
};
export const NOMS_CLASSES: Record<ClasseGlossaire, string> = { premiere: 'Première', terminale: 'Terminale' };

// Chapitres existants (chemins classe/matière/chapitre), pour vérifier le champ « chapitre ».
const CHAPITRES = new Set(
  Object.keys(import.meta.glob('../content/chapitres/*/*/*/cours.{md,mdx}')).map((f) =>
    f.replace('../content/chapitres/', '').replace(/\/cours\.mdx?$/, ''),
  ),
);

function charger(): EntreeGlossaire[] {
  const brutes = yaml.load(source);
  const { erreurs } = validerGlossaire(brutes, { chapitreExiste: (c: string) => CHAPITRES.has(c) });
  if (erreurs.length) {
    throw new Error(`Glossaire invalide (src/data/glossaire.yaml) :\n- ${erreurs.join('\n- ')}`);
  }
  return (brutes as EntreeGlossaire[]).map((e) => ({ ...e, aliases: e.aliases?.map(String) }));
}

export const GLOSSAIRE: EntreeGlossaire[] = charger();
const PAR_ID = new Map(GLOSSAIRE.map((e) => [e.id, e]));

/** Entrée du glossaire ; erreur explicite (donc build en échec) si l'id n'existe pas. */
export function getTerme(id: string): EntreeGlossaire {
  const entree = PAR_ID.get(id);
  if (!entree) throw new Error(`<Terme id="${id}"> : aucune entrée « ${id} » dans src/data/glossaire.yaml.`);
  return entree;
}

let compteurBulles = 0;
/** Identifiant unique d'une bulle <Terme> (aria-describedby). */
export function idBulle(id: string): string {
  compteurBulles += 1;
  return `terme-${id}-${compteurBulles}`;
}

/** Entrées triées par ordre alphabétique du terme (règles du français, sans tenir compte des accents). */
export function glossaireTrie(): EntreeGlossaire[] {
  const collation = new Intl.Collator('fr', { sensitivity: 'base' });
  return [...GLOSSAIRE].sort((a, b) => collation.compare(a.terme, b.terme));
}

// ---------------------------------------------------------------------------
// Rendu HTML (au build uniquement)
// ---------------------------------------------------------------------------

/** Virgule décimale comme dans le reste du site : 0,25 → 0{,}25. */
const virgule = (tex: string) => tex.replace(/(\d),(?=\d)/g, '$1{,}');

/**
 * Formule rendue par KaTeX, comme dans les cours (voir rehypeIndexFormules) : le rendu visuel
 * est exclu de l'index Pagefind et suivi d'une copie masquée du code LaTeX (⟦…⟧), que la
 * barre de recherche re-rend avec KaTeX dans les extraits.
 */
export function rendreTex(tex: string, displayMode = false): string {
  const source = virgule(tex);
  const html = katex.renderToString(source, {
    ...katexOptions,
    macros: { ...katexOptions.macros },
    displayMode,
    throwOnError: false,
  });
  const index = `<span class="tex-index" aria-hidden="true">${DEBUT_FORMULE}${echapperHtml(source.replace(/\s+/g, ' '))}${FIN_FORMULE}</span>`;
  return html.replace(/^<span class="(katex(?:-display)?)"/, '<span class="$1" data-pagefind-ignore="all"') + index;
}

export interface MorceauxEntree {
  symbole?: string;
  unite?: string;
  definition: string;
  formule?: string;
  lien?: { url: string; titre: string };
}

let titresChapitres: Promise<Map<string, string>> | undefined;
function titres() {
  titresChapitres ??= tousLesChapitres().then(
    (liste) => new Map(liste.map((c) => [`${c.classe}/${c.matiere}/${c.slug}`, c.titre])),
  );
  return titresChapitres;
}

const cacheMorceaux = new Map<string, Promise<MorceauxEntree>>();

/** Morceaux HTML d'une entrée (symbole, unité, définition, formule, lien), mis en cache. */
export function rendreMorceaux(entree: EntreeGlossaire): Promise<MorceauxEntree> {
  let rendu = cacheMorceaux.get(entree.id);
  if (!rendu) {
    rendu = (async () => {
      const chapitres = await titres();
      const [classe, matiere, slug] = (entree.chapitre ?? '').split('/');
      return {
        symbole: entree.symbole ? rendreTex(entree.symbole) : undefined,
        unite: entree.unite ? rendreTex(entree.unite) : undefined,
        definition: await rendreMarkdownEnLigne(entree.definition),
        formule: entree.formule ? rendreTex(entree.formule, true) : undefined,
        lien: entree.chapitre
          ? { url: urlChapitre(classe, matiere, slug), titre: chapitres.get(entree.chapitre) ?? entree.chapitre }
          : undefined,
      };
    })();
    cacheMorceaux.set(entree.id, rendu);
  }
  return rendu;
}

/**
 * Contenu d'une bulle (uniquement des <span> et un lien, pour rester valide dans un paragraphe) :
 * terme, symbole et unité, définition, formule en grand, lien vers le chapitre.
 */
export async function rendreBulle(entree: EntreeGlossaire): Promise<string> {
  const m = await rendreMorceaux(entree);
  return [
    `<span class="gl-entete"><span class="gl-terme">${echapperHtml(entree.terme)}</span>`,
    m.symbole ? ` <span class="gl-symbole">${m.symbole}</span>` : '',
    `</span>`,
    m.unite ? `<span class="gl-unite">Unité : ${m.unite}</span>` : '',
    `<span class="gl-definition">${m.definition}</span>`,
    m.formule ? `<span class="gl-formule">${m.formule}</span>` : '',
    m.lien
      ? `<a class="gl-lien" href="${m.lien.url}">Voir le chapitre « ${echapperHtml(m.lien.titre)} »</a>`
      : '',
    `<a class="gl-lien gl-lien-glossaire" href="/glossaire/#${entree.id}">Tout le glossaire</a>`,
  ].join('');
}

// ---------------------------------------------------------------------------
// Sélection de texte : index (dans chaque page de contenu) et contenus (JSON statique)
// ---------------------------------------------------------------------------

export interface IndexSelection {
  /** Clé normalisée (terme, alias ou symbole) → ids des entrées. */
  cles: Record<string, string[]>;
  /** Symbole simplifié, sensible à la casse → ids (pour proposer d'abord la bonne casse). */
  symboles: Record<string, string[]>;
  /** id → terme affiché. */
  termes: Record<string, string>;
  /** id → adresse du chapitre (pour proposer d'abord les entrées du chapitre ouvert). */
  chapitres: Record<string, string>;
}

export function indexSelection(): IndexSelection {
  const cles: Record<string, string[]> = {};
  const symboles: Record<string, string[]> = {};
  const termes: Record<string, string> = {};
  const chapitres: Record<string, string> = {};
  const ajouter = (table: Record<string, string[]>, cle: string, id: string) => {
    if (!cle) return;
    table[cle] ??= [];
    if (!table[cle].includes(id)) table[cle].push(id);
  };
  for (const e of GLOSSAIRE) {
    termes[e.id] = e.terme;
    if (e.chapitre) {
      const [classe, matiere, slug] = e.chapitre.split('/');
      chapitres[e.id] = urlChapitre(classe, matiere, slug);
    }
    for (const cle of clesEntree(e)) ajouter(cles, cle, e.id);
    for (const forme of e.symbole ? formesSymbole(e.symbole) : []) ajouter(symboles, forme, e.id);
  }
  return { cles, symboles, termes, chapitres };
}

/** Contenu HTML de chaque bulle, servi par /glossaire.json et chargé seulement au premier clic. */
export async function contenusSelection(): Promise<Record<string, string>> {
  const paires = await Promise.all(GLOSSAIRE.map(async (e) => [e.id, await rendreBulle(e)] as const));
  return Object.fromEntries(paires);
}

/** Texte de recherche d'une entrée sur la page /glossaire (terme, symbole, alias, définition). */
export function texteRecherche(entree: EntreeGlossaire): string {
  return normaliser(
    [entree.terme, ...(entree.symbole ? formesSymbole(entree.symbole) : []), ...(entree.aliases ?? []), entree.definition]
      .join(' ')
      .replace(/\$/g, ' '),
  );
}
