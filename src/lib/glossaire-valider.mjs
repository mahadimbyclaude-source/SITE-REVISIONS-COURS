// Validation et normalisation du glossaire (src/data/glossaire.yaml).
// Fichier sans dépendance : utilisé au build (src/lib/glossaire.ts), par la commande
// « npm run check:glossaire » (scripts/verifier-glossaire.mjs) et dans le navigateur.

export const CATEGORIES = ['maths', 'physique-chimie', 'logique'];
export const CLASSES_GLOSSAIRE = ['premiere', 'terminale'];
export const CHAMPS = ['id', 'terme', 'symbole', 'categorie', 'classe', 'aliases', 'unite', 'definition', 'formule', 'chapitre'];
const OBLIGATOIRES = ['id', 'terme', 'categorie', 'definition'];

/**
 * Forme de comparaison : minuscules, sans accents, espaces réduits, ponctuation retirée aux bords.
 * « Masse  molaire. » → « masse molaire » ; « Quantité » → « quantite ».
 * Le « ! » est gardé (factorielle « n! »), comme l'apostrophe (dérivée « f' »).
 * @param {string} texte
 */
export function normaliser(texte) {
  return String(texte)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’`]/g, "'")
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[\s.,;:?«»"()[\]{}]+|[\s.,;:?«»"()[\]{}]+$/g, '');
}

/**
 * Écriture simplifiée d'un symbole LaTeX, pour le comparer au code d'une formule sélectionnée :
 * « N_\mathrm{A} » → « N_A », « \overline{OA} » → « \overline OA ».
 * @param {string} tex
 */
export function texteSymbole(tex) {
  return String(tex)
    .replace(/\\(?:mathrm|text|textrm|mathit|operatorname)\s*\{([^{}]*)\}/g, '$1')
    .replace(/\\[,;:! ]|~/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, '')
    .trim();
}

// Les symboles multiples sont séparés par « ,\ » (« F,\ F' », « \forall,\ \exists »).
const SEPARATEUR_SYMBOLES = /,\s*\\ /;

/**
 * Parties d'un symbole qui en contient plusieurs (« f,\ T » → « f », « T »).
 * @param {string} tex
 */
export function partiesSymbole(tex) {
  return String(tex)
    .split(SEPARATEUR_SYMBOLES)
    .map((p) => texteSymbole(p))
    .filter(Boolean);
}

const UNICODE = {
  Delta: 'Δ', delta: 'δ', lambda: 'λ', rho: 'ρ', gamma: 'γ', mu: 'μ', sigma: 'σ', pi: 'π',
  theta: 'θ', alpha: 'α', beta: 'β', varepsilon: 'ε', epsilon: 'ε', omega: 'ω', Omega: 'Ω',
  infty: '∞', in: '∈', notin: '∉', subset: '⊂', cup: '∪', cap: '∩', varnothing: '∅', emptyset: '∅',
  forall: '∀', exists: '∃', Rightarrow: '⇒', iff: '⇔', Leftrightarrow: '⇔', leq: '≤', le: '≤',
  geq: '≥', ge: '≥', neq: '≠', ne: '≠', times: '×', cdot: '·', circ: '∘', sum: 'Σ', int: '∫',
  N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', to: '→', imath: 'i', jmath: 'j',
};

/**
 * Écriture « tapable » d'un symbole : lettres grecques et signes en Unicode, sans lettres
 * calligraphiées (« \Delta » → « Δ », « \mathcal{P} » → « P », « \in » → « ∈ »).
 * Les flèches de vecteur et les barres sont gardées : « n » seul n'est pas « \vec{n} ».
 * @param {string} tex
 */
export function texteUnicode(tex) {
  return texteSymbole(
    String(tex)
      .replace(/\\(?:mathcal|limits|displaystyle|left|right)(?![A-Za-z])/g, '')
      .replace(/\\\|/g, '‖')
      .replace(/\\([A-Za-z]+)/g, (m, nom) => UNICODE[nom] ?? m),
  );
}

/**
 * Formes d'un symbole qui permettent de le retrouver : symbole entier et chacune de ses parties,
 * en écriture simplifiée (« N_A ») et en Unicode (« Δ »). Sensibles à la casse.
 * @param {string} tex
 */
export function formesSymbole(tex) {
  const formes = new Set();
  for (const brut of [String(tex), ...String(tex).split(SEPARATEUR_SYMBOLES)]) {
    formes.add(texteSymbole(brut));
    formes.add(texteUnicode(brut));
  }
  formes.delete('');
  return [...formes];
}

/**
 * Vérifie la liste d'entrées. Renvoie les erreurs (bloquantes) et les avertissements.
 * @param {unknown} liste
 * @param {{ chapitreExiste?: (chemin: string) => boolean }} [options]
 */
export function validerGlossaire(liste, options = {}) {
  /** @type {string[]} */
  const erreurs = [];
  /** @type {string[]} */
  const avertissements = [];
  if (!Array.isArray(liste)) return { erreurs: ['Le glossaire doit être une liste d’entrées.'], avertissements };

  const ids = new Map();
  const aliasVus = new Map();
  liste.forEach((entree, i) => {
    const ou = `entrée n° ${i + 1}${entree && typeof entree === 'object' && entree.id ? ` (id « ${entree.id} »)` : ''}`;
    if (!entree || typeof entree !== 'object' || Array.isArray(entree)) {
      erreurs.push(`${ou} : ce n’est pas un objet.`);
      return;
    }
    for (const champ of Object.keys(entree)) {
      if (!CHAMPS.includes(champ)) erreurs.push(`${ou} : champ inconnu « ${champ} » (champs possibles : ${CHAMPS.join(', ')}).`);
    }
    for (const champ of OBLIGATOIRES) {
      if (typeof entree[champ] !== 'string' || !entree[champ].trim()) erreurs.push(`${ou} : champ « ${champ} » manquant ou vide.`);
    }
    for (const champ of ['symbole', 'classe', 'unite', 'formule', 'chapitre']) {
      if (entree[champ] !== undefined && (typeof entree[champ] !== 'string' || !entree[champ].trim())) {
        erreurs.push(`${ou} : le champ « ${champ} » doit être un texte non vide.`);
      }
    }
    if (typeof entree.id === 'string') {
      if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(entree.id)) erreurs.push(`${ou} : id invalide (lettres, chiffres, - et _ seulement, sans espace).`);
      if (ids.has(entree.id)) erreurs.push(`${ou} : id en double (déjà utilisé par l’entrée n° ${ids.get(entree.id)}).`);
      else ids.set(entree.id, i + 1);
    }
    if (typeof entree.categorie === 'string' && !CATEGORIES.includes(entree.categorie)) {
      erreurs.push(`${ou} : catégorie inconnue « ${entree.categorie} » (possibles : ${CATEGORIES.join(', ')}).`);
    }
    if (typeof entree.classe === 'string' && !CLASSES_GLOSSAIRE.includes(entree.classe)) {
      erreurs.push(`${ou} : classe inconnue « ${entree.classe} » (possibles : ${CLASSES_GLOSSAIRE.join(', ')}).`);
    }
    if (entree.aliases !== undefined) {
      if (!Array.isArray(entree.aliases) || entree.aliases.some((a) => (typeof a !== 'string' && typeof a !== 'number') || !String(a).trim())) {
        erreurs.push(`${ou} : « aliases » doit être une liste de textes.`);
      } else {
        const propres = new Set();
        for (const alias of entree.aliases) {
          const cle = normaliser(alias);
          if (propres.has(cle)) continue;
          propres.add(cle);
          if (aliasVus.has(cle)) avertissements.push(`alias « ${alias} » partagé par « ${aliasVus.get(cle)} » et « ${entree.id} ».`);
          else aliasVus.set(cle, entree.id);
        }
      }
    }
    if (typeof entree.chapitre === 'string' && options.chapitreExiste && !options.chapitreExiste(entree.chapitre)) {
      erreurs.push(`${ou} : le chapitre « ${entree.chapitre} » n’existe pas dans src/content/chapitres/.`);
    }
  });
  return { erreurs, avertissements };
}

/**
 * Clés de recherche d'une entrée (pour la sélection de texte) : terme, alias, symbole.
 * @param {{ terme: string, aliases?: (string|number)[], symbole?: string }} entree
 */
export function clesEntree(entree) {
  const cles = new Set([normaliser(entree.terme), ...(entree.aliases ?? []).map((a) => normaliser(String(a)))]);
  if (entree.symbole) for (const forme of formesSymbole(entree.symbole)) cles.add(normaliser(forme));
  cles.delete('');
  return [...cles];
}
