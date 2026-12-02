// Perspective cavalière pour les figures de géométrie dans l'espace :
// l'axe des x va vers la droite, l'axe des z vers le haut, et l'axe des y « s'enfonce »
// vers le haut à droite (angle de 45°, longueurs multipliées par 0,5).

export interface Point2D {
  x: number;
  y: number;
}

const arrondi = (v: number) => Math.round(v * 10) / 10;

/**
 * Projection : `origine` = position du point (0 ; 0 ; 0), `cote` = longueur d'une unité en pixels.
 * `sens` = 1 : l'axe des y fuit vers le haut à droite ; -1 : vers le haut à gauche.
 */
export function perspective(origine: Point2D, cote: number, fuite = 0.5, sens: 1 | -1 = 1) {
  const c = (fuite * Math.SQRT2) / 2;
  const P = (x: number, y: number, z: number): Point2D => ({
    x: arrondi(origine.x + cote * (x + sens * c * y)),
    y: arrondi(origine.y - cote * (z + c * y)),
  });
  return {
    P,
    /** Chemin SVG reliant des points de l'espace (fermé si `ferme`). */
    chemin(points: [number, number, number][], ferme = false) {
      const d = points.map(([x, y, z], k) => `${k === 0 ? 'M' : 'L'} ${P(x, y, z).x},${P(x, y, z).y}`).join(' ');
      return ferme ? `${d} Z` : d;
    },
  };
}

/** Sommets du cube ABCDEFGH de côté 1 dans le repère (A ; AB, AD, AE). */
export const SOMMETS_CUBE: Record<string, [number, number, number]> = {
  A: [0, 0, 0],
  B: [1, 0, 0],
  C: [1, 1, 0],
  D: [0, 1, 0],
  E: [0, 0, 1],
  F: [1, 0, 1],
  G: [1, 1, 1],
  H: [0, 1, 1],
};

/** Arêtes visibles et cachées quand la fuite va vers la droite (D est le sommet caché). */
export const ARETES_VISIBLES = ['AB', 'BC', 'CG', 'GF', 'FB', 'AE', 'EF', 'EH', 'HG'];
export const ARETES_CACHEES = ['AD', 'DC', 'DH'];

/** Arêtes visibles et cachées quand la fuite va vers la gauche (C est le sommet caché). */
export const ARETES_VISIBLES_GAUCHE = ['AB', 'AD', 'DH', 'AE', 'BF', 'EF', 'FG', 'GH', 'HE'];
export const ARETES_CACHEES_GAUCHE = ['BC', 'CD', 'CG'];
