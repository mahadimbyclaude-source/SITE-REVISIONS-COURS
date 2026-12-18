// Outils communs à scripts/generer-points.mjs et scripts/proposer-points.mjs : liste des exercices
// du site (mêmes fichiers que la collection « exercices » de src/content.config.ts) et barème.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';
import { lireBareme } from '../src/lib/points-bareme.js';

export const RACINE = new URL('..', import.meta.url);
const CHAPITRES = new URL('src/content/chapitres/', RACINE);
export const FICHIER_BAREME = new URL('src/data/points.yaml', RACINE);
export const FICHIER_CATALOGUE = new URL('src/data/points-catalogue.js', RACINE);

async function dossiers(url) {
  try {
    return (await readdir(url, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return [];
  }
}

/** [{ id, data }] : chaque fichier src/content/chapitres/<classe>/<matière>/<chapitre>/exercices/*.md(x). */
export async function listerExercices() {
  const exercices = [];
  for (const classe of await dossiers(CHAPITRES)) {
    for (const matiere of await dossiers(new URL(`${classe}/`, CHAPITRES))) {
      for (const chapitre of await dossiers(new URL(`${classe}/${matiere}/`, CHAPITRES))) {
        const dossier = new URL(`${classe}/${matiere}/${chapitre}/exercices/`, CHAPITRES);
        let fichiers = [];
        try {
          fichiers = await readdir(dossier);
        } catch {
          continue;
        }
        for (const nom of fichiers.filter((f) => /\.mdx?$/.test(f))) {
          const texte = (await readFile(new URL(nom, dossier), 'utf8')).replace(/\r\n/g, '\n');
          const entete = /^---\n([\s\S]*?)\n---/.exec(texte);
          const id = join(classe, matiere, chapitre, 'exercices', nom.replace(/\.mdx?$/, '')).replace(/\\/g, '/');
          if (!entete) throw new Error(`${id} : frontmatter introuvable.`);
          exercices.push({ id, data: yaml.load(entete[1]) ?? {} });
        }
      }
    }
  }
  return exercices.sort((a, b) => (a.id < b.id ? -1 : 1));
}

export async function chargerBareme() {
  return lireBareme(yaml.load(await readFile(FICHIER_BAREME, 'utf8')));
}
