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

/** Nombre écrit à la française dans un dessin : virgule décimale et vrai signe moins. */
export const nombre = (v: number) =>
  String(Math.round(v * 1000) / 1000)
    .replace('.', ',')
    .replace('-', '−');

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
    /**
     * Courbe de `f` entre `a` et `b`, limitée à la bande ymin ≤ y ≤ ymax : la courbe s'arrête
     * exactement au bord de la bande (asymptote, croissance rapide) et reprend si elle y revient.
     */
    courbeDans(f: (x: number) => number, a: number, b: number, ymin: number, ymax: number, n = 240) {
      const dedans = (x: number) => {
        const y = f(x);
        return Number.isFinite(y) && y >= ymin && y <= ymax;
      };
      // Entre un point dans la bande (p) et un point hors de la bande (q) : dichotomie vers le bord.
      const bord = (p: number, q: number) => {
        for (let i = 0; i < 40; i++) {
          const m = (p + q) / 2;
          if (dedans(m)) p = m;
          else q = m;
        }
        return p;
      };
      const point = (x: number) => `${X(x)},${Y(f(x))}`;
      const morceaux: string[][] = [];
      let courant: string[] = [];
      let xPrec = a;
      if (dedans(a)) courant.push(point(a));
      for (let k = 1; k <= n; k++) {
        const x = a + ((b - a) * k) / n;
        if (dedans(x) && !dedans(xPrec)) courant = [point(bord(x, xPrec))];
        if (!dedans(x) && dedans(xPrec)) {
          courant.push(point(bord(xPrec, x)));
          morceaux.push(courant);
          courant = [];
        }
        if (dedans(x)) courant.push(point(x));
        xPrec = x;
      }
      morceaux.push(courant);
      return morceaux
        .filter((m) => m.length > 1)
        .map((m) => `M ${m.join(' L ')}`)
        .join(' ');
    },
    /** Droite passant par (x0 ; y0), de coefficient directeur m, coupée au cadre [xmin ; xmax] × [ymin ; ymax]. */
    droite(x0: number, y0: number, m: number, [xmin, xmax]: number[], [ymin, ymax]: number[]) {
      let debut = xmin;
      let fin = xmax;
      if (m !== 0) {
        const xa = x0 + (ymin - y0) / m;
        const xb = x0 + (ymax - y0) / m;
        debut = Math.max(debut, Math.min(xa, xb));
        fin = Math.min(fin, Math.max(xa, xb));
      }
      const y = (x: number) => y0 + m * (x - x0);
      return `M ${X(debut)},${Y(y(debut))} L ${X(fin)},${Y(y(fin))}`;
    },
  };
}

/** Point du cercle de centre (cx ; cy) et de rayon R repéré par l'angle t (en radians, sens direct). */
export function surCercle(cx: number, cy: number, R: number, t: number): Point {
  return { x: arrondi(cx + R * Math.cos(t)), y: arrondi(cy - R * Math.sin(t)) };
}

/** Chemin SVG de l'arc de ce cercle allant de l'angle t1 à l'angle t2 (sens direct si t2 > t1). */
export function arc(cx: number, cy: number, R: number, t1: number, t2: number) {
  const a = surCercle(cx, cy, R, t1);
  const b = surCercle(cx, cy, R, t2);
  const grandArc = Math.abs(t2 - t1) > Math.PI ? 1 : 0;
  // L'axe des ordonnées du SVG descend : le sens direct correspond à sweep-flag = 0.
  const sens = t2 > t1 ? 0 : 1;
  return `M ${a.x},${a.y} A ${R},${R} 0 ${grandArc} ${sens} ${b.x},${b.y}`;
}
