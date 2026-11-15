// Chapitres d'un exercice perso : le chapitre principal et les autres chapitres utilisés.

/** « derivation » (ancien format) → « premiere/maths/derivation », dans la classe et la matière du chapitre principal. */
export function cleComplete(principal: string, valeur: string) {
  if (valeur.includes('/')) return valeur;
  const [classe, matiere] = principal.split('/');
  return classe && matiere ? `${classe}/${matiere}/${valeur}` : valeur;
}

/** Autres chapitres : clés complètes, sans doublon ni le chapitre principal. */
export function normaliserChapitres(principal: string, autres: string[]) {
  return [...new Set(autres.map((v) => cleComplete(principal, v)))].filter((c) => c && c !== principal);
}

/** Tous les chapitres utilisés par un exercice, le chapitre principal en premier. */
export function chapitresUtilises(exo: { chapitre: string; chapitres_mobilises: string[] }) {
  return [exo.chapitre, ...normaliserChapitres(exo.chapitre, exo.chapitres_mobilises)].filter(Boolean);
}
