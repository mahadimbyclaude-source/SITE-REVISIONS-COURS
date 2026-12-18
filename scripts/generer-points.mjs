// Génère src/data/points-catalogue.js à partir de src/data/points.yaml et des exercices du site :
// { identifiant: [points, niveau de difficulté] } pour chaque exercice qui rapporte des points, et
// une version du barème (empreinte) qui permet au serveur de recalculer les totaux quand il change.
//
// Lancé au début de `npm run build` (donc aussi sur Cloudflare, avant la compilation des
// Functions) et de `npm run dev`. Le fichier n'est réécrit que si son contenu change.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { construireCatalogue } from '../src/lib/points-bareme.js';
import { FICHIER_CATALOGUE, chargerBareme, listerExercices } from './points-commun.mjs';

const bareme = await chargerBareme();
const exercices = await listerExercices();
const catalogue = construireCatalogue(
  exercices.map((e) => ({ id: e.id, difficulte: e.data.difficulte })),
  bareme,
);
const json = JSON.stringify(catalogue);
const version = createHash('sha256').update(json).digest('hex').slice(0, 12);

const lignes = Object.entries(catalogue).map(([id, valeur]) => `  ${JSON.stringify(id)}: ${JSON.stringify(valeur)},`);
const contenu = `// Fichier généré par scripts/generer-points.mjs à partir de src/data/points.yaml : ne pas modifier.
// { identifiant d'exercice: [points, niveau] }, niveau 1 Facile, 2 Moyen, 3 Difficile, 4 Très difficile.
export const VERSION_BAREME = '${version}';

/** @type {Record<string, [number, number]>} */
export const CATALOGUE = {
${lignes.join('\n')}
};
`;

let ancien = '';
try {
  ancien = await readFile(FICHIER_CATALOGUE, 'utf8');
} catch {
  // Premier lancement.
}
if (ancien.replace(/\r\n/g, '\n') !== contenu) await writeFile(FICHIER_CATALOGUE, contenu);
const surcharges = Object.keys(bareme.surcharges).length;
console.log(`Points : ${lignes.length} exercices, ${surcharges} surcharges, barème ${version}.`);
