// Outils des schémas d'optique : positions sur un banc d'optique et pointes de flèches.
//
// Sur le banc, les positions sont en centimètres, avec l'origine au centre optique O de la lentille
// et l'axe des ordonnées vers le haut (comme les mesures algébriques du cours).

const arrondi = (v: number) => Math.round(v * 10) / 10;

/** `xO`, `yAxe` : position du centre optique dans le SVG ; `k` : pixels par centimètre. */
export function banc(xO: number, yAxe: number, k: number) {
  return {
    X: (x: number) => arrondi(xO + x * k),
    Y: (y: number) => arrondi(yAxe - y * k),
  };
}

/** Relation de conjugaison : position de l'image (en cm) pour un objet en `oa` et une distance focale `f`. */
export const conjugue = (oa: number, f: number) => 1 / (1 / f + 1 / oa);

/** Triangle (chemin SVG) placé à la fraction `t` du segment, pointant vers son extrémité. */
export function pointe(x1: number, y1: number, x2: number, y2: number, t = 0.5, taille = 8) {
  const L = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L];
  const [nx, ny] = [-uy, ux];
  const [px, py] = [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  const avant = t >= 1 ? 0 : taille * 0.55;
  const arriere = t >= 1 ? taille : taille * 0.55;
  const pts = [
    [px + ux * avant, py + uy * avant],
    [px - ux * arriere + nx * taille * 0.45, py - uy * arriere + ny * taille * 0.45],
    [px - ux * arriere - nx * taille * 0.45, py - uy * arriere - ny * taille * 0.45],
  ];
  return `M ${pts.map(([x, y]) => `${arrondi(x)},${arrondi(y)}`).join(' L ')} Z`;
}
