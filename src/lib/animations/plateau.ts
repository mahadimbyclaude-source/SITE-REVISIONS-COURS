// Ce que toutes les scènes ont en commun : cadrage, apparitions, ondes, pointes de stylo et battements.
// Une scène décrit sa mise en scène dans des tableaux (Partition), puis demande au plateau, à chaque
// image, où en est chaque élément. Les instants sont comptés en phrases de la voix.
import { borner, bosse, chemin, creer, entre, melanger, opacite, placer, rebond } from './outils';

/** Dimensions du dessin. */
export const LARGEUR = 460;
export const HAUTEUR = 420;

/** Réglage du système « réduire les animations » : ni caméra, ni rebonds, ni ondes. */
export const calme = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Instant, centre de l'image (dans le dessin) et grossissement. */
export type Cadrage = [number, number, number, number];
const ENTIER: Cadrage = [0, LARGEUR / 2, HAUTEUR / 2, 1];

export interface Partition {
  /** Numéro de l'étape de manipulation libre (la dernière). */
  libre: number;
  /** Opacité de chaque élément à la fin de chaque étape. */
  opacites: Record<string, number[]>;
  /** Quand cette opacité change, par étape. Par défaut : au début de la première phrase. */
  fenetres: Record<string, Record<number, [number, number]>>;
  /** Éléments qui surgissent : étape et instant. */
  surgir: Record<string, [number, number][]>;
  /** Éléments mis en avant au moment où la voix en parle : nom et instant, par étape. */
  pulsations: Record<number, [string, number][]>;
  /** Mouvements de caméra, par étape. Chacun repart du cadrage de l'étape précédente. */
  camera: Record<number, Cadrage[]>;
}

export class Plateau {
  etape = 0;
  u = 0;
  vue = { x: 0, y: 0, l: LARGEUR, h: HAUTEUR };
  zoom = 1;
  private ondes: SVGCircleElement[] = [];
  private pointes: SVGCircleElement[] = [];
  private nbOndes = 0;
  private nbPointes = 0;

  constructor(
    private svg: SVGSVGElement,
    private partition: Partition,
  ) {}

  /** Crée les ondes et les pointes de stylo, à cette profondeur du dessin. */
  creerEffets() {
    this.ondes = [0, 1, 2].map(() => creer('circle', { class: 'a-onde' }, this.svg));
    this.pointes = [0, 1, 2].map(() => creer('circle', { class: 'a-pointe', r: 5 }, this.svg));
  }

  /** À appeler au début de chaque image. */
  commencer(etape: number, u: number) {
    this.etape = etape;
    this.u = u;
    this.nbOndes = 0;
    this.nbPointes = 0;
    const [cx, cy, zoom] = this.cadrer();
    this.zoom = zoom;
    this.vue = { l: LARGEUR / zoom, h: HAUTEUR / zoom, x: cx - LARGEUR / 2 / zoom, y: cy - HAUTEUR / 2 / zoom };
    this.svg.setAttribute('viewBox', [this.vue.x, this.vue.y, this.vue.l, this.vue.h].map((n) => n.toFixed(2)).join(' '));
  }

  /** À appeler à la fin de chaque image : cache les effets qui n'ont pas servi. */
  finir() {
    for (const el of this.ondes.slice(this.nbOndes)) opacite(el, 0);
    for (const el of this.pointes.slice(this.nbPointes)) opacite(el, 0);
  }

  /** Quand l'image s'élargit, les noms grossissent d'autant : ils restent lisibles. */
  get loupe() {
    return Math.max(1, 1 / this.zoom);
  }

  /** Garde une abscisse ou une ordonnée dans l'image. */
  dansX(v: number, marge: number) {
    return borner(v, this.vue.x + marge, this.vue.x + this.vue.l - marge);
  }
  dansY(v: number, haut: number, bas = haut) {
    return borner(v, this.vue.y + haut, this.vue.y + this.vue.h - bas);
  }

  /** Opacité d'un élément à cet instant. */
  op(nom: string) {
    const [a, b] = this.partition.fenetres[nom]?.[this.etape] ?? [0, 0.3];
    const table = this.partition.opacites[nom];
    return melanger(this.etape === 0 ? 0 : table[this.etape - 1], table[this.etape], entre(this.u, a, b));
  }

  /** Taille d'un élément : il surgit à son instant, puis garde sa taille. */
  surgir(nom: string) {
    const instant = this.partition.surgir[nom].find(([e]) => e === this.etape)?.[1];
    return instant === undefined || calme ? 1 : rebond((this.u - instant) / 0.22);
  }

  /** Mise en avant d'un élément nommé par la voix (0 à 1). */
  battement(nom: string) {
    if (calme) return 0;
    const instants = this.partition.pulsations[this.etape] ?? [];
    return Math.max(0, ...instants.map(([n, a]) => (n === nom ? bosse(this.u, a, a + 0.2) : 0)));
  }

  /** Onde autour d'un point (dans le dessin), à l'étape « dans », à partir de l'instant a. */
  onde(dans: number, a: number, x: number, y: number, couleur = 'angle') {
    const q = (this.u - a) / 0.32;
    if (calme || this.etape !== dans || q <= 0 || q >= 1 || this.nbOndes === this.ondes.length) return;
    const el = this.ondes[this.nbOndes++];
    placer(el, { cx: x, cy: y, r: 5 + 26 * (1 - (1 - q) ** 2) });
    el.style.stroke = `var(--a-${couleur})`;
    opacite(el, 1 - q);
  }

  /** Pointe lumineuse au bout d'une ligne en train de se tracer (g entre 0 et 1). */
  pointe(g: number, x: number, y: number, couleur = 'angle') {
    if (g <= 0 || g >= 1 || this.nbPointes === this.pointes.length) return;
    const el = this.pointes[this.nbPointes++];
    placer(el, { cx: x, cy: y });
    el.style.fill = `var(--a-${couleur})`;
    opacite(el, Math.min(1, 8 * g, 8 * (1 - g)));
  }

  /** Centre et grossissement de l'image. Sans mouvement (réglage du système), elle reste entière. */
  private cadrer(): [number, number, number] {
    const { camera, libre } = this.partition;
    if (calme || this.etape === libre) return [ENTIER[1], ENTIER[2], ENTIER[3]];
    let avant = ENTIER;
    for (let e = 0; e < this.etape; e++) avant = camera[e]?.at(-1) ?? avant;
    const vues = camera[this.etape] ?? [];
    const [premiere] = vues;
    const suite = !premiere || premiere[0] > 0 ? [[0, avant[1], avant[2], avant[3]] as Cadrage, ...vues] : vues;
    const axe = (i: 1 | 2 | 3) => (suite.length === 1 ? suite[0][i] : chemin(this.u, suite.map((c) => [c[0], c[i]])));
    return [axe(1), axe(2), axe(3)];
  }
}
