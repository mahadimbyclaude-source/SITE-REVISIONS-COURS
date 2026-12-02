// Outils des schémas SVG (src/components/schemas/) : particules réparties « au hasard »,
// mais toujours aux mêmes endroits d'un build à l'autre (générateur pseudo-aléatoire à graine).

export interface Point {
  x: number;
  y: number;
}

export interface Zone {
  x: number;
  y: number;
  largeur: number;
  hauteur: number;
}

/** Nombres pseudo-aléatoires dans [0 ; 1[ (xorshift32), reproductibles pour une même graine. */
export function generateur(graine: number) {
  let etat = graine >>> 0 || 1;
  return () => {
    etat ^= etat << 13;
    etat >>>= 0;
    etat ^= etat >>> 17;
    etat ^= etat << 5;
    etat >>>= 0;
    return etat / 2 ** 32;
  };
}

const arrondi = (v: number) => Math.round(v * 10) / 10;

/** `n` points dans la zone, deux points étant toujours distants d'au moins `ecart`. */
export function pointsAuHasard(n: number, zone: Zone, ecart: number, graine = 1): Point[] {
  const alea = generateur(graine);
  const points: Point[] = [];
  for (let essai = 0; points.length < n && essai < 50_000; essai++) {
    const p = { x: zone.x + alea() * zone.largeur, y: zone.y + alea() * zone.hauteur };
    if (points.every((q) => (p.x - q.x) ** 2 + (p.y - q.y) ** 2 >= ecart ** 2)) points.push(p);
  }
  if (points.length < n) {
    throw new Error(`Schéma : impossible de placer ${n} points espacés de ${ecart} dans la zone.`);
  }
  return points.map((p) => ({ x: arrondi(p.x), y: arrondi(p.y) }));
}

/** `n` angles (en degrés) pseudo-aléatoires, pour orienter des molécules. */
export function anglesAuHasard(n: number, graine = 1): number[] {
  const alea = generateur(graine);
  return Array.from({ length: n }, () => Math.round(alea() * 180));
}

/**
 * Repère pour tracer des courbes : `origine` est la position de l'origine dans le SVG,
 * `ux` et `uy` le nombre de pixels par unité sur chaque axe (l'axe des ordonnées monte).
 */
export function repere(origine: Point, ux: number, uy: number) {
  const X = (x: number) => arrondi(origine.x + x * ux);
  const Y = (y: number) => arrondi(origine.y - y * uy);
  return {
    X,
    Y,
    /** Chemin SVG de la courbe de `f` entre `a` et `b` (`n` segments). */
    courbe(f: (x: number) => number, a: number, b: number, n = 80) {
      return Array.from({ length: n + 1 }, (_, k) => {
        const x = a + ((b - a) * k) / n;
        return `${k === 0 ? 'M' : 'L'} ${X(x)},${Y(f(x))}`;
      }).join(' ');
    },
    /** Domaine compris entre les courbes de `bas` et de `haut`, pour x entre `a` et `b` (chemin fermé). */
    domaine(bas: (x: number) => number, haut: (x: number) => number, a: number, b: number, n = 80) {
      const pts = (f: (x: number) => number, sens: 1 | -1) =>
        Array.from({ length: n + 1 }, (_, k) => {
          const x = sens === 1 ? a + ((b - a) * k) / n : b - ((b - a) * k) / n;
          return `${X(x)},${Y(f(x))}`;
        });
      return `M ${[...pts(haut, 1), ...pts(bas, -1)].join(' L ')} Z`;
    },
  };
}
