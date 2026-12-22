// Dessin de l'animation du cercle trigonométrique. Tout est recalculé à chaque image à partir de
// l'étape et de son avancement u, compté en phrases de la voix (1.5 : au milieu de la deuxième).
// Les longueurs sont exactes, à l'échelle du cercle.
import { borner, bosse, chemin, creer, entre, grossir, melanger, nombre, opacite, placer, rebond } from '../outils';
import { pointsDuTrait, positionPointeur, ranger, type Ancre, type Place } from '../dessin';
import { calme, Plateau, type Cadrage } from '../plateau';
import type { CreerScene } from '../types';

/** Centre et rayon du cercle dans le dessin (viewBox 460 × 420). */
const OX = 188;
const OY = 236;
const R = 128;
const X = (x: number) => OX + R * x;
const Y = (y: number) => OY - R * y;

/** Étapes, dans l'ordre de etapes.ts. */
const E = {
  cercle: 0, enroulement: 1, cos: 2, sin: 3, tour: 4, pythagore: 5, tan: 6, envol: 7, cot: 8, sec: 9, csc: 10, co: 11, libre: 12,
};
/** Angle de la plupart des étapes (environ 52°), et angle de l'étape « Pourquoi co ? ». */
const ANGLE = 0.9;
const ANGLE_CO = 0.5;

const FONCTIONS = ['cos', 'sin', 'tan', 'cot', 'sec', 'csc'] as const;
type Fonction = (typeof FONCTIONS)[number];

const CALCULS: Record<Fonction, (c: number, s: number) => number> = {
  cos: (c) => c,
  sin: (_, s) => s,
  tan: (c, s) => s / c,
  cot: (c, s) => c / s,
  sec: (c) => 1 / c,
  csc: (_, s) => 1 / s,
};
/** Longueur au-dessous de laquelle l'étiquette n'a plus la place de s'afficher. */
const PLACE: Record<Fonction, number> = { cos: 0.24, sin: 0.12, tan: 0.12, cot: 0.24, sec: 0, csc: 0 };
/** Au-delà, la valeur est tenue pour infinie (cosinus ou sinus nul). */
const INFINI = 1000;

// Opacité de chaque élément à la fin des étapes 0 à 12. Entre deux étapes, elle change en douceur
// pendant la fenêtre FENETRES (par défaut, le début de la première phrase).
const PALE = 0.22;
const OPACITES: Record<string, number[]> = {
  sens:       [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  droite:     [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  arc:        [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  M:          [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  secteur:    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  rayon:      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1],
  versX:      [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  versY:      [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  signes:     [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  triangle:   [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
  angleDroit: [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  barre:      [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  coordonnees: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  grand:      [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
  haut:       [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  tangenteI:  [0, 0, 0, 0, 0, 0, 1, 1, PALE, 1, PALE, 1, 1],
  tangenteJ:  [0, 0, 0, 0, 0, 0, 0, 0, 1, PALE, 1, 1, 1],
  demiDroite: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 1],
  T:          [0, 0, 0, 0, 0, 0, 1, 1, 0, 1, PALE, 0, 1],
  K:          [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1],
  miroir:     [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  cos:        [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, PALE, 0, 1],
  sin:        [0, 0, 0, 1, 1, 1, 1, 1, 1, PALE, 1, 1, 1],
  tan:        [0, 0, 0, 0, 0, 0, 1, 1, PALE, 1, PALE, 1, 1],
  cot:        [0, 0, 0, 0, 0, 0, 0, 0, 1, PALE, 1, 0, 1],
  sec:        [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, PALE, 1, 1],
  csc:        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
};
const FENETRES: Record<string, Record<number, [number, number]>> = {
  sens: { [E.cercle]: [2.3, 2.35] },
  arc: { [E.enroulement]: [0.6, 0.62] },
  secteur: { [E.enroulement]: [3.5, 3.7] },
  M: { [E.enroulement]: [2.3, 2.33] },
  versX: { [E.cos]: [0.12, 0.15] },
  versY: { [E.sin]: [0.12, 0.15] },
  cos: { [E.cos]: [1.1, 1.12] },
  sin: { [E.sin]: [1.1, 1.12] },
  coordonnees: { [E.sin]: [3.25, 3.35], [E.tour]: [0, 0.15] },
  signes: { [E.tour]: [0.2, 0.5] },
  triangle: { [E.pythagore]: [0.5, 0.75] },
  angleDroit: { [E.pythagore]: [1.02, 1.1] },
  barre: { [E.pythagore]: [2.15, 2.3] },
  tangenteI: { [E.tan]: [0.15, 0.17] },
  demiDroite: { [E.tan]: [2.1, 2.12] },
  T: { [E.tan]: [2.6, 2.63], [E.sec]: [0.52, 0.55] },
  tan: { [E.tan]: [3.1, 3.12] },
  grand: { [E.tan]: [4.12, 4.2], [E.sec]: [2.02, 2.2] },
  tangenteJ: { [E.cot]: [0.2, 0.22] },
  K: { [E.cot]: [1.5, 1.53], [E.csc]: [0.66, 0.69] },
  cot: { [E.cot]: [2.1, 2.12] },
  sec: { [E.sec]: [1.1, 1.12] },
  csc: { [E.csc]: [1.1, 1.12] },
  haut: { [E.csc]: [2.02, 2.2] },
  miroir: { [E.co]: [1.03, 1.05] },
};
/** Tracé progressif des longueurs, à l'étape où elles apparaissent ; puis instant où la voix les nomme. */
const TRACES: Record<Fonction, [number, number, number, number]> = {
  cos: [E.cos, 1.1, 1.5, 1.6],
  sin: [E.sin, 1.1, 1.55, 1.65],
  tan: [E.tan, 3.1, 3.42, 3.45],
  cot: [E.cot, 2.1, 2.42, 2.45],
  sec: [E.sec, 1.12, 1.65, 1.5],
  csc: [E.csc, 1.12, 1.65, 1.5],
};
/** Points et noms qui surgissent : étape et instant. */
const SURGIR: Record<string, [number, number][]> = {
  O: [[E.cercle, 0.25]],
  I: [[E.cercle, 0.45]],
  J: [[E.cercle, 0.55]],
  M: [[E.enroulement, 2.3]],
  nomM: [[E.enroulement, 2.62]],
  T: [[E.tan, 2.6], [E.sec, 0.52]],
  K: [[E.cot, 1.5], [E.csc, 0.66]],
};
/** Longueurs mises en avant au moment où la voix en parle. */
const PULSATIONS: Record<number, [Fonction, number][]> = {
  [E.cos]: [['cos', 1.62]],
  [E.sin]: [['sin', 1.68], ['cos', 3.52], ['sin', 3.72]],
  [E.tour]: [['cos', 1.35], ['cos', 2.35], ['sin', 3.35], ['sin', 4.35]],
  [E.pythagore]: [['cos', 2.4], ['sin', 2.62]],
  [E.tan]: [['tan', 3.5], ['tan', 4.55], ['sin', 4.68], ['cos', 4.82]],
  [E.envol]: [['cos', 3.12], ['tan', 3.5]],
  [E.cot]: [['cot', 2.55], ['cos', 3.35], ['sin', 3.65]],
  [E.sec]: [['sec', 1.7], ['cos', 2.4], ['sec', 2.7]],
  [E.csc]: [['csc', 1.7], ['sin', 2.4], ['csc', 2.7]],
  [E.co]: [['sin', 2.08], ['tan', 3.08], ['sec', 4.08], ['sin', 5.2], ['tan', 5.2], ['sec', 5.2]],
};
/** Trajet de M : angle en fonction de l'instant. Ailleurs, M reste à sa place (ANGLE). */
const TRAJETS: Record<number, [number, number][]> = {
  [E.cos]: [[2.05, ANGLE], [2.35, 0.4], [2.7, 1.25], [2.95, ANGLE]],
  [E.sin]: [[2.02, ANGLE], [2.42, 1.42], [2.93, 0.3], [3.25, ANGLE]],
  [E.tour]: [[0.35, ANGLE], [1, 0.98], [1.7, 1.15], [2.15, 1.85], [3, 2.6], [4, 3.2], [5, 5.3], [5.5, ANGLE + 2 * Math.PI]],
  [E.pythagore]: [[3.02, ANGLE], [3.92, ANGLE + 2 * Math.PI]],
  [E.envol]: [[0.3, ANGLE], [1, 1.05], [1.35, 1.24], [1.65, 1.42], [2.25, Math.PI / 2], [3.72, Math.PI / 2], [3.98, ANGLE]],
  [E.sec]: [[3.05, ANGLE], [3.4, 0.65], [3.72, 1], [3.95, ANGLE]],
  [E.csc]: [[3.05, ANGLE], [3.4, 0.62], [3.72, 1], [3.95, ANGLE]],
  [E.co]: [[0.35, ANGLE], [0.8, ANGLE_CO]],
};
const CAMERA: Record<number, Cadrage[]> = {
  [E.cercle]: [[0, OX, OY, 1.5], [0.9, 196, 224, 1.25], [1.9, 230, 210, 1]],
  [E.enroulement]: [[0.05, 230, 210, 1], [0.5, 262, 190, 1.25], [1.05, 262, 190, 1.25], [1.9, 230, 206, 1.05], [2.6, 246, 190, 1.25]],
  [E.cos]: [[0.6, 238, 196, 1.32]],
  [E.sin]: [[0.5, 228, 190, 1.28], [2.95, 228, 190, 1.28], [3.25, 230, 210, 1]],
  [E.pythagore]: [[0.6, 240, 190, 1.4], [2, 240, 190, 1.4], [2.35, 230, 210, 1]],
  [E.tan]: [[0.6, 240, 192, 1.12]],
  [E.envol]: [[0.35, 240, 192, 1.12], [1, 245, 116, 0.84], [1.45, 250, 30, 0.62], [2, 250, 30, 0.62], [2.4, 230, 210, 1]],
  [E.cot]: [[0.7, 250, 170, 1.15]],
  [E.sec]: [[0.6, 238, 186, 1.12]],
  [E.csc]: [[0.6, 246, 180, 1.12]],
  [E.co]: [[0.8, 238, 176, 1.2], [5.2, 238, 176, 1.2], [5.9, 230, 210, 1]],
};
/** Étape « Un tour complet » : demi-disques éclairés, avec leur signe. */
const MOITIES = [
  { nom: 'cos', signe: '+', direction: 0, ecrit: [0.52, -0.56], de: 1, a: 2 },
  { nom: 'cos', signe: '−', direction: Math.PI, ecrit: [-0.52, -0.56], de: 2, a: 3 },
  { nom: 'sin', signe: '+', direction: Math.PI / 2, ecrit: [-0.62, 0.4], de: 3, a: 4 },
  { nom: 'sin', signe: '−', direction: -Math.PI / 2, ecrit: [-0.62, -0.4], de: 4, a: 5 },
] as const;
/** Barre « cos² x + sin² x = 1 » : bord gauche, base et largeur, dans le dessin. Sa hauteur est le rayon. */
const BARRE = { x: 392, y: 400, l: 18 };

export const creerScene: CreerScene = (racine) => {
  const svg = racine.querySelector<SVGSVGElement>('[data-anim-svg]')!;
  const plateau = new Plateau(svg, {
    libre: E.libre, opacites: OPACITES, fenetres: FENETRES, surgir: SURGIR, pulsations: PULSATIONS, camera: CAMERA,
  });
  const groupe = (classe = '') => creer('g', classe ? { class: classe } : {}, svg);
  const trait = (classe: string, parent: Element = svg) => creer('line', { class: classe }, parent);
  const texte = (contenu: string, classe: string, parent: Element = svg) => {
    const t = creer('text', { class: classe }, parent);
    t.innerHTML = contenu;
    return t;
  };
  const relier = (el: Element, x1: number, y1: number, x2: number, y2: number) =>
    placer(el, { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2) });
  const x = '<tspan class="a-var">x</tspan>';

  // ——— Éléments, du fond vers l'avant ———
  const defs = creer('defs', {}, svg);
  const fleche = (id: string, classe: string) => {
    const m = creer('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs);
    creer('path', { d: 'M 0,0 L 8,4 L 0,8 Z', class: classe }, m);
  };
  fleche('anim-fleche-axe', 'a-axe-pointe');
  fleche('anim-fleche-sens', 'a-sens-pointe');

  const moities = MOITIES.map((m) => {
    const g = groupe('a-moitie');
    creer('path', { class: `a-aire a-aire--${m.nom}`, d: `${cheminArc(m.direction - Math.PI / 2, m.direction + Math.PI / 2, 1)} Z` }, g);
    placer(texte(m.signe, `a-signe a-texte-${m.nom}`, g), { x: X(m.ecrit[0]), y: Y(m.ecrit[1]) + 14, 'text-anchor': 'middle' });
    return g;
  });
  const secteur = creer('path', { class: 'a-secteur' }, svg);
  const triangle = creer('path', { class: 'a-aire a-aire--cos' }, svg);
  const grand = creer('path', { class: 'a-aire a-aire--tan' }, svg);
  const haut = creer('path', { class: 'a-aire a-aire--cot' }, svg);

  const axeX = trait('a-axe');
  const axeY = trait('a-axe');
  for (const axe of [axeX, axeY]) placer(axe, { 'marker-end': 'url(#anim-fleche-axe)' });
  const cercle = creer('path', { class: 'a-cercle' }, svg);

  const signes = groupe();
  const quadrants = [
    [1, 1], [-1, 1], [-1, -1], [1, -1],
  ].map(([sx, sy]) => {
    const g = creer('g', { class: 'a-signes' }, signes);
    const px = sx > 0 ? X(1.22) : X(-1.08);
    const py = sy > 0 ? Y(1.08) : Y(-1.02);
    const ligne = (nom: Fonction, signe: number, dy: number) =>
      placer(texte(`${nom} ${x} ${signe > 0 ? '&gt;' : '&lt;'} 0`, `a-texte-${nom}`, g), { x: px, y: py + dy, 'text-anchor': 'middle' });
    ligne('cos', sx, 0);
    ligne('sin', sy, 19);
    return g;
  });

  const sens = creer('path', { class: 'a-sens', 'marker-end': 'url(#anim-fleche-sens)' }, svg);
  const tangenteI = trait('a-tangente');
  const tangenteJ = trait('a-tangente');
  const miroir = trait('a-miroir');
  const demiDroite = trait('a-fil');
  const droite = groupe('a-droite');
  const droiteLigne = creer('path', {}, droite);
  const graduations = [-1, 0, 1, 2].map((valeur) => ({
    valeur,
    trait: creer('line', {}, droite),
    texte: valeur > 0 ? texte(String(valeur), 'a-graduation', droite) : null,
  }));
  const angleDroit = creer('path', { class: 'a-angle-droit' }, svg);
  const rayon = trait('a-rayon');
  const arc = creer('path', { class: 'a-arc' }, svg);
  const versX = trait('a-pointille');
  const versY = trait('a-pointille');

  // Barre « cos² x + sin² x = 1 » : deux parts qui changent, une hauteur qui ne change pas.
  const barre = groupe('a-barre');
  const parts = (['cos', 'sin'] as const).map((nom) => ({
    nom,
    bloc: creer('rect', { class: `a-part a-part--${nom}`, x: BARRE.x, width: BARRE.l }, barre),
    texte: texte(`${nom}² ${x}`, `a-etiquette a-texte-${nom}`, barre),
  }));
  const accolade = creer('path', { class: 'a-accolade', d: `M ${BARRE.x + 24},${BARRE.y} h 7 V ${BARRE.y - R} h -7` }, barre);
  const totalUn = texte('1', '', barre);
  placer(totalUn, { x: BARRE.x + 37, y: BARRE.y - R / 2 + 5 });

  // Figure de l'angle complémentaire (étape « Pourquoi co ? »).
  const refletRayon = trait('a-rayon');
  const reflets = (['sin', 'tan', 'sec'] as const).map((nom, i) => ({
    nom,
    co: (['cos', 'cot', 'csc'] as const)[i],
    ligne: trait(`a-longueur a-longueur--${nom}`),
  }));
  const refletM = creer('circle', { class: 'a-point', r: 4 }, svg);
  const petitsAngles = [0, 1].map(() => ({
    arc: creer('path', { class: 'a-petit-angle' }, svg),
    nom: texte('x', 'a-var'),
  }));

  const lignes = Object.fromEntries(
    // Sécante et cosécante d'abord : les autres longueurs passent devant.
    (['sec', 'csc', 'tan', 'cot', 'cos', 'sin'] as Fonction[]).map((nom) => [nom, trait(`a-longueur a-longueur--${nom}`)]),
  ) as Record<Fonction, SVGLineElement>;

  // Ondes (un point vient d'arriver) et pointes de stylo (une ligne est en train de se tracer).
  plateau.creerEffets();

  const points = {
    I: creer('circle', { class: 'a-point', r: 3.5, cx: X(1), cy: Y(0) }, svg),
    J: creer('circle', { class: 'a-point', r: 3.5, cx: X(0), cy: Y(1) }, svg),
    T: creer('circle', { class: 'a-point', r: 4 }, svg),
    K: creer('circle', { class: 'a-point', r: 4 }, svg),
  };
  const halo = creer('circle', { class: 'a-halo' }, svg);
  const pointM = creer('circle', { class: 'a-point a-point--m', r: 5.5 }, svg);

  const nomsPoints = {
    O: texte('O', 'a-nom'), I: texte('I', 'a-nom'), J: texte('J', 'a-nom'),
    M: texte('M', 'a-nom a-nom--m'), reflet: texte('M′', 'a-nom a-nom--m'), T: texte('T', 'a-nom'), K: texte('K', 'a-nom'),
  };
  const nomX = texte('x', 'a-var a-texte-x');
  const nomUn = texte('1', '');
  const coordonnees = texte(
    `(<tspan class="a-texte-cos">cos ${x}</tspan> ; <tspan class="a-texte-sin">sin ${x}</tspan>)`,
    'a-etiquette a-coordonnees',
  );
  const etiquettes = Object.fromEntries(
    FONCTIONS.map((nom) => [nom, texte(`${nom} ${x}`, `a-etiquette a-texte-${nom}`)]),
  ) as Record<Fonction, SVGTextElement>;
  const etiquettesCo = reflets.map(({ co, nom }) => texte(co, `a-etiquette a-texte-${nom}`));

  // ——— Valeurs, curseur et déplacement de M ———
  const valeurs = Object.fromEntries(
    FONCTIONS.map((nom) => {
      const bouton = racine.querySelector<HTMLButtonElement>(`[data-valeur="${nom}"]`)!;
      return [nom, { bouton, nombre: bouton.querySelector<HTMLElement>('[data-nombre]')! }];
    }),
  ) as Record<Fonction, { bouton: HTMLButtonElement; nombre: HTMLElement }>;
  const angleRadians = racine.querySelector<HTMLElement>('[data-angle-radians]')!;
  const angleDegres = racine.querySelector<HTMLElement>('[data-angle-degres]')!;
  const reglage = racine.querySelector<HTMLElement>('[data-reglage]')!;
  const curseur = racine.querySelector<HTMLInputElement>('[data-curseur]')!;
  const choisies = new Set<Fonction>(FONCTIONS);
  let angleLibre = ANGLE;
  let libre = false;

  const reposer = () => dessiner(E.libre, 1);
  curseur.addEventListener('input', () => {
    angleLibre = (Number(curseur.value) * Math.PI) / 180;
    reposer();
  });
  for (const nom of FONCTIONS) {
    valeurs[nom].bouton.addEventListener('click', () => {
      if (!libre) return;
      if (!choisies.delete(nom)) choisies.add(nom);
      reposer();
    });
  }
  const suivrePointeur = (e: PointerEvent) => {
    const [dx, dy] = positionPointeur(svg, e);
    const [px, py] = [dx - OX, OY - dy];
    if (Math.hypot(px, py) < 8) return;
    const degres = Math.round((Math.atan2(py, px) * 180) / Math.PI);
    angleLibre = (degres * Math.PI) / 180;
    curseur.value = String(degres);
    reposer();
  };
  svg.addEventListener('pointerdown', (e) => {
    if (!libre) return;
    svg.setPointerCapture(e.pointerId);
    suivrePointeur(e);
  });
  svg.addEventListener('pointermove', (e) => {
    if (libre && svg.hasPointerCapture(e.pointerId)) suivrePointeur(e);
  });

  // ——— Dessin ———
  function dessiner(etape: number, u: number) {
    libre = etape === E.libre && Number(racine.dataset.etape) === E.libre;
    svg.classList.toggle('a-libre', libre);

    plateau.commencer(etape, u);
    const { vue, loupe } = plateau;
    const dansX = (v: number, marge: number) => plateau.dansX(v, marge);
    const dansY = (v: number, haut: number, bas = haut) => plateau.dansY(v, haut, bas);
    const surgir = (nom: string) => plateau.surgir(nom);
    const battement = (nom: Fonction) => plateau.battement(nom);
    const onde = (dans: number, a: number, px: number, py: number, couleur?: string) => plateau.onde(dans, a, X(px), Y(py), couleur);
    const pointe = (g: number, px: number, py: number, couleur?: string) => plateau.pointe(g, X(px), Y(py), couleur);
    /** Opacité d'un élément à cet instant ; 0 pour une longueur que l'élève a cachée. */
    const op = (nom: string) => {
      const cachee = etape === E.libre && FONCTIONS.includes(nom as Fonction) && !choisies.has(nom as Fonction);
      return cachee ? 0 : plateau.op(nom);
    };
    const trace = (nom: Fonction) => {
      const [debut, a, b] = TRACES[nom];
      return etape < debut ? 0 : etape === debut ? entre(u, a, b) : 1;
    };

    // Angle de M.
    const angle = (instant: number) => (etape === E.libre ? angleLibre : TRAJETS[etape] ? chemin(instant, TRAJETS[etape]) : ANGLE);
    const t = angle(u);
    let c = Math.cos(t);
    let s = Math.sin(t);
    if (Math.abs(c) < 1e-9) c = 0;
    if (Math.abs(s) < 1e-9) s = 0;
    const v = Object.fromEntries(FONCTIONS.map((nom) => [nom, CALCULS[nom](c, s)])) as Record<Fonction, number>;
    const existe = (nom: Fonction) => Math.abs(v[nom]) < INFINI;
    const vitesse = Math.abs(angle(u + 0.02) - angle(u - 0.02)) / 0.04;

    // Axes : ils partent de O. Quand l'image s'élargit, ils vont jusqu'à son bord.
    const axes = etape === E.cercle ? entre(u, 0.05, 0.55) : 1;
    const bord = { g: Math.min(14, vue.x + 14), d: Math.max(450, vue.x + vue.l - 10), h: Math.min(10, vue.y + 10), b: Math.max(408, vue.y + vue.h - 12) };
    placer(axeX, { x1: melanger(OX, bord.g, axes), y1: OY, x2: melanger(OX, bord.d, axes), y2: OY });
    placer(axeY, { x1: OX, y1: melanger(OY, bord.b, axes), x2: OX, y2: melanger(OY, bord.h, axes) });
    for (const axe of [axeX, axeY]) opacite(axe, axes > 0.02 ? 1 : 0);

    // Cercle : tracé par le bout d'un rayon qui tourne, dans le sens direct.
    const tourCercle = etape === E.cercle ? entre(u, 1.08, 1.72) : 1;
    placer(cercle, { d: cheminArc(0, 2 * Math.PI * tourCercle, 1) });
    opacite(cercle, tourCercle > 0 ? 1 : 0);
    const compas = etape === E.cercle ? entre(u, 1, 1.06) * (1 - entre(u, 1.8, 1.95)) : 0;
    const [cx, sy] = etape === E.cercle ? [Math.cos(2 * Math.PI * tourCercle), Math.sin(2 * Math.PI * tourCercle)] : [c, s];
    if (etape === E.cercle) pointe(tourCercle, cx, sy);

    placer(nomsPoints.O, { x: X(0) - 9, y: Y(0) + 19, 'text-anchor': 'end' });
    placer(nomsPoints.I, { x: X(1) + 7, y: Y(0) + 19, 'text-anchor': 'start' });
    placer(nomsPoints.J, { x: X(0) - 9, y: Y(1) - 8, 'text-anchor': 'end' });
    /** Un nom s'efface quand M passe tout près. */
    const degage = (px: number, py: number) => (op('M') === 0 ? 1 : borner((Math.hypot(c - px, s - py) - 0.28) / 0.12));
    opacite(nomsPoints.J, degage(0, 1));
    opacite(nomsPoints.I, degage(1, 0));
    // O laisse la place à « cos x » quand M est en haut à gauche, près de l'axe vertical.
    const gene = c < 0 && s > 0 ? op('cos') * borner((-c - PLACE.cos) / 0.1) * borner((0.72 + c) / 0.1) : 0;
    opacite(nomsPoints.O, 1 - gene);
    for (const nom of ['O', 'I', 'J'] as const) {
      const taille = surgir(nom);
      grossir(nomsPoints[nom], taille);
      if (nom !== 'O') grossir(points[nom], taille);
    }
    const depart = etape === E.cercle ? entre(u, 2.38, 2.8) : 1;
    placer(sens, { d: cheminArc(0.25, 0.25 + 1.05 * Math.max(0.05, depart), 1.14) });
    opacite(sens, op('sens'));
    onde(E.cercle, 2.08, 1, 0);

    // Droite graduée : elle arrive contre le cercle, puis s'enroule (courbure k de 0 à 1).
    // Le morceau [0 ; x] devient l'arc.
    const k = etape < E.enroulement ? 0 : etape === E.enroulement ? entre(u, 1.06, 1.85) : 1;
    const visible = etape === E.enroulement ? entre(u, 0.02, 0.15) * (1 - entre(u, 2.48, 2.64)) : 0;
    opacite(droite, visible);
    if (visible > 0) {
      droite.setAttribute('transform', `translate(${(150 * (1 - (calme ? 1 : rebond((u - 0.05) / 0.4)))).toFixed(2)} 0)`);
      placer(droiteLigne, { d: courbe(-1.25, 1.72 + 0.9 * k, k) });
      for (const g of graduations) {
        const [gx, gy] = enrouler(g.valeur, k);
        const [nx, ny] = [Math.cos(k * g.valeur), Math.sin(k * g.valeur)];
        relier(g.trait, gx - 0.035 * nx, gy - 0.035 * ny, gx + 0.035 * nx, gy + 0.035 * ny);
        if (g.texte) placer(g.texte, { x: X(gx + 0.13 * nx), y: Y(gy + 0.13 * ny) + 5, 'text-anchor': 'middle' });
      }
    }
    onde(E.enroulement, 0.3, 1, 0);
    const graduee = etape === E.enroulement ? entre(u, 0.6, 0.9) : 1;
    const finArc = t * graduee;
    // Après un tour complet, l'arc parcouru se rembobine : il reste l'angle de départ.
    const debutArc = 2 * Math.PI * (etape === E.tour ? entre(u, 5.55, 5.9) : etape === E.pythagore ? entre(u, 3.5, 3.96) : 0);
    placer(arc, { d: finArc === 0 ? '' : etape === E.enroulement ? courbe(0, finArc, k) : cheminArc(debutArc, finArc, 1) });
    opacite(arc, op('arc'));
    if (etape === E.enroulement) {
      const [bx, by] = enrouler(finArc, k);
      pointe(entre(u, 0.6, 0.65) * (1 - entre(u, 2.25, 2.35)) * 0.99, bx, by);
      // Une lumière parcourt l'arc de I à M, puis le secteur s'éclaire : c'est l'angle.
      const parcours = entre(u, 3.05, 3.42);
      pointe(parcours, Math.cos(t * parcours), Math.sin(t * parcours));
    }
    placer(secteur, { d: `${cheminArc(0, t, 1)} L ${X(0)},${Y(0)} Z` });
    opacite(secteur, op('secteur'));
    // Nom de l'arc, vers le milieu : dehors, puis dedans quand la droite tangente en I arrive.
    const dedans = etape < E.tan ? 0 : etape === E.tan ? entre(u, 0, 0.25) : 1;
    const ecartX = melanger(0.13, -0.13, dedans);
    const milieu = etape === E.enroulement ? finArc * melanger(0.5, 0.4, entre(u, 2.4, 2.9)) : debutArc + (t - debutArc) * 0.4;
    const [ax, ay] = enrouler(milieu, k);
    placer(nomX, { x: X(ax + ecartX * Math.cos(k * milieu)), y: Y(ay + ecartX * Math.sin(k * milieu)) + 5, 'text-anchor': 'middle' });
    // Il s'efface quand l'arc est court, et quand il passe devant les noms I et J pendant un tour.
    const [xX, xY] = [(1 + ecartX) * Math.cos(milieu), (1 + ecartX) * Math.sin(milieu)];
    const loinDe = (qx: number, qy: number) => borner((Math.hypot(xX - qx, xY - qy) - 0.16) / 0.08);
    const court = etape === E.sec || etape === E.csc ? 0.72 : 0.4;
    opacite(
      nomX,
      op('arc') *
        (etape === E.enroulement ? entre(u, 0.8, 0.9)
        : etape === E.co ? 0
        : borner((Math.abs(t - debutArc) - court) / 0.05) * borner((1.3 - loupe) / 0.2) * (libre || dedans ? 1 : loinDe(-0.12, 1.1) * loinDe(1.1, -0.1))),
    );
    grossir(nomX, calme || etape !== E.enroulement ? 1 : rebond((u - 0.8) / 0.2) + 0.5 * bosse(u, 3.28, 3.5));

    // M et son nom : dans le prolongement du rayon, puis de côté quand la droite (OM) est tracée
    // (du côté de l'axe horizontal si M est plutôt en haut ou en bas, de l'autre côté sinon).
    const versAxe = libre ? (Math.abs(s) > Math.abs(c) ? 1 : -1) : etape === E.co ? borner((Math.abs(s) - Math.abs(c)) / 0.15, -1, 1) : 1;
    const cotes = -0.75 * versAxe * (s * c >= 0 ? 1 : -1);
    const biais = etape < E.tan ? 0 : etape === E.tan ? cotes * entre(u, 0, 0.25) : cotes;
    placer(pointM, { cx: X(c), cy: Y(s) });
    // Le halo s'allume quand M bouge.
    placer(halo, { cx: X(c), cy: Y(s), r: libre ? 16 : 9 + 7 * borner(vitesse / 3) });
    opacite(pointM, op('M'));
    grossir(pointM, surgir('M'));
    opacite(halo, libre ? 1 : op('M') * borner(vitesse / 0.8));
    placer(nomsPoints.M, { x: X(c + 0.15 * Math.cos(t + biais)), y: Y(s + 0.15 * Math.sin(t + biais)) + 6, 'text-anchor': 'middle' });
    opacite(nomsPoints.M, op('M') * (etape === E.enroulement && u < 2.62 ? 0 : 1));
    grossir(nomsPoints.M, surgir('nomM') * loupe);
    onde(E.enroulement, 2.32, c, s);
    onde(E.tour, 5.48, c, s);
    onde(E.pythagore, 3.9, c, s);
    onde(E.co, 5.45, c, s);
    onde(E.co, 5.65, c, s);
    placer(coordonnees, { x: X(c + 0.15 * c) + 12, y: Y(s + 0.15 * s) + 5 });
    opacite(coordonnees, op('coordonnees'));

    // Projections, puis cosinus et sinus. À partir de l'étape « triangle », le sinus est contre M.
    const glisse = etape < E.pythagore ? 0 : etape === E.pythagore ? (calme ? entre(u, 0.08, 0.5) : rebond((u - 0.08) / 0.42)) : 1;
    const px = c * glisse;
    // Le point qui descend prend de la vitesse, comme s'il tombait.
    const chute = borner((u - 0.15) / 0.55) ** 1.8;
    const descente = etape === E.cos ? chute : 1;
    const vers = etape === E.sin ? chute : 1;
    relier(versX, c, s, c, s * (1 - descente));
    relier(versY, c, s, c * (1 - vers), s);
    opacite(versX, op('versX'));
    opacite(versY, op('versY'));
    if (etape === E.cos) pointe(chute, c, s * (1 - chute), 'cos');
    if (etape === E.sin) pointe(chute, c * (1 - chute), s, 'sin');
    onde(E.cos, 0.7, c, 0, 'cos');
    onde(E.sin, 0.7, 0, s, 'sin');
    relier(rayon, 0, 0, cx, sy);
    opacite(rayon, Math.max(op('rayon'), compas));

    // Les six longueurs, tracées à partir de leur origine.
    const [nx, ny] = [-s, c];
    const decalage = 0.025; // la sécante et la cosécante sont sur la même droite : côte à côte
    const extremites: Record<Fonction, [number, number, number, number]> = {
      cos: [0, 0, c, 0],
      sin: [px, 0, px, s],
      tan: [1, 0, 1, v.tan],
      cot: [0, 1, v.cot, 1],
      sec: [-nx * decalage, -ny * decalage, 1 - nx * decalage, v.tan - ny * decalage],
      csc: [nx * decalage, ny * decalage, v.cot + nx * decalage, 1 + ny * decalage],
    };
    // Une étiquette qui va changer de côté s'efface un instant.
    const passage = (ecart: number) => (libre ? 1 : borner(Math.abs(ecart) / 0.1));
    const change: Partial<Record<Fonction, number>> = {
      cos: etape === E.tour || etape === E.pythagore ? passage(s) : 1,
      sin: passage(c) * (glisse === 0 ? 1 : passage(Math.abs(c) - 0.42)),
    };
    for (const nom of FONCTIONS) {
      const [x1, y1, x2, y2] = extremites[nom];
      const g = trace(nom);
      const bat = battement(nom);
      opacite(lignes[nom], existe(nom) ? op(nom) : 0);
      lignes[nom].style.strokeWidth = bat ? (5 + 3.5 * bat).toFixed(2) : '';
      if (existe(nom)) {
        const [bx, by] = [melanger(x1, x2, g), melanger(y1, y2, g)];
        relier(lignes[nom], x1, y1, bx, by);
        pointe(g, bx, by, nom);
      }
      // Une étiquette s'efface quand sa longueur devient trop courte pour elle.
      const seuil = etape === E.tour && nom === 'sin' ? 0.3 : PLACE[nom];
      const reste = (Math.abs(v[nom]) - seuil) / 0.1;
      const place = libre ? Number(reste > 0.5) : borner(reste);
      const [debut, , , nomme] = TRACES[nom];
      const dit = etape === debut ? entre(u, nomme, nomme + 0.06) : 1;
      opacite(etiquettes[nom], existe(nom) ? op(nom) * dit * place * (change[nom] ?? 1) : 0);
      grossir(etiquettes[nom], (etape === debut && !calme ? rebond((u - nomme) / 0.18) : 1) * (1 + 0.2 * bat) * loupe);
      valeurs[nom].bouton.style.setProperty('--battement', bat.toFixed(2));
    }
    const etiqueter = (nom: Fonction, ex: number, ey: number, ancre: string, dy = 5) => {
      placer(etiquettes[nom], { x: dansX(ex, 6), y: dansY(ey + dy, 18, 8), 'text-anchor': ancre });
      // Elle grossit du côté opposé à sa longueur, sans la recouvrir.
      etiquettes[nom].style.transformOrigin = { start: 'left', end: 'right' }[ancre] ?? 'center';
    };
    etiqueter('cos', X(c / 2), Y(0) + (s >= 0 ? 15 : -17), 'middle');
    // Sinus : de l'autre côté de l'axe par rapport à M ; puis dans le triangle, s'il est assez large.
    const dansTriangle = glisse === 0 || Math.abs(c) > 0.42 || (etape === E.pythagore && u < 0.5);
    const cote = (c < 0) === dansTriangle ? 1 : -1;
    etiqueter('sin', X(px) + 8 * cote, Y(s * melanger(0.5, 0.3, glisse)), cote > 0 ? 'start' : 'end');
    // Longueurs qui sortent de la figure : l'étiquette reste au bord.
    etiqueter('tan', X(1) + 9, dansY(Y(v.tan / 2), 30, 20), 'start');
    etiqueter('cot', dansX(X(v.cot / 2), 40), Y(1) - 14, 'middle');
    const surDroite = (r: number, ecart: number): [number, number] => [X(r * c + ecart * nx), Y(r * s + ecart * ny)];
    const [secX, secY] = etape === E.co ? [X(1.06), Y(v.tan + 0.1)] : surDroite(0.4 * Math.sign(c || 1), 0.2);
    etiqueter('sec', secX, secY, etape === E.co ? 'start' : 'middle');
    const [cscX, cscY] = surDroite(0.8 * Math.sign(s || 1), 0.2);
    etiqueter('csc', cscX, cscY, 'middle');

    // Droites tangentes, tracées à partir du point où elles touchent le cercle.
    const depuisI = 1000 * (etape === E.tan ? entre(u, 0.17, 0.75) ** 2 : 1);
    const depuisJ = 1000 * (etape === E.cot ? entre(u, 0.22, 0.75) ** 2 : 1);
    placer(tangenteI, { x1: X(1), y1: Y(0) + depuisI, x2: X(1), y2: Y(0) - depuisI });
    placer(tangenteJ, { x1: X(0) - depuisJ, y1: Y(1), x2: X(0) + depuisJ, y2: Y(1) });
    const appui = calme ? 0 : etape === E.tan ? bosse(u, 1.2, 1.5) : etape === E.envol ? bosse(u, 2.45, 2.75) : 0;
    tangenteI.style.strokeWidth = appui ? (1.25 + 3 * appui).toFixed(2) : '';
    demiDroite.style.strokeWidth = appui && etape === E.envol ? (1.25 + 3 * appui).toFixed(2) : '';
    onde(E.tan, 0.18, 1, 0, 'tan');
    onde(E.tan, 1.2, 1, 0, 'tan');
    onde(E.cot, 0.25, 0, 1, 'cot');
    onde(E.cot, 0.72, 0, 1, 'cot');

    // Droite (OM) prolongée jusqu'à T et K, ou jusqu'au bord de la figure.
    const prolonge = etape === E.tan ? entre(u, 2.12, 2.6) : 1;
    const loin = etape === E.tan ? melanger(1, v.sec + 0.12, prolonge) : etape === E.libre ? 4 : Math.max(Math.min(9, v.sec), v.csc) + 0.12;
    relier(demiDroite, etape === E.libre ? -4 * c : 0, etape === E.libre ? -4 * s : 0, loin * c, loin * s);
    opacite(demiDroite, op('demiDroite'));
    opacite(tangenteI, etape === E.libre ? Math.max(op('tan'), op('sec')) : op('tangenteI'));
    opacite(tangenteJ, etape === E.libre ? Math.max(op('cot'), op('csc')) : op('tangenteJ'));
    if (etape === E.tan) pointe(prolonge, loin * c, loin * s, 'tan');
    // Une lumière suit (OM) jusqu'au point dont on parle.
    const suivre = (dans: number, a: number, b: number, r: number, couleur: Fonction) => {
      if (etape !== dans) return;
      const q = entre(u, a, b);
      pointe(q, r * q * c, r * q * s, couleur);
    };
    suivre(E.cot, 1.08, 1.5, v.csc, 'cot');
    suivre(E.sec, 0.06, 0.54, v.sec, 'sec');
    suivre(E.csc, 0.2, 0.68, v.csc, 'csc');
    onde(E.sec, 0.3, c, s, 'sec');
    if (existe('tan')) {
      placer(points.T, { cx: X(1), cy: Y(v.tan) });
      placer(nomsPoints.T, { x: X(1) + 9, y: Y(v.tan) + (v.tan > 0.5 ? 17 : -7) });
      onde(E.tan, 2.62, 1, v.tan, 'tan');
      onde(E.sec, 0.54, 1, v.tan, 'sec');
    }
    if (existe('cot')) {
      placer(points.K, { cx: X(v.cot), cy: Y(1) });
      placer(nomsPoints.K, { x: X(v.cot) + (v.cot < 0 ? 6 : -6), y: Y(1) - 9, 'text-anchor': v.cot < 0 ? 'start' : 'end' });
      onde(E.cot, 1.52, v.cot, 1, 'cot');
      onde(E.csc, 0.68, v.cot, 1, 'csc');
    }
    const opT = existe('tan') ? (etape === E.libre ? Math.max(op('tan'), op('sec')) : op('T')) : 0;
    const opK = existe('cot') ? (etape === E.libre ? Math.max(op('cot'), op('csc')) : op('K')) : 0;
    for (const el of [points.T, nomsPoints.T]) {
      opacite(el, opT);
      grossir(el, surgir('T') * loupe);
    }
    for (const el of [points.K, nomsPoints.K]) {
      opacite(el, opK);
      grossir(el, surgir('K'));
    }

    // Triangles. Étape « La tangente » : le petit grandit jusqu'au grand (théorème de Thalès).
    placer(triangle, { d: polygone([0, 0], [c, 0], [c, s]) });
    opacite(triangle, op('triangle'));
    const taille = etape === E.tan ? melanger(c, 1, entre(u, 4.16, 4.42)) : 1;
    if (existe('tan')) placer(grand, { d: polygone([0, 0], [taille, 0], [taille, taille * v.tan]) });
    opacite(grand, existe('tan') ? op('grand') : 0);
    if (existe('cot')) placer(haut, { d: polygone([0, 0], [0, 1], [v.cot, 1]) });
    opacite(haut, existe('cot') ? op('haut') : 0);
    const [ex, ey] = [0.09 * Math.sign(c), 0.09 * Math.sign(s)];
    placer(angleDroit, { d: `M ${X(c - ex)},${Y(0)} L ${X(c - ex)},${Y(ey)} L ${X(c)},${Y(ey)}` });
    opacite(angleDroit, op('angleDroit') * borner((Math.abs(c) - 0.12) / 0.1) * borner((Math.abs(s) - 0.12) / 0.1));
    const [ux, uy] = etape === E.cercle ? [cx, sy] : [c, s];
    const dehors = 0.11 * (ux * uy < 0 && etape === E.pythagore ? -1 : 1); // du côté opposé au triangle
    placer(nomUn, { x: X(ux / 2 - dehors * uy), y: Y(uy / 2 + dehors * ux) + 5, 'text-anchor': 'middle' });
    opacite(nomUn, etape === E.pythagore ? entre(u, 1.55, 1.65) * passage(c) * passage(s) : etape === E.tan ? 1 - entre(u, 0, 0.2) : compas);
    grossir(nomUn, etape === E.pythagore && !calme ? rebond((u - 1.55) / 0.2) + 0.5 * bosse(u, 1.72, 1.95) : 1);
    if (etape === E.pythagore) {
      const q = entre(u, 1.1, 1.5);
      pointe(q, q * c, q * s);
    }

    // Barre : cos² x en bas, sin² x au-dessus. La hauteur totale vaut toujours 1.
    opacite(barre, op('barre'));
    const montees = [entre(u, 2.38, 2.55), entre(u, 2.6, 2.77)].map((q) => (etape === E.pythagore ? q : 1));
    let base: number = BARRE.y;
    parts.forEach((part, i) => {
      const carre = R * v[part.nom] ** 2;
      const h = carre * montees[i];
      base -= h;
      placer(part.bloc, { y: base, height: h });
      placer(part.texte, { x: BARRE.x - 7, y: base + h / 2 + 5, 'text-anchor': 'end' });
      opacite(part.texte, montees[i] * borner((carre - 10) / 8));
    });
    const somme = etape === E.pythagore ? entre(u, 2.8, 2.9) : 1;
    opacite(accolade, somme);
    opacite(totalUn, somme);
    grossir(totalUn, calme || etape !== E.pythagore ? 1 : rebond((u - 2.8) / 0.2) + 0.5 * bosse(u, 3.5, 3.85));

    // Signes : le quart de cercle où se trouve M est mis en avant, et la moitié dont parle la voix s'éclaire.
    opacite(signes, op('signes'));
    const quart = Math.floor((((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 2));
    quadrants.forEach((g, i) => (g.style.opacity = i === quart ? '1' : '0.3'));
    moities.forEach((g, i) => {
      const { de, a } = MOITIES[i];
      opacite(g, etape === E.tour ? entre(u, de, de + 0.18) * (1 - entre(u, a - 0.05, a + 0.13)) : 0);
    });

    // Symétrie par rapport à la droite d'équation y = x : (a ; b) devient (b ; a).
    const actif = etape === E.co;
    const pliure = melanger(-0.35, 1.62, actif ? entre(u, 1.05, 1.32) : 1);
    relier(miroir, -0.35, -0.35, pliure, pliure);
    opacite(miroir, op('miroir'));
    const debutsReflets = [2.15, 3.15, 4.15];
    const symetrique = ([a, b]: [number, number], q: number): [number, number] => [melanger(a, b, q), melanger(b, a, q)];
    reflets.forEach((r, i) => {
      const q = actif ? entre(u, debutsReflets[i], debutsReflets[i] + 0.5) : 0;
      opacite(r.ligne, q > 0 ? 1 : 0);
      opacite(etiquettesCo[i], entre(q, 0.8, 0.9));
      if (q === 0) return;
      const bat = battement(r.nom) * Number(u > 5);
      r.ligne.style.strokeWidth = bat ? (5 + 3.5 * bat).toFixed(2) : '';
      grossir(etiquettesCo[i], calme ? 1 : rebond((u - debutsReflets[i] - 0.36) / 0.2) * (1 + 0.2 * bat));
      const [x1, y1, x2, y2] = r.nom === 'sec' ? [0, 0, 1, v.tan] : extremites[r.nom];
      relier(r.ligne, ...symetrique([x1, y1], q), ...symetrique([x2, y2], q));
    });
    // cos sous son segment, cot au-dessus du sien, csc au bout.
    placer(etiquettesCo[0], { x: X(s / 2), y: Y(c) + 19, 'text-anchor': 'middle' });
    if (existe('tan')) {
      placer(etiquettesCo[1], { x: X(v.tan / 2), y: Y(1) - 9, 'text-anchor': 'middle' });
      placer(etiquettesCo[2], { x: X(v.tan) + 8, y: Y(1) - 9, 'text-anchor': 'start' });
    }
    const q0 = actif ? entre(u, 1.36, 1.6) : 0;
    const [rx, ry] = symetrique([c, s], q0);
    relier(refletRayon, 0, 0, rx, ry);
    placer(refletM, { cx: X(rx), cy: Y(ry) });
    placer(nomsPoints.reflet, { x: X(s) + 8, y: Y(c) + 4 });
    for (const el of [refletRayon, refletM]) opacite(el, q0 > 0 ? 1 : 0);
    opacite(nomsPoints.reflet, entre(q0, 0.8, 1));
    onde(E.co, 1.58, s, c);
    // L'angle x, puis le même entre l'axe vertical et [OM′).
    petitsAngles.forEach((petit, i) => {
      placer(petit.arc, { d: i === 0 ? cheminArc(0, t, 0.27) : cheminArc(Math.PI / 2 - t, Math.PI / 2, 0.27) });
      const m = i === 0 ? t / 2 : Math.PI / 2 - t / 2;
      placer(petit.nom, { x: X(0.37 * Math.cos(m)), y: Y(0.37 * Math.sin(m)) + 5, 'text-anchor': 'middle' });
      const visibles = !actif ? 0 : i === 0 ? entre(u, 0.8, 0.95) : entre(u, 1.72, 1.85);
      opacite(petit.arc, visibles);
      opacite(petit.nom, visibles);
    });

    plateau.finir();
    if (etape === E.libre) rangerNoms(t, c, s, v);

    // Valeurs affichées à côté de la figure.
    angleRadians.closest('p')!.style.visibility = etape < E.enroulement ? 'hidden' : '';
    angleRadians.textContent = nombre(t);
    angleDegres.textContent = `${nombre((t * 180) / Math.PI, 0)}°`;
    for (const nom of FONCTIONS) {
      const { bouton, nombre: zone } = valeurs[nom];
      const connue = etape === E.libre || etape > TRACES[nom][0] || (etape === TRACES[nom][0] && u >= TRACES[nom][3]);
      bouton.classList.toggle('anim-valeur--connue', connue);
      bouton.disabled = !libre;
      bouton.setAttribute('aria-pressed', String(libre ? choisies.has(nom) : connue));
      zone.textContent = !connue ? '…' : existe(nom) ? nombre(v[nom]) : 'indéfinie';
    }
    reglage.hidden = !libre;
  }

  /**
   * Manipulation libre : M peut être n'importe où. Chaque nom essaie plusieurs places et garde celle
   * qui recouvre le moins les autres noms et les longueurs. La première est celle de l'animation.
   */
  function rangerNoms(t: number, c: number, s: number, v: Record<Fonction, number>) {
    const cadre = (x: number, y: number, ancre: Ancre): Place => [borner(x, 6, 454), borner(y, 18, 412), ancre];
    const surDroite = (r: number, ecart: number) => cadre(X(r * c - ecart * s), Y(r * s + ecart * c) + 5, 'middle');
    const sens = (nom: Fonction) => Math.sign(v[nom]) || 1;
    const places: [SVGTextElement, Place[]][] = [
      [nomsPoints.M, [0, 0.75, -0.75, 1.5, -1.5].map((a) => [X(c + 0.16 * Math.cos(t + a)), Y(s + 0.16 * Math.sin(t + a)) + 6, 'middle'])],
      [nomsPoints.T, [[X(1) + 9, Y(v.tan) + 17, 'start'], [X(1) + 9, Y(v.tan) - 7, 'start'], [X(1) - 7, Y(v.tan) - 7, 'end']]],
      [nomsPoints.K, [[X(v.cot) - 6, Y(1) - 9, 'end'], [X(v.cot) + 6, Y(1) - 9, 'start'], [X(v.cot) + 8, Y(1) + 20, 'start']]],
      [nomsPoints.I, [[X(1) + 7, Y(0) + 19, 'start'], [X(1) + 7, Y(0) - 7, 'start'], [X(1) - 7, Y(0) + 19, 'end']]],
      [nomsPoints.J, [[X(0) - 9, Y(1) - 8, 'end'], [X(0) + 9, Y(1) - 8, 'start'], [X(0) - 9, Y(1) + 19, 'end']]],
      [nomsPoints.O, [[X(0) - 9, Y(0) + 19, 'end'], [X(0) + 9, Y(0) + 19, 'start'], [X(0) - 9, Y(0) - 7, 'end'], [X(0) + 9, Y(0) - 7, 'start']]],
      [etiquettes.cos, [20, -12].flatMap((dy) => [0.5, 0.35, 0.65].map((r): Place => [X(r * c), Y(0) + dy, 'middle']))],
      [etiquettes.sin, [0.3, 0.5, 0.7].flatMap((r): Place[] => [[X(c) - 8, Y(r * s) + 5, 'end'], [X(c) + 8, Y(r * s) + 5, 'start']])],
      [etiquettes.tan, [0.5, 0.3, 0.75].map((r) => cadre(X(1) + 9, borner(Y(r * v.tan), 30, 400) + 5, 'start'))],
      [etiquettes.cot, [-9, 20].flatMap((dy) => [0.5, 0.3, 0.75].map((r) => cadre(borner(X(r * v.cot), 40, 420), Y(1) + dy, 'middle')))],
      [etiquettes.sec, [0.4, 0.6, 0.8, 1.2].flatMap((r) => [surDroite(r * sens('sec'), 0.2), surDroite(r * sens('sec'), -0.2)])],
      [etiquettes.csc, [0.8, 0.6, 0.4, 1.2].flatMap((r) => [surDroite(r * sens('csc'), 0.2), surDroite(r * sens('csc'), -0.2)])],
      [nomX, [0.4, 0.5, 0.25, 0.65].flatMap((r) => [-0.13, 0.13].map((e): Place => [X((1 + e) * Math.cos(r * t)), Y((1 + e) * Math.sin(r * t)) + 5, 'middle']))],
    ];
    // Les longueurs et la droite (OM).
    const encre = [...Object.values(lignes), demiDroite].filter((l) => l.style.display !== 'none').flatMap((l) => {
      const [x1, y1, x2, y2] = ['x1', 'y1', 'x2', 'y2'].map((a) => Number(l.getAttribute(a)));
      return pointsDuTrait(x1, y1, x2, y2);
    });
    ranger(places, encre);
  }

  return { dessiner };
};

/** Point de la droite graduée d'abscisse s, quand on l'enroule avec la courbure k (0 : droite, 1 : cercle). */
function enrouler(s: number, k: number): [number, number] {
  if (k < 1e-3) return [1, s];
  return [1 - 1 / k + Math.cos(k * s) / k, Math.sin(k * s) / k];
}

function courbe(de: number, a: number, k: number) {
  const n = 48;
  const pts = Array.from({ length: n + 1 }, (_, i) => enrouler(de + ((a - de) * i) / n, k));
  return pts.map(([px, py], i) => `${i ? 'L' : 'M'} ${X(px).toFixed(2)},${Y(py).toFixed(2)}`).join(' ');
}

/** Arc de cercle de centre O, de l'angle « de » à l'angle « a », de rayon r. */
function cheminArc(de: number, a: number, r: number) {
  const n = Math.max(2, Math.ceil(Math.abs(a - de) * 24));
  return Array.from({ length: n + 1 }, (_, i) => {
    const angle = de + ((a - de) * i) / n;
    return `${i ? 'L' : 'M'} ${X(r * Math.cos(angle)).toFixed(2)},${Y(r * Math.sin(angle)).toFixed(2)}`;
  }).join(' ');
}

const polygone = (...pts: [number, number][]) => `M ${pts.map(([px, py]) => `${X(px).toFixed(2)},${Y(py).toFixed(2)}`).join(' L ')} Z`;
