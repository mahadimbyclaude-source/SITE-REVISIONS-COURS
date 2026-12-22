// Dessin de l'animation du produit scalaire. Tout est recalculé à chaque image à partir de l'étape et
// de son avancement u, compté en phrases de la voix (1.5 : au milieu de la deuxième).
// Les longueurs sont exactes, à l'échelle U.
import { colorer, creerFormule, creerVecteur, egal, nomVecteur, poserNom, positionPointeur, pointsDuTrait, ranger, simple, vect } from '../dessin';
import { borner, bosse, chemin, creer, entre, grossir, melanger, nombre, opacite, placer, rebond } from '../outils';
import { calme, Plateau, type Cadrage } from '../plateau';
import type { CreerScene } from '../types';

/** Point A dans le dessin (viewBox 460 × 420), et longueur d'une unité. */
const AX = 200;
const AY = 204;
const U = 55;
const X = (x: number) => AX + U * x;
const Y = (y: number) => AY - U * y;
const DEGRE = Math.PI / 180;

/** Étapes, dans l'ordre de etapes.ts. */
const E = { vecteurs: 0, ombre: 1, cosinus: 2, aigu: 3, droit: 4, obtus: 5, coordonnees: 6, alkashi: 7, normal: 8, libre: 9 };
type Point = [number, number];

// Opacité de chaque élément à la fin des étapes 0 à 9.
const OPACITES: Record<string, number[]> = {
  droite:    [0, 1, 1, 1, 1, 1, 0, 0, 0, 1],
  vecteurs:  [1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
  longueurs: [1, 1, 1, 1, 1, 1, 0, 0, 0, 1],
  ombre:     [0, 1, 1, 1, 1, 1, 0, 0, 0, 1],
  H:         [0, 1, 1, 1, 1, 1, 0, 0, 0, 1],
  rectangle: [0, 1, 1, 1, 1, 1, 0, 0, 0, 1],
  triangle:  [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  angle:     [0, 0, 1, 1, 1, 1, 0, 1, 0, 1],
  grille:    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  carres:    [0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  bandes:    [0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  normal:    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
};
const FENETRES: Record<string, Record<number, [number, number]>> = {
  droite: { [E.ombre]: [0.02, 0.3] },
  vecteurs: { [E.vecteurs]: [0.3, 0.32], [E.normal]: [0, 0.22] },
  ombre: { [E.ombre]: [1.15, 1.17], [E.coordonnees]: [0, 0.2] },
  H: { [E.ombre]: [1.5, 1.53], [E.coordonnees]: [0, 0.2] },
  rectangle: { [E.ombre]: [2.5, 2.52], [E.coordonnees]: [0, 0.2] },
  angle: { [E.cosinus]: [0.2, 0.22], [E.coordonnees]: [0, 0.2], [E.alkashi]: [0.4, 0.6], [E.normal]: [0, 0.2] },
  triangle: { [E.cosinus]: [1.05, 1.25] },
  grille: { [E.coordonnees]: [0.1, 0.5], [E.alkashi]: [0, 0.3] },
  carres: { [E.alkashi]: [0.4, 0.42], [E.normal]: [0, 0.22] },
  bandes: { [E.alkashi]: [1.5, 1.62], [E.normal]: [0, 0.05] },
  normal: { [E.normal]: [0.3, 0.32] },
};
const SURGIR: Record<string, [number, number][]> = {
  A: [[E.vecteurs, 0.12]],
  B: [[E.vecteurs, 0.6]],
  C: [[E.vecteurs, 0.9]],
  quatre: [[E.vecteurs, 1.42]],
  trois: [[E.vecteurs, 1.86]],
  H: [[E.ombre, 1.52]],
  nomH: [[E.ombre, 1.6]],
  aire: [[E.ombre, 2.86]],
  theta: [[E.cosinus, 0.55]],
  n: [[E.normal, 0.55]],
  M: [[E.normal, 1.1]],
};
const PULSATIONS: Record<number, [string, number][]> = {
  [E.vecteurs]: [['AB', 1.15], ['AC', 1.62]],
  [E.ombre]: [['AC', 1.05], ['AB', 2.2], ['ombre', 2.32]],
  [E.cosinus]: [['ombre', 1.42], ['AC', 1.62], ['angle', 1.82], ['AB', 2.4], ['AC', 2.55], ['angle', 2.78], ['aire', 3.8]],
  [E.aigu]: [['aire', 1.75]],
  [E.droit]: [['droit', 0.6], ['droit', 1.12], ['droit', 1.75]],
  [E.obtus]: [['ombre', 1.2], ['AB', 2.2], ['ombre', 2.35], ['aire', 2.8]],
  [E.alkashi]: [['droit', 2.55]],
  [E.normal]: [['n', 1.8], ['droit', 2.3], ['n', 3.1]],
};
/** Angle entre AB et AC, en degrés, en fonction de l'instant. Ailleurs : 60°. */
const ANGLES: Record<number, [number, number][]> = {
  [E.vecteurs]: [[2.42, 60], [2.62, 22], [2.82, 118], [2.98, 60]],
  [E.aigu]: [[0.15, 60], [0.55, 88], [1.02, 38], [1.5, 0], [2.02, 0], [2.4, 40], [2.92, 78]],
  [E.droit]: [[0.02, 78], [0.45, 90]],
  [E.obtus]: [[0.1, 90], [0.7, 118], [1.5, 155], [2.05, 120]],
  [E.alkashi]: [[2.05, 60], [2.5, 90]],
  [E.normal]: [[0, 90], [1, 90]],
};
const CAMERA: Record<number, Cadrage[]> = {
  [E.vecteurs]: [[0, AX + 76, AY - 40, 1.35], [1.9, 285, 158, 1.3], [2.3, 262, 160, 1.15]],
  [E.ombre]: [[0.5, 285, 184, 1.2]],
  [E.cosinus]: [[0.5, 278, 176, 1.3], [2.9, 278, 176, 1.3], [3.3, 285, 184, 1.2]],
  [E.aigu]: [[0.5, 230, 210, 1]],
  [E.coordonnees]: [[0.8, 296, 152, 1.3]],
  [E.alkashi]: [[0.7, 300, 204, 0.72], [2.05, 300, 204, 0.72], [2.55, 288, 150, 0.6]],
  [E.normal]: [[0.4, 214, 206, 1.15]],
};
/** Étape « Un vecteur normal » : vecteur n et trajet du point M, à partir de A. */
const N: Point = [1.5, 2];
const TRAJET_M: [number, number, number][] = [
  [1.1, 2.4, 1.5], [1.3, 2.5, 0], [1.55, 0.8, -2.2], [1.8, -2.1, -0.9], [2.2, -2.24, 1.68], [2.45, -2.24, 1.68], [2.92, 2.16, -1.62],
  [3.2, 2.16, -1.62], [3.6, 1.2, -0.9],
];
/** Étape « L'ombre » : abscisses des rayons de lumière. Celui de C est dessiné à part. */
const RAYONS = Array.from({ length: 13 }, (_, i) => 1.5 + 0.4 * (i - 6)).filter((x) => x !== 1.5);

export const creerScene: CreerScene = (racine) => {
  const svg = racine.querySelector<SVGSVGElement>('[data-anim-svg]')!;
  const plateau = new Plateau(svg, {
    libre: E.libre, opacites: OPACITES, fenetres: FENETRES, surgir: SURGIR, pulsations: PULSATIONS, camera: CAMERA,
  });
  const ecrireFormule = creerFormule(svg);
  const groupe = (parent: Element = svg) => creer('g', {}, parent);
  const trait = (classe: string, parent: Element = svg) => creer('line', { class: classe }, parent);
  const forme = (classe: string, parent: Element = svg) => creer('path', { class: classe }, parent);
  const point = (r = 4) => creer('circle', { class: 'a-point', r }, svg);
  const texte = (contenu: string, classe: string, parent: Element = svg) => {
    const t = creer('text', { class: classe, 'text-anchor': 'middle' }, parent);
    t.textContent = contenu;
    return t;
  };
  const relier = (el: Element, [x1, y1]: Point, [x2, y2]: Point) => placer(el, { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2) });

  // ——— Éléments, du fond vers l'avant ———
  const grille = groupe();
  for (let i = -1; i <= 5; i++) {
    relier(trait('a-quadrillage', grille), [i, -1], [i, 4]);
    if (i < 5) relier(trait('a-quadrillage', grille), [-1, i], [5, i]);
  }
  const axes = [creerVecteur(grille, 'neutre', 9), creerVecteur(grille, 'neutre', 9)];
  axes[0].tracer(X(-1), Y(0), X(4.75), Y(0), 1.5);
  axes[1].tracer(X(0), Y(-1), X(0), Y(3.85), 1.5);

  const carres = [
    { nom: 'AB²', couleur: 'cos' },
    { nom: 'BC²', couleur: 'sec' },
    { nom: 'AC²', couleur: 'tan' },
  ].map((c) => {
    const g = groupe();
    return { ...c, g, fond: forme(`a-carre a-carre--${c.couleur}`, g), texte: texte('', `a-etiquette a-texte-${c.couleur}`) };
  });
  // Les deux rectangles d'aire égale au produit scalaire, à enlever dans le théorème d'Al-Kashi.
  const bandes = [0, 1].map(() => ({ fond: forme('a-bande'), texte: texte('', 'a-etiquette a-texte-signe') }));

  const rectangle = forme('a-rectangle');
  const triangle = forme('a-aire a-aire--angle');
  const secteur = forme('a-secteur');
  const droite = trait('a-fil');
  const rayons = RAYONS.map(() => trait('a-lumiere'));
  const rayonC = trait('a-lumiere');
  const versH = trait('a-pointille');
  const cote = trait('a-cote');
  const ombre = trait('a-ombre');
  const petitAngle = forme('a-petit-angle');
  const droitA = forme('a-angle-droit');
  const droitH = forme('a-angle-droit');
  const troisieme = trait('a-longueur a-longueur--sec');
  const compas = trait('a-cote');

  const reperages = (['cos', 'tan'] as const).map((couleur, i) => ({
    couleur,
    ecart: i === 0 ? 5 : 11,
    versX: trait('a-pointille'), versY: trait('a-pointille'),
    x: trait(`a-longueur a-longueur--${couleur}`), y: trait(`a-longueur a-longueur--${couleur}`),
    nomX: texte('', `a-etiquette a-texte-${couleur}`), nomY: texte('', `a-etiquette a-texte-${couleur}`),
  }));

  const droiteD = trait('a-longueur a-longueur--csc');
  const n = creerVecteur(svg, 'sec');
  const AM = creerVecteur(svg, 'tan');
  const AB = creerVecteur(svg, 'cos');
  const AC = creerVecteur(svg, 'tan');
  plateau.creerEffets();

  const pointA = point();
  const pointH = point();
  const halo = creer('circle', { class: 'a-halo', r: 17 }, svg);
  const pointM = point(5);
  const noms = {
    A: texte('A', 'a-nom'), B: texte('B', 'a-nom'), C: texte('C', 'a-nom'), H: texte('H', 'a-nom'), M: texte('M', 'a-nom a-nom--m'),
  };
  const nomD = texte('d', 'a-nom a-texte-csc');
  const nomN = nomVecteur('n', 'sec', svg);
  const quatre = texte('4', 'a-etiquette a-texte-cos');
  const trois = texte('3', 'a-etiquette a-texte-tan');
  const nomAngle = texte('θ', 'a-etiquette a-texte-angle');
  const nomCote = texte('', 'a-etiquette a-texte-signe');
  const aire = texte('', 'a-etiquette a-grand a-texte-signe');

  // ——— Valeurs, curseurs et déplacement de C ———
  const zone = (nom: string) => racine.querySelector<HTMLElement>(`[data-ps="${nom}"]`)!;
  const valeurs = { angle: zone('angle'), ab: zone('ab'), ac: zone('ac'), cos: zone('cos'), ah: zone('ah'), produit: zone('produit'), signe: zone('signe') };
  const panneau = racine.querySelector<HTMLElement>('.anim-reglages')!;
  const reglages = [...racine.querySelectorAll<HTMLElement>('[data-reglage]')];
  const curseur = (nom: string) => racine.querySelector<HTMLInputElement>(`[data-curseur="${nom}"]`)!;
  const curseurs = { angle: curseur('angle'), longueur: curseur('longueur') };
  let angleLibre = 60;
  let longueurLibre = 3;
  let libre = false;
  const reposer = () => dessiner(E.libre, 1);
  curseurs.angle.addEventListener('input', () => {
    angleLibre = Number(curseurs.angle.value);
    reposer();
  });
  curseurs.longueur.addEventListener('input', () => {
    longueurLibre = Number(curseurs.longueur.value);
    reposer();
  });
  const suivrePointeur = (e: PointerEvent) => {
    const [px, py] = positionPointeur(svg, e);
    const [x, y] = [(px - AX) / U, (AY - py) / U];
    if (Math.hypot(x, y) < 0.15) return;
    angleLibre = Math.round(Math.atan2(y, x) / DEGRE);
    longueurLibre = borner(Math.round(10 * Math.hypot(x, y)) / 10, 0.5, 3);
    curseurs.angle.value = String(angleLibre);
    curseurs.longueur.value = String(longueurLibre);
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
    const { loupe } = plateau;
    const op = (nom: string) => plateau.op(nom);
    const battement = (nom: string) => plateau.battement(nom);
    const onde = (dans: number, a: number, [px, py]: Point, couleur?: string) => plateau.onde(dans, a, X(px), Y(py), couleur);
    const pointe = (g: number, [px, py]: Point, couleur?: string) => plateau.pointe(g, X(px), Y(py), couleur);
    /** Avancement d'une action de l'étape « dans » : 0 avant, 1 après. */
    const action = (dans: number, a: number, b: number) => (etape < dans ? 0 : etape > dans ? 1 : entre(u, a, b));

    // Les deux vecteurs, à partir de A.
    const degres = etape === E.libre ? angleLibre : ANGLES[etape] ? chemin(u, ANGLES[etape]) : 60;
    const l = etape === E.libre ? longueurLibre : 3;
    let b: Point = [4, 0];
    let c: Point = [l * Math.cos(degres * DEGRE), l * Math.sin(degres * DEGRE)];
    if (etape === E.coordonnees) {
      const q = entre(u, 0.35, 0.85);
      const obtus: Point = [3 * Math.cos(120 * DEGRE), 3 * Math.sin(120 * DEGRE)];
      [b, c] = [[4, q], [melanger(obtus[0], 1, q), melanger(obtus[1], 3, q)]];
    } else if (etape === E.alkashi && u < 0.45) {
      const q = 1 - entre(u, 0.02, 0.45);
      [b, c] = [[4, q], [melanger(c[0], 1, q), melanger(c[1], 3, q)]];
    }
    let produit = b[0] * c[0] + b[1] * c[1];
    if (Math.abs(produit) < 1e-6) produit = 0;
    const [ab, ac] = [Math.hypot(...b), Math.hypot(...c)];
    const cosinus = produit / (ab * ac);
    const ah = produit / ab; // compté négativement si H est de l'autre côté de A
    const signe = produit > 0 ? 'cot' : produit < 0 ? 'sin' : 'neutre';
    racine.style.setProperty('--signe', `var(--a-${signe})`);
    /** Le rectangle est du côté opposé à C : 1 en dessous de (AB), −1 au-dessus. */
    const cotes = degres < 0 ? -1 : 1;

    const traces = { AB: action(E.vecteurs, 0.32, 0.6), AC: action(E.vecteurs, 0.62, 0.9) };
    const visibles = op('vecteurs');
    AB.tracer(X(0), Y(0), X(b[0] * traces.AB), Y(b[1] * traces.AB), 4 + 3 * battement('AB'));
    AC.tracer(X(0), Y(0), X(c[0] * traces.AC), Y(c[1] * traces.AC), 4 + 3 * battement('AC'));
    opacite(AB.el, traces.AB > 0 ? visibles : 0);
    opacite(AC.el, traces.AC > 0 ? visibles : 0);
    pointe(traces.AB, [b[0] * traces.AB, b[1] * traces.AB], 'cos');
    pointe(traces.AC, [c[0] * traces.AC, c[1] * traces.AC], 'tan');
    placer(pointA, { cx: X(0), cy: Y(0) });
    grossir(pointA, plateau.surgir('A') * loupe);
    onde(E.vecteurs, 0.15, [0, 0]);
    onde(E.normal, 0.28, [0, 0], 'sec');
    placer(halo, { cx: X(c[0]), cy: Y(c[1]) });
    opacite(halo, libre ? 1 : 0);

    // Noms : B dans le prolongement, C au-delà de sa pointe, un peu de côté. Dans le triangle
    // d'Al-Kashi, les trois noms s'écartent du centre.
    const dansTriangle = etape === E.alkashi ? entre(u, 0.3, 0.7) : etape === E.normal ? 1 - entre(u, 0, 0.3) : 0;
    const centre: Point = [(b[0] + c[0]) / 3, (b[1] + c[1]) / 3];
    const ecarter = ([px, py]: Point): Point => {
      const [dx, dy] = [px - centre[0], py - centre[1]];
      const d = Math.hypot(dx, dy) || 1;
      return [(19 * dx) / d, (19 * dy) / d];
    };
    const nommer = (nom: keyof typeof noms, p: Point, ecart: Point, taille: number, visible = 1) => {
      const [ex, ey] = nom === 'M' || nom === 'H' ? [0, 0] : ecarter(p);
      const q = nom === 'M' || nom === 'H' ? 0 : dansTriangle;
      placer(noms[nom], { x: X(p[0]) + melanger(ecart[0], ex, q) * loupe, y: Y(p[1]) - melanger(ecart[1], ey, q) * loupe + 6, 'text-anchor': 'middle' });
      grossir(noms[nom], taille * loupe);
      opacite(noms[nom], visible);
    };
    const direction = Math.atan2(c[1], c[0]) + 85 * DEGRE * Math.cos(degres * DEGRE) * cotes;
    nommer('A', [0, 0], [-15, -15 * cotes], plateau.surgir('A'));
    nommer('B', b, [15, 0], plateau.surgir('B'), traces.AB >= 1 ? visibles : 0);
    nommer('C', c, [17 * Math.cos(direction), 17 * Math.sin(direction)], plateau.surgir('C'), traces.AC >= 1 ? visibles : 0);

    // Longueurs AB et AC, du côté extérieur.
    const unite = ([x, y]: Point): Point => [x / Math.hypot(x, y), y / Math.hypot(x, y)];
    const [ubx, uby] = unite(b);
    const [ucx, ucy] = unite(c);
    placer(quatre, { x: X(3.35 * ubx - 0.24 * uby * cotes), y: Y(3.35 * uby + 0.24 * ubx * cotes) + 5 });
    placer(trois, { x: X((ac / 2) * ucx - 0.28 * ucy * cotes), y: Y((ac / 2) * ucy + 0.28 * ucx * cotes) + 5 });
    trois.textContent = simple(ac);
    for (const [el, nom] of [[quatre, 'quatre'], [trois, 'trois']] as const) {
      const parait = etape === E.vecteurs && u < SURGIR[nom][0][1] ? 0 : 1;
      opacite(el, op('longueurs') * parait);
      grossir(el, plateau.surgir(nom) * (1 + 0.25 * battement(nom === 'quatre' ? 'AB' : 'AC')));
    }

    // La droite (AB), la lumière, l'ombre et le point H.
    relier(droite, [-3.5, 0], [4.7, 0]);
    opacite(droite, op('droite'));
    const eclaire = etape === E.ombre ? 1 - entre(u, 1.8, 2.1) : 0;
    const haut = 3.25;
    rayons.forEach((r, i) => {
      const x = RAYONS[i];
      const arrivee = x > 0 && x < c[0] ? (x * c[1]) / c[0] : 0;
      const q = entre(u, 0.2 + 0.018 * i, 0.55 + 0.025 * i);
      relier(r, [x, haut], [x, melanger(haut, arrivee, q)]);
      opacite(r, q > 0 ? 0.75 * eclaire : 0);
      if (etape === E.ombre && i % 3 === 0) pointe(q, [x, melanger(haut, arrivee, q)]);
    });
    const qC = entre(u, 0.35, 0.72);
    relier(rayonC, [c[0], haut], [c[0], melanger(haut, c[1], qC)]);
    opacite(rayonC, qC > 0 ? 0.75 * eclaire : 0);
    const descente = action(E.ombre, 1.02, 1.3);
    relier(versH, c, [c[0], c[1] * (1 - descente)]);
    opacite(versH, etape === E.ombre ? entre(u, 1.02, 1.05) : op('ombre'));
    if (etape === E.ombre) pointe(descente, [c[0], c[1] * (1 - descente)]);
    const portee = action(E.ombre, 1.17, 1.5);
    relier(ombre, [0, 0], [ah * portee, 0]);
    ombre.style.strokeWidth = (11 + 5 * battement('ombre')).toFixed(2);
    opacite(ombre, Math.abs(ah) < 0.02 ? 0 : 0.6 * op('ombre'));
    if (etape === E.ombre) pointe(portee, [ah * portee, 0], 'cot');
    placer(pointH, { cx: X(ah), cy: Y(0) });
    opacite(pointH, op('H'));
    grossir(pointH, plateau.surgir('H'));
    onde(E.ombre, 1.54, [ah, 0], 'cot');
    // Le nom H s'efface en passant devant celui de A.
    const pasH = X(ah) + 9 - (AX - 15);
    placer(noms.H, { x: X(ah) + 11, y: Y(0) + 17 * cotes + 6, 'text-anchor': 'middle' });
    opacite(noms.H, op('H') * (etape === E.ombre && u < 1.6 ? 0 : borner((Math.abs(pasH + 2) - 15) / 6)));
    grossir(noms.H, plateau.surgir('nomH') * loupe);

    // Angles droits en H (dans le triangle AHC) et en A (vecteurs orthogonaux).
    const carreau = (el: Element, [px, py]: Point, [ax, ay]: Point, [bx, by]: Point, t: number) =>
      placer(el, { d: `M ${n2(X(px + t * ax))},${n2(Y(py + t * ay))} L ${n2(X(px + t * (ax + bx)))},${n2(Y(py + t * (ay + by)))} L ${n2(X(px + t * bx))},${n2(Y(py + t * by))}` });
    carreau(droitH, [ah, 0], [-Math.sign(ah || 1), 0], [0, cotes], 0.18);
    opacite(droitH, op('H') * (etape === E.ombre ? entre(u, 1.62, 1.72) : 1) * borner((Math.abs(ah) - 0.3) / 0.15) * borner((Math.abs(c[1]) - 0.3) / 0.15));
    const quasiDroit = borner(1 - Math.abs(Math.abs(degres) - 90) / 1.5);
    const enM = etape === E.normal;
    const m: Point = [chemin(u, TRAJET_M.map(([a, x]) => [a, x])), chemin(u, TRAJET_M.map(([a, , y]) => [a, y]))];
    const ut = unite(m);
    if (enM) carreau(droitA, [0, 0], ut, unite(N), 0.26);
    else carreau(droitA, [0, 0], [ubx, uby], [ucx, ucy], 0.26 + 0.12 * battement('droit'));
    droitA.style.strokeWidth = (2 + 2.5 * battement('droit')).toFixed(2);
    const orthogonal = Math.abs(m[0] * N[0] + m[1] * N[1]) < 0.01 && Math.hypot(...m) > 0.4;
    opacite(droitA, enM ? (orthogonal && u >= 2.18 ? entre(u, 2.18, 2.28) : 0) : op('angle') * quasiDroit);

    // L'angle, avec son nom ou sa mesure.
    const [de, a] = [Math.atan2(b[1], b[0]), Math.atan2(c[1], c[0])];
    const ouvre = action(E.cosinus, 0.22, 0.6);
    const finAngle = melanger(de, a, ouvre);
    const gros = 1 + 0.35 * battement('angle');
    const r = 0.5 * loupe * (etape === E.alkashi ? 0.9 : 1);
    placer(petitAngle, { d: arc(de, finAngle, r) });
    placer(secteur, { d: `${arc(de, finAngle, r)} L ${X(0)},${Y(0)} Z` });
    petitAngle.style.strokeWidth = (3 * gros).toFixed(2);
    opacite(petitAngle, op('angle') * (1 - quasiDroit) * Number(Math.abs(degres) > 1));
    opacite(secteur, op('angle') * (1 - quasiDroit) * 0.8);
    if (etape === E.cosinus) pointe(ouvre, [0.5 * Math.cos(finAngle), 0.5 * Math.sin(finAngle)]);
    const mesure = etape > E.cosinus || u >= 3.3;
    nomAngle.textContent = mesure ? `${nombre(degres, 0)}°` : 'θ';
    const milieu = (de + a) / 2;
    const loin = (mesure ? 0.98 : 0.76) * (etape === E.alkashi ? 1.1 * loupe * 0.9 : 1);
    placer(nomAngle, { x: X(loin * Math.cos(milieu)), y: Y(loin * Math.sin(milieu)) + 5 });
    opacite(nomAngle, etape === E.cosinus && u < 0.55 ? 0 : op('angle') * borner((Math.abs(degres) - 24) / 6) * (etape === E.alkashi ? 1 - quasiDroit : 1));
    const annonce = etape === E.cosinus && !calme ? rebond((u - 3.3) / 0.2) : 1;
    grossir(nomAngle, plateau.surgir('theta') * (mesure ? annonce : 1) * gros * loupe);

    // Le triangle AHC.
    placer(triangle, { d: polygone([0, 0], [ah, 0], c) });
    opacite(triangle, op('triangle'));

    // AH pivote autour de A et devient le côté d'un rectangle : AB × AH.
    const pivot = etape === E.ombre ? entre(u, 2.36, 2.52) : 1;
    const h = Math.abs(ah);
    const quart = ah >= 0 ? -90 * pivot * DEGRE : Math.PI + 90 * pivot * DEGRE;
    relier(compas, [0, 0], [h * Math.cos(quart), h * Math.sin(quart)]);
    opacite(compas, etape === E.ombre && pivot > 0 && pivot < 1 ? 1 : 0);
    if (etape === E.ombre) pointe(pivot, [h * Math.cos(quart), h * Math.sin(quart)], 'cot');
    const rempli = 4 * action(E.ombre, 2.54, 2.78);
    const bas = -h * cotes;
    placer(rectangle, { d: polygone([0, 0], [rempli, 0], [rempli, bas], [0, bas]) });
    relier(cote, [0, 0], [0, bas]);
    cote.style.strokeWidth = (5 + 3 * battement('ombre')).toFixed(2);
    const existe = h > 0.01 ? op('rectangle') : 0;
    opacite(rectangle, existe);
    opacite(cote, existe);
    nomCote.textContent = simple(h);
    placer(nomCote, { x: AX - 9, y: Y(bas / 2) + 5, 'text-anchor': 'end' });
    opacite(nomCote, existe * borner((h - 1.2) / 0.2));
    aire.textContent = simple(produit);
    placer(aire, { x: X(2.35), y: Y(bas / 2) + 8 });
    opacite(aire, existe * (etape === E.ombre && u < 2.86 ? 0 : 1) * borner((h - 0.6) / 0.2));
    grossir(aire, plateau.surgir('aire') * (1 + 0.3 * battement('aire')));

    // Coordonnées : les abscisses sur l'axe horizontal, les ordonnées sur l'axe vertical.
    opacite(grille, op('grille'));
    reperages.forEach((g, i) => {
      const [px, py] = i === 0 ? b : c;
      const actif = etape === E.coordonnees ? 1 : etape === E.alkashi ? 1 - entre(u, 0, 0.15) : 0;
      const [vx, vy] = [entre(u, 1.05, 1.4), entre(u, 2.05, 2.4)].map((q) => (etape === E.coordonnees ? q : 1));
      const [x, y] = etape === E.coordonnees ? [px, py] : i === 0 ? [4, 1] : [1, 3];
      relier(g.versX, [x, y], [x, y * (1 - vx)]);
      relier(g.versY, [x, y], [x * (1 - vy), y]);
      placer(g.x, { x1: X(0), y1: Y(0) + g.ecart, x2: X(x * vx), y2: Y(0) + g.ecart });
      placer(g.y, { x1: X(0) - g.ecart, y1: Y(0), x2: X(0) - g.ecart, y2: Y(y * vy) });
      g.nomX.textContent = nombre(x, 0);
      g.nomY.textContent = nombre(y, 0);
      placer(g.nomX, { x: X(x), y: Y(0) + 31 });
      placer(g.nomY, { x: X(0) - 20, y: Y(y) + 5, 'text-anchor': 'end' });
      for (const el of [g.versX, g.x, g.nomX]) opacite(el, vx > 0 ? actif : 0);
      for (const el of [g.versY, g.y, g.nomY]) opacite(el, vy > 0 ? actif : 0);
      const [sX, sY] = [rebond((u - 1.38) / 0.2), rebond((u - 2.38) / 0.2)].map((q) => (etape === E.coordonnees && !calme ? q : 1));
      grossir(g.nomX, sX * (1 + 0.35 * (etape === E.coordonnees ? bosse(u, 1.6, 1.85) + bosse(u, 3.1, 3.3) : 0)));
      grossir(g.nomY, sY * (1 + 0.35 * (etape === E.coordonnees ? bosse(u, 2.6, 2.85) + bosse(u, 3.1, 3.3) : 0)));
      if (etape === E.coordonnees) {
        pointe(vx, [x, y * (1 - vx)], g.couleur);
        pointe(vy, [x * (1 - vy), y], g.couleur);
      }
    });

    // Al-Kashi : un carré sur chaque côté, et deux rectangles d'aire AB·AC à enlever.
    const relie = action(E.alkashi, 0.42, 0.6);
    relier(troisieme, b, [melanger(b[0], c[0], relie), melanger(b[1], c[1], relie)]);
    opacite(troisieme, relie > 0 ? op('carres') : 0);
    if (etape === E.alkashi) pointe(relie, [melanger(b[0], c[0], relie), melanger(b[1], c[1], relie)], 'sec');
    const cotesTriangle: [Point, Point][] = [[[0, 0], b], [b, c], [c, [0, 0]]];
    carres.forEach((k, i) => {
      const [p, q] = cotesTriangle[i];
      const t = action(E.alkashi, 0.62 + 0.1 * i, 0.82 + 0.1 * i);
      const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
      const dehors: Point = [dy * t, -dx * t];
      placer(k.fond, { d: polygone(p, q, [q[0] + dehors[0], q[1] + dehors[1]], [p[0] + dehors[0], p[1] + dehors[1]]) });
      opacite(k.g, t > 0 ? op('carres') : 0);
      const aireCarre = dx * dx + dy * dy;
      k.texte.textContent = `${k.nom} ${egal([aireCarre])} ${simple(aireCarre)}`;
      // L'étiquette du carré de AC est à l'extérieur : elle laisse la place au rectangle.
      const [le, pr] = [[0.66, 0.6], [0.5, 0.5], [0.5, 1.08]][i];
      placer(k.texte, { x: X(p[0] + le * dx + pr * dy), y: Y(p[1] + le * dy - pr * dx) + 6, 'text-anchor': i === 2 ? 'end' : 'middle' });
      if (i === 2) k.texte.style.transformOrigin = 'right';
      const dit = [1.3, 1.02, 1.42][i];
      opacite(k.texte, etape === E.alkashi && u >= dit ? 1 : etape === E.normal ? op('carres') : 0);
      grossir(k.texte, (calme || etape !== E.alkashi ? 1 : rebond((u - dit) / 0.2)) * loupe);
    });
    // Largeurs : AH sur [AB], et le projeté de B sur [AC].
    const ak = produit / ac;
    const largeurs: [Point, Point, number, number][] = [[unite(b), [uby, -ubx], ah, ab], [unite(c), [-ucy, ucx], ak, ac]];
    bandes.forEach((z, i) => {
      const [le, dehors, large, profond] = largeurs[i];
      const t = etape === E.alkashi ? entre(u, 1.52 + 0.08 * i, 1.72 + 0.08 * i) : 1;
      const coin = (x: number, y: number): Point => [le[0] * x + dehors[0] * y, le[1] * x + dehors[1] * y];
      placer(z.fond, { d: polygone([0, 0], coin(large, 0), coin(large, profond * t), coin(0, profond * t)) });
      opacite(z.fond, large > 0.02 ? op('bandes') : 0);
      z.texte.textContent = simple(produit);
      const [tx, ty] = coin(large / 2, profond * [0.3, 0.28][i]);
      placer(z.texte, { x: X(tx), y: Y(ty) + 6 });
      opacite(z.texte, op('bandes') * borner((large - 0.75) / 0.25) * (etape === E.alkashi ? entre(u, 1.72, 1.78) : 1));
      grossir(z.texte, loupe);
    });

    // Vecteur normal : les points M tels que AM·n = 0 forment une droite.
    const normal = op('normal');
    const pousse = etape === E.normal ? entre(u, 0.32, 0.6) : 0;
    n.tracer(X(0), Y(0), X(N[0] * pousse), Y(N[1] * pousse), 4 + 3 * battement('n'));
    opacite(n.el, normal);
    if (etape === E.normal) pointe(pousse, [N[0] * pousse, N[1] * pousse], 'sec');
    poserNom(nomN, X(N[0] / 2) + 16, Y(N[1] / 2) + 8, plateau.surgir('n') * (1 + 0.3 * battement('n')));
    opacite(nomN, etape === E.normal && u >= 0.55 ? normal : 0);
    const vu = enM ? entre(u, 1.1, 1.13) : 0;
    AM.tracer(X(0), Y(0), X(m[0]), Y(m[1]));
    opacite(AM.el, vu);
    placer(pointM, { cx: X(m[0]), cy: Y(m[1]) });
    opacite(pointM, vu);
    grossir(pointM, plateau.surgir('M'));
    // Le nom de M le prolonge ; quand M glisse sur la droite, il reste du même côté et A s'efface au passage.
    const dM = unite(m);
    const enBas = entre(u, 2.2, 2.4);
    nommer('M', m, [melanger(19 * dM[0], -12, enBas), melanger(19 * dM[1], -16, enBas)], plateau.surgir('M'), vu);
    if (enM) opacite(noms.A, u < 2.4 ? 1 : borner((Math.hypot(...m) - 0.35) / 0.25));
    onde(E.normal, 1.12, m, 'tan');
    onde(E.normal, 2.2, m, 'csc');
    // d : tracée par M quand il glisse, puis prolongée jusqu'aux bords. [0,8 ; −0,6] la dirige.
    const parcouru = 0.8 * m[0] - 0.6 * m[1];
    const [gauche, droit] = [melanger(-2.8, -6, entre(u, 2.95, 3.25)), melanger(u < 2.93 ? parcouru : 2.7, 6, entre(u, 2.95, 3.25))];
    relier(droiteD, [0.8 * gauche, -0.6 * gauche], [0.8 * droit, -0.6 * droit]);
    opacite(droiteD, enM && u > 2.45 ? 1 : 0);
    placer(nomD, { x: X(-2.05) - 6, y: Y(1.54) - 14 });
    opacite(nomD, enM ? entre(u, 3.2, 3.3) : 0);

    // Formule sous la figure.
    const PS = `${vect('AB', 'cos')} · ${vect('AC', 'tan')}`;
    const [vAB, vAC, vAH] = [colorer('AB', 'cos'), colorer('AC', 'tan'), colorer('AH', 'signe')];
    const [v4, v3] = [colorer('4', 'cos'), colorer(simple(ac), 'tan')];
    const theta = colorer('θ', 'angle');
    const resultat = colorer(simple(produit), 'signe');
    const [vaut, vautAH] = [egal([produit]), egal([h])];
    const avecSigne = `${PS} ${vaut} ${resultat} <small>${produit > 0 ? 'positif' : produit < 0 ? 'négatif' : 'nul'}</small>`;
    const am = m[0] * N[0] + m[1] * N[1];
    const formules: Record<number, [number, string][]> = {
      [E.vecteurs]: [[2.2, `${PS} ${vaut} ${resultat}`]],
      [E.ombre]: [[2.15, `${PS} = ${vAB} × ${vAH}`], [2.66, `${PS} ${vautAH} ${v4} × ${colorer(simple(h), 'signe')} ${vaut} ${resultat}`]],
      [E.cosinus]: [
        [0, `${PS} ${vautAH} ${v4} × ${colorer(simple(h), 'signe')} ${vaut} ${resultat}`],
        [1.3, `${vAH} = ${vAC} × cos ${theta}`],
        [2.2, `${PS} = ${vAB} × ${vAC} × cos ${theta}`],
        [3.4, `${PS} = ${v4} × ${v3} × cos ${colorer('60°', 'angle')} ${vaut} ${resultat}`],
      ],
      [E.aigu]: [[0, avecSigne]],
      [E.droit]: [[0, avecSigne]],
      [E.obtus]: [[0, avecSigne], [2.12, `${PS} = −${vAB} × ${vAH} ${vautAH} −${v4} × ${colorer(simple(h), 'signe')} ${vaut} ${resultat}`]],
      [E.coordonnees]: [
        [1.45, `${v4} × ${colorer('1', 'tan')} = 4`],
        [2.45, `${v4} × ${colorer('1', 'tan')} + ${colorer('1', 'cos')} × ${colorer('3', 'tan')} = 4 + 3`],
        [3.25, `${PS} = 4 + 3 = ${resultat}`],
      ],
      [E.alkashi]: [
        [1.05, `${colorer('BC²', 'sec')} = ${colorer('AB²', 'cos')} + ${colorer('AC²', 'tan')} − 2 ${PS}`],
        [1.72, `${colorer(simple(25 - 2 * produit), 'sec')} ${vaut} ${colorer('16', 'cos')} + ${colorer('9', 'tan')} − 2 × ${resultat}`],
        [2.6, `${colorer('BC²', 'sec')} = ${colorer('AB²', 'cos')} + ${colorer('AC²', 'tan')}`],
      ],
      [E.normal]: [[1.15, `${vect('AM', 'tan')} · ${vect('n', 'sec')} ${Math.abs(am) < 0.01 ? '=' : egal([am])} ${colorer(simple(Math.abs(am) < 0.01 ? 0 : am), am > 0.01 ? 'cot' : am < -0.01 ? 'sin' : 'csc')}`]],
      [E.libre]: [[0, avecSigne]],
    };
    ecrireFormule(u, formules[etape]);

    plateau.finir();
    if (etape === E.libre) rangerNoms(b, c, ah, cotes);

    // Valeurs affichées à côté de la figure.
    panneau.style.visibility = etape === E.normal || (etape === E.vecteurs && u < 1.9) ? 'hidden' : '';
    const connu = (depuis: number, instant: number) => etape > depuis || (etape === depuis && u >= instant);
    valeurs.angle.textContent = connu(E.cosinus, 3.3) ? `${nombre(etape === E.coordonnees ? Math.acos(cosinus) / DEGRE : degres, 0)}°` : '…';
    valeurs.ab.textContent = simple(ab, 2);
    valeurs.ac.textContent = simple(ac, 2);
    valeurs.cos.textContent = connu(E.cosinus, 3.3) ? nombre(cosinus) : '…';
    valeurs.ah.textContent = connu(E.ombre, 1.6) ? simple(h, 2) : '…';
    valeurs.produit.textContent = simple(produit, 2);
    valeurs.signe.textContent = produit > 0 ? 'positif' : produit < 0 ? 'négatif' : 'nul : vecteurs orthogonaux';
    for (const el of reglages) el.hidden = !libre;
  }

  /** Manipulation libre : C peut être n'importe où, chaque nom cherche une place dégagée. */
  function rangerNoms(b: Point, c: Point, ah: number, cotes: number) {
    const lire = (el: Element): [number, number, 'middle'] => [Number(el.getAttribute('x')), Number(el.getAttribute('y')), 'middle'];
    const autour = (x: number, y: number, d: number, angles: number[]) =>
      angles.map((a): [number, number, 'middle'] => [X(x) + d * Math.cos(a * DEGRE), Y(y) - d * Math.sin(a * DEGRE) + 6, 'middle']);
    const l = Math.hypot(...c);
    const [ux, uy] = [c[0] / l, c[1] / l];
    const surAC = [-0.28, 0.28].flatMap((e) => [0.5, 0.65, 0.35].map((r): [number, number, 'middle'] => [X(r * c[0] + e * uy * cotes), Y(r * c[1] - e * ux * cotes) + 5, 'middle']));
    ranger(
      [
        [noms.C, [lire(noms.C), ...autour(c[0], c[1], 18, [90, 45, 135, 0, 180, -90, -45, -135])]],
        [noms.A, autour(0, 0, 20, [-135, 135, -160, 160, 90, -90].map((a) => a * cotes))],
        [noms.H, autour(ah, 0, 20, [-60, -120, 60, 120, -90, 90].map((a) => a * cotes))],
        [quatre, [3.35, 3.6, 2.8].flatMap((x): [number, number, 'middle'][] => [[X(x), Y(0.24 * cotes) + 5, 'middle'], [X(x), Y(-0.3 * cotes) + 5, 'middle']])],
        [trois, surAC],
      ],
      [...pointsDuTrait(X(0), Y(0), X(c[0]), Y(c[1])), ...pointsDuTrait(X(Math.min(0, ah)), Y(0), X(b[0]), Y(b[1])), ...pointsDuTrait(X(c[0]), Y(c[1]), X(c[0]), Y(0))],
    );
  }

  return { dessiner };
};

const n2 = (v: number) => v.toFixed(2);

/** Arc de cercle de centre A, de rayon r, entre deux angles. */
function arc(de: number, a: number, r: number) {
  const n = Math.max(2, Math.ceil(Math.abs(a - de) * 16));
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = de + ((a - de) * i) / n;
    return `${i ? 'L' : 'M'} ${n2(X(r * Math.cos(t)))},${n2(Y(r * Math.sin(t)))}`;
  }).join(' ');
}

const polygone = (...pts: Point[]) => `M ${pts.map(([x, y]) => `${n2(X(x))},${n2(Y(y))}`).join(' L ')} Z`;
