// Géométrie dans l'espace pour les scènes : la figure tourne, et le dessin la projette à plat.
// Projection orthogonale : les droites parallèles restent parallèles et les milieux restent des milieux.
export type Point3 = [number, number, number];
export type Point2 = [number, number];

export const plus = (a: Point3, b: Point3): Point3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const moins = (a: Point3, b: Point3): Point3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const fois = (k: number, a: Point3): Point3 => [k * a[0], k * a[1], k * a[2]];
export const scalaire = (a: Point3, b: Point3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const norme = (a: Point3) => Math.hypot(...a);
export const unitaire = (a: Point3): Point3 => fois(1 / norme(a), a);
/** Point du segment [a ; b] : a pour t = 0, b pour t = 1. */
export const surSegment = (a: Point3, b: Point3, t: number): Point3 => plus(a, fois(t, moins(b, a)));

/** Plan : un polygone convexe de l'espace et un vecteur normal. */
export interface Plan {
  contour: Point3[];
  normal: Point3;
}

/** Point de vue sur la figure, qui tourne autour de son centre. */
export class Vue {
  /** Direction qui va de la figure vers l'œil. */
  oeil: Point3 = [0, -1, 0];
  private c = [1, 0, 1, 0];

  constructor(
    private centre: Point3,
    private milieu: Point2,
    private echelle: number,
  ) {}

  /** Tourne la figure autour de la verticale, puis lève l'œil (en degrés). (0 ; 0) : vue de face. */
  orienter(tour: number, hauteur: number) {
    const [a, h] = [(tour * Math.PI) / 180, (hauteur * Math.PI) / 180];
    this.c = [Math.cos(a), Math.sin(a), Math.cos(h), Math.sin(h)];
    const [ca, sa, ch, sh] = this.c;
    this.oeil = [-sa * ch, -ca * ch, sh];
  }

  /** Place dans le dessin. */
  projeter(p: Point3): Point2 {
    const [ca, sa, ch, sh] = this.c;
    const [x, y, z] = moins(p, this.centre);
    return [this.milieu[0] + this.echelle * (x * ca - y * sa), this.milieu[1] - this.echelle * (z * ch + (x * sa + y * ca) * sh)];
  }

  /** Plus grand : plus près de l'œil. */
  proximite(p: Point3) {
    return scalaire(moins(p, this.centre), this.oeil);
  }

  /** Partie du segment [a ; b] cachée derrière le plan : deux valeurs entre 0 et 1, ou null. */
  cachee(a: Point3, b: Point3, plan: Plan): [number, number] | null {
    // Du côté opposé à l'œil : une inéquation du premier degré en t.
    const cote = Math.sign(scalaire(this.oeil, plan.normal));
    const distance = (p: Point3) => cote * scalaire(moins(p, plan.contour[0]), plan.normal);
    let [t0, t1] = [0, 1];
    const garder = (enA: number, enB: number) => {
      // Garde les t où la valeur, qui va de enA à enB, est positive.
      if (enA <= 0 && enB <= 0) t1 = -1;
      else if (enA < 0) t0 = Math.max(t0, enA / (enA - enB));
      else if (enB < 0) t1 = Math.min(t1, enA / (enA - enB));
    };
    garder(-distance(a) - 1e-6, -distance(b) - 1e-6);
    // Et à l'intérieur du polygone, dans le dessin.
    const [p, q] = [this.projeter(a), this.projeter(b)];
    const s = plan.contour.map((x) => this.projeter(x));
    const aire = s.reduce((t, [x, y], i) => t + x * s[(i + 1) % s.length][1] - y * s[(i + 1) % s.length][0], 0);
    if (Math.abs(aire) < 1) return null;
    s.forEach(([x, y], i) => {
      const [x2, y2] = s[(i + 1) % s.length];
      const dedans = ([u, v]: Point2) => Math.sign(aire) * ((x2 - x) * (v - y) - (y2 - y) * (u - x));
      garder(dedans(p), dedans(q));
    });
    return t1 - t0 > 1e-3 ? [t0, t1] : null;
  }
}

export const trace = (points: Point2[], ferme = false) =>
  `M ${points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' L ')}${ferme ? ' Z' : ''}`;
