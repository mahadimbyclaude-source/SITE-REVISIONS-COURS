// Barème des points : fonctions pures, sans le catalogue généré (utilisables par le script qui
// le génère, par les tests et, via src/lib/points.js, par le site et le serveur).
//
// Catalogue : { [identifiant d'exercice]: [points, niveau] }, niveau de 1 (Facile) à 4 (Très difficile).

export const DIFFICULTES_POINTS = ['Facile', 'Moyen', 'Difficile', 'Très difficile'];

/** Exercice personnalisé exporté de l'éditeur « Mes exercices » (app-perso-…, ctl-perso-…) : 0 point. */
export function estExercicePerso(id) {
  return /\/exercices\/(app|ctl)-perso-/.test(id);
}

const entierValide = (n) => Number.isInteger(n) && n >= 1 && n <= 1000;

/**
 * Valide le contenu de src/data/points.yaml : { defauts: { Facile: 10, … }, surcharges: { id: n } }.
 * Lève une erreur claire sinon.
 */
export function lireBareme(donnees) {
  if (!donnees || typeof donnees !== 'object') throw new Error('points.yaml : fichier vide ou mal formé.');
  const defauts = donnees.defauts ?? {};
  for (const d of DIFFICULTES_POINTS) {
    if (!entierValide(defauts[d])) {
      throw new Error(`points.yaml : « defauts: ${d} » doit être un entier de 1 à 1000.`);
    }
  }
  for (const cle of Object.keys(defauts)) {
    if (!DIFFICULTES_POINTS.includes(cle)) throw new Error(`points.yaml : difficulté inconnue « ${cle} ».`);
  }
  const surcharges = donnees.surcharges ?? {};
  if (typeof surcharges !== 'object' || Array.isArray(surcharges)) {
    throw new Error('points.yaml : « surcharges » doit être une liste « identifiant: points ».');
  }
  for (const [id, n] of Object.entries(surcharges)) {
    if (!entierValide(n)) throw new Error(`points.yaml : « ${id}: ${n} » doit être un entier de 1 à 1000.`);
  }
  return { defauts: { ...defauts }, surcharges: { ...surcharges } };
}

/** Points d'un exercice d'après le barème : surcharge, sinon valeur de sa difficulté. */
export function pointsSelonBareme(id, difficulte, bareme) {
  return bareme.surcharges[id] ?? bareme.defauts[difficulte];
}

/**
 * Catalogue des exercices qui rapportent des points, à partir de [{ id, difficulte }].
 * Les exercices personnalisés en sont exclus. Une surcharge sans exercice lève une erreur.
 */
export function construireCatalogue(exercices, bareme) {
  const catalogue = {};
  for (const { id, difficulte } of [...exercices].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    if (estExercicePerso(id)) continue;
    const niveau = DIFFICULTES_POINTS.indexOf(difficulte) + 1;
    if (niveau === 0) throw new Error(`${id} : difficulté inconnue « ${difficulte} ».`);
    catalogue[id] = [pointsSelonBareme(id, difficulte, bareme), niveau];
  }
  const inconnues = Object.keys(bareme.surcharges).filter((id) => !(id in catalogue));
  if (inconnues.length > 0) {
    throw new Error(`points.yaml : surcharge pour un exercice inexistant ou personnalisé : ${inconnues.join(', ')}`);
  }
  return catalogue;
}

/** Points d'un exercice du catalogue, ou null s'il n'en rapporte pas (inconnu, personnalisé). */
export function pointsDans(catalogue, id) {
  return typeof id === 'string' && Object.hasOwn(catalogue, id) ? catalogue[id][0] : null;
}

/**
 * Bilan d'une liste d'exercices faits : chaque exercice compte une seule fois, les identifiants
 * inconnus ne comptent pas. → { total, nb, parNiveau: [Facile, Moyen, Difficile, Très difficile], ids }
 */
export function bilanDans(catalogue, ids) {
  const vus = new Set();
  const parNiveau = [0, 0, 0, 0];
  let total = 0;
  for (const id of ids) {
    if (vus.has(id) || pointsDans(catalogue, id) === null) continue;
    vus.add(id);
    const [points, niveau] = catalogue[id];
    total += points;
    parNiveau[niveau - 1] += 1;
  }
  return { total, nb: vus.size, parNiveau, ids: [...vus] };
}
