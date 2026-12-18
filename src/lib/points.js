// Points des exercices : LA fonction partagée par le site (badge « +20 pts », au build) et par le
// serveur (functions/_commun/points.js), à partir du catalogue généré depuis src/data/points.yaml.
import { CATALOGUE, VERSION_BAREME } from '../data/points-catalogue.js';
import { bilanDans, pointsDans } from './points-bareme.js';

export { CATALOGUE, VERSION_BAREME };

/** Points que rapporte l'exercice, ou null s'il n'en rapporte pas (inconnu, personnalisé). */
export function pointsExercice(id) {
  return pointsDans(CATALOGUE, id);
}

/** Total, nombre et répartition par difficulté d'une liste d'exercices faits (sans doublon). */
export function bilanPoints(ids) {
  return bilanDans(CATALOGUE, ids);
}
