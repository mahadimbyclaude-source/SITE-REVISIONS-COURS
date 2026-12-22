// Éléments de dessin communs aux scènes : vecteurs et leurs noms, formule sous la figure,
// position du doigt ou de la souris, rangement des noms.
import { creer, nombre, opacite, placer } from './outils';
import { HAUTEUR, LARGEUR } from './plateau';

export type Ancre = 'start' | 'middle' | 'end';
export type Place = [number, number, Ancre];

/** Vecteur : un trait et sa pointe, de la couleur --a-<couleur>. */
export function creerVecteur(parent: Element, couleur: string, pointe = 13) {
  const el = creer('g', { class: 'a-vecteur' }, parent);
  el.style.setProperty('--couleur', `var(--a-${couleur})`);
  const ligne = creer('line', {}, el);
  const tete = creer('path', {}, el);
  return {
    el,
    tracer(x1: number, y1: number, x2: number, y2: number, epaisseur = 4) {
      const l = Math.hypot(x2 - x1, y2 - y1);
      const p = Math.min(pointe, l);
      const [ux, uy] = l > 0.01 ? [(x2 - x1) / l, (y2 - y1) / l] : [1, 0];
      const [bx, by] = [x2 - p * ux, y2 - p * uy];
      const demi = 0.46 * p + 0.35 * (epaisseur - 4);
      placer(ligne, { x1, y1, x2: x2 - 0.8 * p * ux, y2: y2 - 0.8 * p * uy });
      ligne.style.strokeWidth = String(l > 0.5 ? epaisseur : 0);
      const n = (v: number) => v.toFixed(2);
      placer(tete, { d: `M ${n(x2)},${n(y2)} L ${n(bx - demi * uy)},${n(by + demi * ux)} L ${n(bx + demi * uy)},${n(by - demi * ux)} Z` });
    },
  };
}

/** Nom d'un vecteur, avec sa flèche. Se place avec poserNom. */
export function nomVecteur(lettres: string, couleur: string, parent: Element) {
  const g = creer('g', { class: `a-nom-vecteur a-texte-${couleur}` }, parent);
  const l = 5 + 5.5 * lettres.length;
  creer('path', { d: `M ${-l},-17 H ${l} M ${l - 5},-20.5 L ${l},-17 L ${l - 5},-13.5` }, g);
  const t = creer('text', { class: `a-nom a-texte-${couleur}`, 'text-anchor': 'middle' }, g);
  t.textContent = lettres;
  return g;
}

/** Place le nom d'un vecteur : milieu du nom en (x ; y). */
export const poserNom = (g: SVGGElement, x: number, y: number, taille = 1) =>
  g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${Math.max(0, taille).toFixed(3)}) translate(0 7)`);

/** Formule écrite sous la figure, en HTML : elle garde sa taille quand la caméra bouge. */
export function creerFormule(svg: SVGSVGElement) {
  const p = document.createElement('p');
  p.className = 'anim-formule';
  p.setAttribute('aria-hidden', 'true');
  svg.after(p);
  let ecrite = '';
  /** Écrit la dernière formule dont l'instant est passé. */
  return (u: number, formules: [number, string][]) => {
    const [instant, html] = formules.filter(([a]) => u >= a).at(-1) ?? [0, ''];
    if (html !== ecrite) p.innerHTML = ecrite = html;
    opacite(p, html ? Math.min(1, 0.05 + (u - instant) / 0.08) : 0);
  };
}

/** Nom d'un vecteur dans une formule. */
export const vect = (lettres: string, couleur = '') => `<b class="a-vect${couleur && ` a-texte-${couleur}`}">${lettres}</b>`;
export const colorer = (texte: string, couleur: string) => `<span class="a-texte-${couleur}">${texte}</span>`;

/** Un nombre sans décimales inutiles : 6, −4,3. */
export const simple = (v: number, decimales = 1) => nombre(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : decimales);

/** « = » si toutes les valeurs affichées avec tant de décimales sont exactes, « ≈ » sinon. */
export const egal = (valeurs: number[], decimales = 1) =>
  valeurs.every((v) => Math.abs(v * 10 ** decimales - Math.round(v * 10 ** decimales)) < 1e-6) ? '=' : '≈';

/** Position du doigt ou de la souris dans le dessin, quand l'image est entière. */
export function positionPointeur(svg: SVGSVGElement, e: PointerEvent): [number, number] {
  const cadre = svg.getBoundingClientRect();
  const echelle = Math.min(cadre.width / LARGEUR, cadre.height / HAUTEUR);
  return [
    (e.clientX - cadre.left - (cadre.width - LARGEUR * echelle) / 2) / echelle,
    (e.clientY - cadre.top - (cadre.height - HAUTEUR * echelle) / 2) / echelle,
  ];
}

/** Points d'un segment, espacés de 6 pixels : pour ranger(). */
export function pointsDuTrait(x1: number, y1: number, x2: number, y2: number) {
  const n = Math.min(200, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 6));
  return Array.from({ length: n + 1 }, (_, i) => [x1 + ((x2 - x1) * i) / (n || 1), y1 + ((y2 - y1) * i) / (n || 1)]);
}

/**
 * Range les noms d'une figure que l'élève déplace : chaque nom essaie ses places et garde celle qui
 * recouvre le moins les noms déjà rangés et les traits (encre). À égalité, la première gagne.
 */
export function ranger(noms: [SVGTextElement, Place[]][], encre: number[][]) {
  const prises: DOMRect[] = [];
  const commun = (a: number, la: number, d: number, ld: number) => Math.max(0, Math.min(a + la, d + ld) - Math.max(a, d));
  for (const [el, places] of noms) {
    if (el.style.display === 'none') continue;
    let choix: Place = [Number(el.getAttribute('x')), Number(el.getAttribute('y')), (el.getAttribute('text-anchor') ?? 'start') as Ancre];
    let boite = el.getBBox();
    let moindre = Infinity;
    for (const place of places) {
      placer(el, { x: place[0], y: place[1], 'text-anchor': place[2] });
      const b = el.getBBox();
      const recouvert = prises.reduce((n, a) => n + commun(a.x, a.width, b.x, b.width) * commun(a.y, a.height, b.y, b.height), 0);
      const traits = encre.filter(([x, y]) => x > b.x && x < b.x + b.width && y > b.y + 3 && y < b.y + b.height - 3).length;
      const cout = recouvert + 12 * traits;
      if (cout < moindre) [moindre, choix, boite] = [cout, place, b];
      if (cout === 0) break;
    }
    placer(el, { x: choix[0], y: choix[1], 'text-anchor': choix[2] });
    prises.push(boite);
  }
}
