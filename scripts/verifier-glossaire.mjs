// Vérifie le glossaire (src/data/glossaire.yaml).
//
//   npm run check:glossaire
//   node scripts/verifier-glossaire.mjs autre-fichier.yaml
//
// Échoue (code de sortie 1) si : un id est en double ; un champ obligatoire (id, terme,
// categorie, definition) manque ; une catégorie ou une classe est inconnue ; un champ est
// inconnu ; un chapitre n'existe pas dans src/content/chapitres/ ; une formule (symbole,
// unité, formule ou $…$ de la définition) ne passe pas dans KaTeX ou produit un
// avertissement KaTeX.
// Simple avertissement (sans échec) : un alias partagé par deux entrées.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import katex from 'katex';
import { katexOptions } from '../src/lib/math/katex-options.mjs';
import { validerGlossaire } from '../src/lib/glossaire-valider.mjs';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Un autre fichier peut être passé en argument (pour tester la vérification elle-même).
const FICHIER = process.argv[2] ? path.resolve(process.argv[2]) : path.join(RACINE, 'src', 'data', 'glossaire.yaml');
const CHAPITRES = path.join(RACINE, 'src', 'content', 'chapitres');

let liste;
try {
  liste = yaml.load(readFileSync(FICHIER, 'utf8'));
} catch (e) {
  console.error(`✗ Glossaire illisible (YAML invalide) : ${e.message}`);
  process.exit(1);
}

const chapitreExiste = (chemin) =>
  /^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(chemin) &&
  (existsSync(path.join(CHAPITRES, chemin, 'cours.mdx')) || existsSync(path.join(CHAPITRES, chemin, 'cours.md')));

const { erreurs, avertissements } = validerGlossaire(liste, { chapitreExiste });

// Formules : on rend chaque morceau de LaTeX avec les options du site et on capte les avertissements.
function verifierTex(tex, ou) {
  const avertis = [];
  const warn = console.warn;
  console.warn = (...args) => avertis.push(args.join(' '));
  try {
    katex.renderToString(tex.replace(/(\d),(?=\d)/g, '$1{,}'), {
      ...katexOptions,
      macros: { ...katexOptions.macros },
      throwOnError: true,
    });
  } catch (e) {
    erreurs.push(`${ou} : formule refusée par KaTeX (${e.message.replace(/\s+/g, ' ')}) : « ${tex} »`);
  } finally {
    console.warn = warn;
  }
  for (const a of avertis) erreurs.push(`${ou} : avertissement KaTeX (${a}) : « ${tex} »`);
}

if (Array.isArray(liste)) {
  for (const entree of liste) {
    if (!entree || typeof entree !== 'object') continue;
    const ou = `id « ${entree.id ?? '?'} »`;
    for (const champ of ['symbole', 'unite', 'formule']) {
      if (typeof entree[champ] === 'string') verifierTex(entree[champ], `${ou}, ${champ}`);
    }
    if (typeof entree.definition === 'string') {
      for (const m of entree.definition.matchAll(/\$([^$]+)\$/g)) verifierTex(m[1], `${ou}, définition`);
      if ((entree.definition.match(/\$/g) ?? []).length % 2) erreurs.push(`${ou}, définition : nombre impair de $.`);
    }
  }
}

for (const a of avertissements) console.warn(`⚠ ${a}`);
if (erreurs.length) {
  console.error(`\n✗ Glossaire : ${erreurs.length} erreur(s)`);
  for (const e of erreurs) console.error(`   - ${e}`);
  process.exit(1);
}
console.log(
  `✓ Glossaire : ${liste.length} entrées valides` +
    (avertissements.length ? ` (${avertissements.length} avertissement(s)).` : ', aucun avertissement.'),
);
