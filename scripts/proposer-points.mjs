// Propose des surcharges de points (± 25 % du barème par défaut) pour les exercices plus longs ou
// plus courts que les autres exercices de même difficulté et de même type.
//
//   node scripts/proposer-points.mjs              affiche le tableau Markdown des propositions
//   node scripts/proposer-points.mjs --ecrire     remplace la section « surcharges » de points.yaml
//                                                 (attention : efface les corrections faites à la main)
//   --tableau=<fichier>                           écrit le tableau dans ce fichier
//
// Heuristique : pour chaque groupe (type d'exercice + difficulté), chaque indicateur est comparé
// à sa médiane dans le groupe (logarithme du rapport), puis moyenné avec des poids :
//   durée estimée 35 %, longueur de la correction 30 %, nombre de questions 25 %,
//   nombre de chapitres mobilisés 10 % (seuls les indicateurs présents comptent).
// Les 15 % d'exercices les plus « lourds » de chaque groupe passent à +25 %, les 15 % les plus
// légers à −25 % ; les autres gardent la valeur par défaut (pas de surcharge).
import { readFile, writeFile } from 'node:fs/promises';
import { estExercicePerso } from '../src/lib/points-bareme.js';
import { FICHIER_BAREME, chargerBareme, listerExercices } from './points-commun.mjs';

const PART = 0.15;
const POIDS = { duree: 0.35, correction: 0.3, questions: 0.25, chapitres: 0.1 };

/** Questions de l'énoncé : « 1. », « 2) », « **a.** », « a) » en début de ligne (au moins 1). */
function compterQuestions(enonce) {
  const lignes = String(enonce ?? '').split('\n');
  const n = lignes.filter((l) => /^\s*(?:[-*]\s*)?(?:\*\*)?(?:\d+|[a-h])[.)](?:\*\*)?\s/.test(l)).length;
  return Math.max(1, n);
}

function indicateurs(data) {
  return {
    duree: Number.isInteger(data.duree_estimee) ? data.duree_estimee : null,
    correction: String(data.correction ?? '').length,
    questions: compterQuestions(data.enonce),
    chapitres: Array.isArray(data.chapitres_mobilises) ? data.chapitres_mobilises.length : null,
  };
}

function mediane(valeurs) {
  const v = [...valeurs].sort((a, b) => a - b);
  if (v.length === 0) return null;
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
}

const bareme = await chargerBareme();
const exercices = (await listerExercices()).filter((e) => !estExercicePerso(e.id));

const groupes = new Map();
for (const e of exercices) {
  const cle = `${e.data.type}|${e.data.difficulte}`;
  if (!groupes.has(cle)) groupes.set(cle, []);
  groupes.get(cle).push({ id: e.id, difficulte: e.data.difficulte, ind: indicateurs(e.data) });
}

const propositions = [];
for (const membres of groupes.values()) {
  const medianes = Object.fromEntries(
    Object.keys(POIDS).map((k) => [k, mediane(membres.map((m) => m.ind[k]).filter((x) => x !== null && x > 0))]),
  );
  for (const m of membres) {
    let somme = 0;
    let poids = 0;
    for (const [k, w] of Object.entries(POIDS)) {
      const x = m.ind[k];
      if (x === null || x <= 0 || !medianes[k]) continue;
      somme += w * Math.log(x / medianes[k]);
      poids += w;
    }
    m.score = poids ? somme / poids : 0;
  }
  const tries = [...membres].sort((a, b) => a.score - b.score || (a.id < b.id ? -1 : 1));
  const n = Math.round(tries.length * PART);
  tries.forEach((m, i) => {
    const defaut = bareme.defauts[m.difficulte];
    const facteur = i < n ? 0.75 : i >= tries.length - n ? 1.25 : 1;
    if (facteur !== 1) propositions.push({ ...m, defaut, points: Math.round(defaut * facteur) });
  });
}
propositions.sort((a, b) => (a.id < b.id ? -1 : 1));

const fmt = (x) => (x === null ? '—' : String(x));
const tableau = [
  '| Exercice | Difficulté | Défaut | Proposé | Durée (min) | Questions | Correction (car.) |',
  '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
  ...propositions.map(
    (p) =>
      `| \`${p.id}\` | ${p.difficulte} | ${p.defaut} | **${p.points}** | ${fmt(p.ind.duree)} | ${p.ind.questions} | ${p.ind.correction} |`,
  ),
].join('\n');
const optionTableau = process.argv.find((a) => a.startsWith('--tableau='));
if (optionTableau) await writeFile(optionTableau.slice('--tableau='.length), `${tableau}\n`);

if (process.argv.includes('--ecrire')) {
  const texte = (await readFile(FICHIER_BAREME, 'utf8')).replace(/\r\n/g, '\n');
  const debut = texte.indexOf('\nsurcharges:');
  if (debut < 0) throw new Error('points.yaml : section « surcharges: » introuvable.');
  const corps = propositions.length
    ? `\nsurcharges:\n${propositions.map((p) => `  ${p.id}: ${p.points}`).join('\n')}\n`
    : '\nsurcharges: {}\n';
  await writeFile(FICHIER_BAREME, texte.slice(0, debut) + corps);
  console.log(`${propositions.length} surcharges écrites dans src/data/points.yaml.`);
} else if (!optionTableau) {
  console.log(tableau);
}
console.error(`${propositions.length} propositions sur ${exercices.length} exercices.`);
