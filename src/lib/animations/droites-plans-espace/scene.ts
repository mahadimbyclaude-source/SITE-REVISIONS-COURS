// Dessin de l'animation « Droites et plans de l'espace ». Tout est recalculé à chaque image à partir de
// l'étape, de son avancement u (compté en phrases de la voix) et de la rotation donnée par l'élève.
// Repère du cours : A(0 ; 0 ; 0), B(1 ; 0 ; 0), D(0 ; 1 ; 0), E(0 ; 0 ; 1).
import { colorer, creerFormule, creerVecteur, egal, nomVecteur, poserNom, positionPointeur, simple, vect } from '../dessin';
import { fois, moins, norme, plus, scalaire, surSegment, trace, unitaire, Vue, type Plan, type Point2, type Point3 } from '../espace';
import { borner, bosse, chemin, creer, entre, grossir, melanger, nombre, opacite, placer, rebond } from '../outils';
import { calme, Plateau, type Cadrage } from '../plateau';
import type { CreerScene } from '../types';

/** Étapes, dans l'ordre de etapes.ts. */
const E = { relief: 0, base: 1, droite: 2, plan: 3, gauches: 4, normal: 5, equation: 6, distance: 7, libre: 8 };

const S: Record<string, Point3> = {
  A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1],
};
/** Arêtes, avec les directions vers l'extérieur des deux faces qu'elles bordent. */
const ARETES: [string, Point3, Point3][] = [
  ['AB', [0, -1, 0], [0, 0, -1]], ['BC', [1, 0, 0], [0, 0, -1]], ['CD', [0, 1, 0], [0, 0, -1]], ['DA', [-1, 0, 0], [0, 0, -1]],
  ['EF', [0, -1, 0], [0, 0, 1]], ['FG', [1, 0, 0], [0, 0, 1]], ['GH', [0, 1, 0], [0, 0, 1]], ['HE', [-1, 0, 0], [0, 0, 1]],
  ['AE', [0, -1, 0], [-1, 0, 0]], ['BF', [0, -1, 0], [1, 0, 0]], ['CG', [0, 1, 0], [1, 0, 0]], ['DH', [0, 1, 0], [-1, 0, 0]],
];
/** Plan (BDE) : centre K du triangle, vecteur normal, et deux directions perpendiculaires du plan. */
const K: Point3 = [1 / 3, 1 / 3, 1 / 3];
const N: Point3 = [1, 1, 1];
const E1 = unitaire([-1, 1, 0]);
const E2 = unitaire([-1, -1, 2]);
const dansLePlan = (a: number, b: number): Point3 => plus(K, plus(fois(a, E1), fois(b, E2)));
const RECTANGLE: Plan = { contour: [dansLePlan(-0.88, -0.56), dansLePlan(0.88, -0.56), dansLePlan(0.88, 0.96), dansLePlan(-0.88, 0.96)], normal: N };

// Opacité de chaque élément à la fin des étapes 0 à 8.
const OPACITES: Record<string, number[]> = {
  cube:       [1, 1, 0.55, 0.6, 0.75, 0.65, 0.55, 0.55, 0.8],
  base:       [0, 1, 0, 0, 0, 0, 0, 0, 1],
  AG:         [0, 1, 0, 0, 0, 0, 0, 0, 0],
  directeur:  [0, 0, 1, 0, 0, 0, 0, 0, 0],
  directeurs: [0, 0, 0, 1, 0, 0, 0, 0, 0],
  plan:       [0, 0, 0, 1, 0, 1, 1, 1, 1],
  triangle:   [0, 0, 0, 0, 0, 1, 1, 1, 1],
  gauches:    [0, 0, 0, 0, 1, 0, 0, 0, 0],
  diagonale:  [0, 0, 0, 0, 0, 1, 1, 0.35, 1],
  K:          [0, 0, 0, 0, 0, 1, 0, 1, 1],
};
const FENETRES: Record<string, Record<number, [number, number]>> = {
  base: { [E.base]: [0.4, 0.42], [E.droite]: [0, 0.2] },
  AG: { [E.base]: [3.02, 3.04], [E.droite]: [0.1, 0.35] },
  directeur: { [E.droite]: [0.55, 0.57], [E.plan]: [0, 0.2] },
  directeurs: { [E.plan]: [0.55, 0.57], [E.gauches]: [0, 0.2] },
  plan: { [E.plan]: [1.15, 1.6], [E.gauches]: [0, 0.2], [E.normal]: [0.05, 0.4] },
  triangle: { [E.normal]: [0.05, 0.4] },
  gauches: { [E.gauches]: [0.35, 0.37], [E.normal]: [0, 0.2] },
  diagonale: { [E.normal]: [0.45, 0.47] },
  K: { [E.normal]: [0.85, 0.87], [E.equation]: [0, 0.2], [E.distance]: [1.58, 1.6] },
};
const SURGIR: Record<string, [number, number][]> = {
  K: [[E.normal, 0.86], [E.distance, 1.6]],
  u: [[E.droite, 0.8]],
  M: [[E.droite, 1.08], [E.plan, 1.04], [E.equation, 0.1]],
  uPlan: [[E.plan, 0.76]],
  vPlan: [[E.plan, 0.92]],
  n: [[E.normal, 3.3]],
};
const PULSATIONS: Record<number, [string, number][]> = {
  [E.base]: [['AB', 0.62], ['AD', 0.76], ['AE', 0.9]],
  [E.plan]: [['u', 1.15], ['v', 1.35], ['u', 2.3], ['v', 2.3]],
  [E.normal]: [['BD', 1.25], ['BE', 1.55], ['n', 3.4]],
  [E.equation]: [['n', 0.72], ['M', 2.1]],
  [E.distance]: [['G', 0.3], ['GK', 3.15]],
};
/** Rotation de la figure : instant, tour et hauteur de l'œil, en degrés. */
const ROTATIONS: Record<number, [number, number, number][]> = {
  [E.relief]: [[1.02, 0, 0], [1.55, -32, 18], [2.4, -32, 18], [2.65, 22, 20], [2.95, -32, 18]],
  [E.base]: [[0, -32, 18], [1.1, -32, 20], [1.55, -58, 32], [2.1, -32, 20], [4, -26, 22]],
  [E.droite]: [[0, -26, 22], [1, -20, 18], [3, -50, 20]],
  [E.plan]: [[0, -50, 20], [0.55, -78, 24], [2, -68, 28], [3, -84, 22]],
  [E.gauches]: [[0, -84, 22], [0.4, 0, 0], [1.08, 0, 0], [1.6, -38, 22], [3, -62, 26]],
  [E.normal]: [[0, -62, 26], [0.5, -78, 22], [0.95, -74, 24], [1.3, -42, 48], [2, -42, 48], [2.62, -45, 0], [3.05, -45, 0], [3.5, -76, 22]],
  [E.equation]: [[0, -76, 22], [1, -66, 26], [2, -74, 24], [3, -82, 18]],
  [E.distance]: [[0, -82, 18], [1.5, -60, 14], [3.4, -78, 22], [3.55, -78, 22], [3.97, -424, 22]],
};
const REPOS: [number, number] = [-64, 22];
const CAMERA: Record<number, Cadrage[]> = {
  [E.relief]: [[0, 230, 190, 1.3], [1.6, 230, 210, 1]],
  [E.droite]: [[0.6, 230, 204, 1.05]],
  [E.plan]: [[0.8, 224, 204, 0.86]],
  [E.gauches]: [[0.5, 236, 206, 0.92]],
  [E.normal]: [[0.5, 230, 206, 1.02]],
  [E.equation]: [[0.6, 250, 206, 0.86]],
  [E.distance]: [[0.7, 230, 206, 1.05], [3.4, 230, 206, 1.05], [3.95, 230, 210, 1]],
};
/** Sommets dont parle l'étape ; les autres noms sont pâles. */
const SOMMETS_UTILES = ['ABCDEFGH', 'ABCDEG', 'AG', 'BDE', 'ABCG', 'ABDEG', 'ABDEG', 'BDEG', 'ABCDEFGH'];

/** Étape « Une droite » : AM = t·u. */
const TRAJET_T: [number, number][] = [[1.1, 0], [1.62, 0.6], [2.05, 0.6], [2.35, 1.25], [2.7, -0.3], [2.96, 0.6]];
/** Étape « Un plan » : BM = x·u + y·v. */
const TRAJET_PLAN: [number, number, number][] = [
  [1.05, 0, 0], [1.25, 0.65, 0.12], [1.45, 0.2, 0.7], [1.65, 0.85, 0.6], [1.85, -0.12, 0.4], [2.08, 0.4, 0.3], [2.5, 0.4, 0.3],
  [2.66, 0.62, 0.3], [2.82, -0.1, 0.05], [2.98, 0.4, 0.3],
];
/** Étape « L'équation du plan » : M dans le plan, puis dehors (w fois le vecteur n). */
const TRAJET_M: [number, number, number, number][] = [
  [0.1, -0.3, 0.3, 0], [0.45, 0.35, -0.2, 0], [1, 0.3, 0.45, 0], [1.6, -0.1, 0.3, 0], [2.08, 0.15, 0.25, 0], [2.42, 0.15, 0.25, 0.3], [2.72, 0.15, 0.25, -0.2], [2.96, 0.15, 0.25, 0.2],
];
/** Étape « Le chemin le plus court » : N se promène dans le plan. */
const TRAJET_N: [number, number, number][] = [
  [0.2, -0.65, 0.3], [0.5, 0.55, 0.6], [0.8, 0.6, -0.35], [1.15, 0, -0.35], [2, 0, -0.35], [2.05, 0.62, -0.3], [2.4, 0.55, 0.55], [2.75, -0.6, 0.5], [2.98, -0.6, 0.1],
];
const trajet = (u: number, points: number[][], i: number) => chemin(u, points.map((p) => [p[0], p[i]]));

export const creerScene: CreerScene = (racine) => {
  const svg = racine.querySelector<SVGSVGElement>('[data-anim-svg]')!;
  svg.classList.add('a-tournant');
  const plateau = new Plateau(svg, {
    libre: E.libre, opacites: OPACITES, fenetres: FENETRES, surgir: SURGIR, pulsations: PULSATIONS, camera: CAMERA,
  });
  const vue = new Vue([0.5, 0.5, 0.5], [230, 194], 164);
  const ecrireFormule = creerFormule(svg);
  const P = (p: Point3) => vue.projeter(p);
  const forme = (classe: string, parent: Element = svg) => creer('path', { class: classe }, parent);
  const texte = (contenu: string, classe: string) => {
    const t = creer('text', { class: classe, 'text-anchor': 'middle' }, svg);
    t.textContent = contenu;
    return t;
  };
  const point = (r = 4, classe = 'a-point') => creer('circle', { class: classe, r }, svg);

  // ——— Éléments, du fond vers l'avant ———
  const sol = forme('a-aire a-aire--angle');
  const aretes = ARETES.map(([nom, f1, f2]) => ({ nom, faces: [f1, f2], el: forme('a-arete') }));
  const plan = forme('a-plan');
  const triangle = forme('a-plan-bord');
  const triangleGKN = forme('a-aire a-aire--tan');

  /** Segment de l'espace : trait plein, et pointillés dans la partie cachée par le plan. */
  const creerSegment = (couleur: string, epaisseur = 4) => {
    const el = creer('g', { class: 'a-segment' }, svg);
    el.style.setProperty('--couleur', `var(--a-${couleur})`);
    el.style.strokeWidth = String(epaisseur);
    const plein = forme('', el);
    const cache = forme('a-cache', el);
    return {
      el,
      tracer(a: Point3, b: Point3, devant: Plan | null) {
        const c = devant && vue.cachee(a, b, devant);
        const morceau = (t0: number, t1: number) => (t1 - t0 > 1e-3 ? trace([P(surSegment(a, b, t0)), P(surSegment(a, b, t1))]) : '');
        placer(plein, { d: c ? `${morceau(0, c[0])} ${morceau(c[1], 1)}`.trim() : morceau(0, 1) });
        placer(cache, { d: c ? morceau(...c) : '' });
      },
    };
  };
  const creerSegments = (couleurs: Record<string, [string, number]>) =>
    Object.fromEntries(Object.entries(couleurs).map(([nom, [c, e]]) => [nom, creerSegment(c, e)]));
  const segments = creerSegments({
    droite: ['sec', 3], CG: ['sin', 4], fondAB: ['fond', 13], AB: ['cos', 4], diagonale: ['sec', 4], GN: ['tan', 3.5], KN: ['neutre', 2.5], GK: ['sin', 5],
    versX: ['neutre', 1.5], versY: ['neutre', 1.5], projete: ['sin', 3.5], BD: ['cos', 4.5], BE: ['cot', 4.5], tourne: ['tan', 4],
  });
  for (const nom of ['versX', 'versY']) segments[nom].el.classList.add('a-segment--fin');
  const droits = [0, 1, 2].map(() => forme('a-angle-droit'));
  const vecteurs = {
    AB: creerVecteur(svg, 'cos'), AD: creerVecteur(svg, 'tan'), AE: creerVecteur(svg, 'cot'),
    BC: creerVecteur(svg, 'tan'), CG: creerVecteur(svg, 'cot'), AG: creerVecteur(svg, 'sec'),
    u: creerVecteur(svg, 'sec'), uPlan: creerVecteur(svg, 'cos'), vPlan: creerVecteur(svg, 'cot'),
    AM: creerVecteur(svg, 'tan'), n: creerVecteur(svg, 'sec'), nB: creerVecteur(svg, 'sec'),
  };
  plateau.creerEffets();
  const anneaux = [0, 1].map(() => creer('circle', { class: 'a-anneau', r: 13 }, svg));
  const doigt = creer('g', { class: 'a-doigt' }, svg);
  creer('circle', { r: 15 }, doigt);
  creer('path', { d: 'M -24,-7 L -32,0 L -24,7 M 24,-7 L 32,0 L 24,7' }, doigt);
  const pointK = point();
  const pointH = point(); // projeté de M : M′, car H est un sommet du cube
  const pointN = point();
  const pointA = point();
  const halo = point(12, 'a-halo');
  const pointM = point(5.5);

  const sommets = Object.fromEntries(Object.keys(S).map((nom) => [nom, texte(nom, 'a-nom')])) as Record<string, SVGTextElement>;
  const noms = { K: texte('K', 'a-nom'), N: texte('N', 'a-nom'), H: texte('M′', 'a-nom'), M: texte('M', 'a-nom a-nom--m') };
  const nomAB = texte('(AB)', 'a-etiquette a-texte-cos');
  const nomCG = texte('(CG)', 'a-etiquette a-texte-sin');
  const nomU = nomVecteur('u', 'sec', svg);
  const nomUPlan = nomVecteur('u', 'cos', svg);
  const nomVPlan = nomVecteur('v', 'cot', svg);
  const nomN = nomVecteur('n', 'sec', svg);

  // ——— Rotation par l'élève, curseurs et boutons ———
  const panneau = racine.querySelector<HTMLElement>('.anim-reglages')!;
  const curseurs = [...racine.querySelectorAll<HTMLInputElement>('[data-curseur]')];
  const boutons = [...racine.querySelectorAll<HTMLButtonElement>('[data-partie]')];
  const zone = (nom: string) => racine.querySelector<HTMLElement>(`[data-espace="${nom}"]`)!;
  const valeurs = { M: zone('M'), produit: zone('produit'), distance: zone('distance'), ou: zone('ou') };
  const visibles = new Set(['plan', 'droite', 'projete']);
  /** Rotation ajoutée par l'élève, et étape où il l'a faite : elle s'efface à l'étape suivante. */
  const ajout = { tour: 0, hauteur: 0, etape: -1 };
  let libre = false;
  let courant: [number, number] = [0, 0];
  const reposer = () => dessiner(...courant);
  for (const c of curseurs) c.addEventListener('input', () => {
    if (c.dataset.curseur === 'tour') Object.assign(ajout, { tour: Number(c.value) - REPOS[0], etape: E.libre });
    if (libre) reposer();
  });
  for (const b of boutons) b.addEventListener('click', () => {
    const nom = b.dataset.partie!;
    if (!visibles.delete(nom)) visibles.add(nom);
    reposer();
  });
  let prise: { x: number; y: number; tour: number; hauteur: number } | null = null;
  svg.addEventListener('pointerdown', (e) => {
    const [x, y] = positionPointeur(svg, e);
    if (ajout.etape !== courant[0]) Object.assign(ajout, { tour: 0, hauteur: 0, etape: courant[0] });
    prise = { x, y, tour: ajout.tour, hauteur: ajout.hauteur };
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', (e) => {
    if (!prise || !svg.hasPointerCapture(e.pointerId)) return;
    const [x, y] = positionPointeur(svg, e);
    ajout.tour = prise.tour + 0.6 * (x - prise.x);
    ajout.hauteur = prise.hauteur + 0.5 * (y - prise.y);
    ajout.etape = courant[0];
    reposer();
  });
  for (const fin of ['pointerup', 'pointercancel'] as const) svg.addEventListener(fin, () => (prise = null));

  // ——— Dessin ———
  function dessiner(etape: number, u: number) {
    courant = [etape, u];
    libre = etape === E.libre && Number(racine.dataset.etape) === E.libre;
    svg.classList.toggle('a-libre', libre);
    plateau.commencer(etape, u);
    const { loupe } = plateau;
    const dans = (e: number) => etape === e;
    const battement = (nom: string) => plateau.battement(nom);
    const onde = (e: number, a: number, p: Point3, couleur?: string) => plateau.onde(e, a, ...P(p), couleur);
    const pointe = (g: number, p: Point3, couleur?: string) => plateau.pointe(g, ...P(p), couleur);
    const PARTIES: Record<string, string> = { base: 'base', plan: 'plan', triangle: 'plan', diagonale: 'droite', K: 'droite' };
    const op = (nom: string) => (dans(E.libre) && PARTIES[nom] && !visibles.has(PARTIES[nom]) ? 0 : plateau.op(nom));
    /** Un élément qui n'existe que pendant l'étape « e », entre les instants a et b. */
    const pendant = (e: number, a: number, b = 99, duree = 0.08) => (dans(e) ? entre(u, a, a + duree) * (1 - entre(u, b, b + duree)) : 0);

    // Point de vue.
    const r = ROTATIONS[etape];
    const spin = calme && dans(E.distance) && u > 3.5;
    const [tour0, hauteur0] = r && !spin ? [trajet(u, r, 1), trajet(u, r, 2)] : REPOS;
    const garde = ajout.etape === etape ? 1 : ajout.etape === etape - 1 && !dans(E.libre) ? 1 - entre(u, 0, 0.35) : 0;
    if (garde === 0) ajout.etape = -1;
    const tour = tour0 + garde * ajout.tour;
    const hauteur = borner(hauteur0 + garde * ajout.hauteur, -30, 89);
    if (ajout.etape === etape) ajout.hauteur = hauteur - hauteur0;
    vue.orienter(tour, hauteur);
    if (libre) curseurs.find((c) => c.dataset.curseur === 'tour')!.value = String(((((tour + 180) % 360) + 360) % 360) - 180);

    // Le doigt qui montre comment tourner la figure.
    opacite(doigt, calme ? 0 : pendant(E.relief, 2.3, 2.92));
    doigt.setAttribute('transform', `translate(${(230 + 1.7 * (tour0 + 5)).toFixed(2)} 330)`);

    // Cube : une arête est cachée quand ses deux faces tournent le dos à l'œil.
    const premiere = dans(E.relief);
    aretes.forEach(({ nom, faces, el }, i) => {
      const cachee = faces.every((f) => scalaire(f, vue.oeil) < 1e-6);
      const q = premiere ? entre(u, 0.05 + 0.03 * (i % 4), 0.4 + 0.03 * (i % 4)) : 1;
      const [a, b] = [S[nom[0]], S[nom[1]]];
      placer(el, { d: trace([P(a), P(surSegment(a, b, q))]) });
      el.classList.toggle('a-cache', cachee);
      // Vues de face, les arêtes cachées sont exactement derrière les autres.
      const derriere = borner((Math.abs(((tour % 90) + 90) % 90) + Math.abs(hauteur)) / 3);
      opacite(el, q > 0 ? op('cube') * (cachee ? 0.75 * derriere : 1) : 0);
    });

    // Noms des sommets, écartés du centre. Quand deux sommets se superposent, celui de derrière s'efface.
    const [cx, cy] = P([0.5, 0.5, 0.5]);
    const place = Object.fromEntries(Object.entries(S).map(([nom, p]) => [nom, P(p)])) as Record<string, Point2>;
    const ecart = ([x, y]: Point2, d = 17): Point2 => {
      const l = Math.hypot(x - cx, y - cy);
      const pres = 1 - borner(l / 45);
      return [d * (((1 - pres) * (x - cx)) / (l || 1) - 0.75 * pres), d * (((1 - pres) * (y - cy)) / (l || 1) - 0.75 * pres)];
    };
    const utile = (nom: string) => {
      const etat = (e: number) => (e < 0 ? 1 : SOMMETS_UTILES[e].includes(nom) ? 1 : 0.38);
      return melanger(etat(etape - 1), etat(etape), entre(u, 0, 0.3));
    };
    const opacitesNoms: Record<string, number> = {};
    for (const [nom, el] of Object.entries(sommets)) {
      const [x, y] = place[nom];
      const [dx, dy] = ecart(place[nom]);
      placer(el, { x: x + dx * loupe, y: y + dy * loupe + 6 });
      const devant = Object.keys(S).filter((n) => n !== nom && vue.proximite(S[n]) > vue.proximite(S[nom]) + 0.01);
      const libreDe = devant.reduce((m, n) => Math.min(m, borner((Math.hypot(place[n][0] - x, place[n][1] - y) - 14) / 12)), 1);
      const rang = 'ABFECDHG'.indexOf(nom) % 4;
      opacitesNoms[nom] = (premiere ? entre(u, 0.3 + 0.06 * rang, 0.35 + 0.06 * rang) : 1) * libreDe * utile(nom);
      grossir(el, loupe * (premiere && !calme ? rebond((u - 0.3 - 0.06 * rang) / 0.2) : 1) * (1 + 0.5 * battement(nom)));
    }

    // Trois vecteurs pour se repérer.
    const base = op('base');
    const pousse = { AB: 0.48, AD: 0.62, AE: 0.76 };
    const vecteur = (v: ReturnType<typeof creerVecteur>, a: Point3, b: Point3, epaisseur: number, visible: number) => {
      v.tracer(...P(a), ...P(b), epaisseur);
      opacite(v.el, visible);
    };
    const depuisA = (nom: 'AB' | 'AD' | 'AE', couleur: string) => {
      const q = dans(E.base) ? entre(u, pousse[nom], pousse[nom] + 0.16) : 1;
      const bout = fois(q, S[nom[1]]);
      vecteur(vecteurs[nom], S.A, bout, 4 + 3 * battement(nom), q > 0 ? base : 0);
      if (dans(E.base)) pointe(q, bout, couleur);
    };
    depuisA('AB', 'cos');
    depuisA('AD', 'tan');
    depuisA('AE', 'cot');
    onde(E.base, 0.28, S.A);
    placer(sol, { d: trace([place.A, place.B, place.C, place.D], true) });
    opacite(sol, pendant(E.base, 1.15, 1.85, 0.2));
    // De A à G : AB, puis AD recopié en B, puis AE recopié en C.
    const glisse = [entre(u, 2.4, 2.54), entre(u, 2.62, 2.78)].map((q) => (dans(E.base) ? q : 1));
    const [oB, oC] = [fois(glisse[0], S.B), fois(glisse[1], S.C)];
    const copies = dans(E.base) ? 1 : dans(E.droite) ? 1 - entre(u, 0, 0.2) : 0;
    vecteur(vecteurs.BC, oB, plus(oB, S.D), 4, glisse[0] > 0 ? copies : 0);
    vecteur(vecteurs.CG, oC, plus(oC, S.E), 4, glisse[1] > 0 ? copies : 0);
    if (dans(E.base)) {
      const [q1, q2, q3] = [entre(u, 2.22, 2.4), entre(u, 2.52, 2.66), entre(u, 2.78, 2.96)];
      pointe(q1, fois(q1, S.B), 'cos');
      pointe(q2, surSegment(S.B, S.C, q2), 'tan');
      pointe(q3, surSegment(S.C, S.G, q3), 'cot');
      onde(E.base, 2.4, S.B, 'cos');
      onde(E.base, 2.66, S.C, 'tan');
      onde(E.base, 2.96, S.G, 'cot');
    }
    const versG = dans(E.base) ? entre(u, 3.04, 3.3) : 1;
    vecteur(vecteurs.AG, S.A, fois(versG, S.G), 4, versG > 0 ? op('AG') : 0);

    // Une droite : AM = t·u.
    const qu = dans(E.droite) ? entre(u, 0.57, 0.85) : 1;
    vecteur(vecteurs.u, S.A, fois(qu, S.G), 4.5, op('directeur'));
    if (dans(E.droite)) pointe(qu, fois(qu, S.G), 'sec');
    onde(E.droite, 0.42, S.A);
    /** Nom d'un vecteur, à côté de lui : à la fraction t de sa longueur, à d pixels. */
    const nommerVecteur = (g: SVGGElement, a: Point3, b: Point3, t: number, d: number, taille: number, visible: number) => {
      const [[x1, y1], [x2, y2]] = [P(a), P(b)];
      const l = Math.hypot(x2 - x1, y2 - y1) || 1;
      poserNom(g, melanger(x1, x2, t) - (d * loupe * (y2 - y1)) / l, melanger(y1, y2, t) + (d * loupe * (x2 - x1)) / l, taille * loupe);
      opacite(g, visible);
    };
    nommerVecteur(nomU, S.A, S.G, 0.45, 19, plateau.surgir('u'), dans(E.droite) && u < 0.8 ? 0 : op('directeur'));
    const t = trajet(u, TRAJET_T, 1);
    const passes = [0, ...Array.from({ length: 40 }, (_, i) => trajet(1.1 + ((u - 1.1) * i) / 39, TRAJET_T, 1))];
    const fin = dans(E.droite) ? entre(u, 2.72, 2.9) : 1;
    const [tMin, tMax] = [melanger(Math.min(...passes), -0.75, fin), melanger(Math.max(...passes), 1.75, fin)];
    segments.droite.tracer(fois(tMin, N), fois(tMax, N), null);
    opacite(segments.droite.el, dans(E.droite) && u > 1.1 ? 1 : dans(E.plan) ? 1 - entre(u, 0, 0.2) : 0);

    // Un plan : BM = x·u + y·v. À la troisième phrase, v prend un instant la direction de u.
    const [uP, vP0] = [moins(S.D, S.B), moins(S.E, S.B)];
    const colineaire = dans(E.plan) ? entre(u, 2.2, 2.48) * (1 - entre(u, 2.84, 2.97)) : 0;
    const vP = surSegment(vP0, fois(0.7, uP), colineaire);
    const auPlan = (x: number, y: number) => plus(S.B, plus(fois(x, uP), fois(y, vP)));
    const [qU, qV] = [[0.57, 0.78], [0.72, 0.93]].map(([a, b]) => (dans(E.plan) ? entre(u, a, b) : 1));
    const directeurs = op('directeurs');
    vecteur(vecteurs.uPlan, S.B, plus(S.B, fois(qU, uP)), 4 + 2.5 * battement('u'), directeurs);
    vecteur(vecteurs.vPlan, S.B, plus(S.B, fois(qV, vP)), 4 + 2.5 * battement('v'), qV > 0 ? directeurs : 0);
    if (dans(E.plan)) {
      pointe(qU, plus(S.B, fois(qU, uP)), 'cos');
      pointe(qV, plus(S.B, fois(qV, vP)), 'cot');
    }
    onde(E.plan, 0.42, S.B);
    nommerVecteur(nomUPlan, S.B, S.D, 0.6, 20, plateau.surgir('uPlan'), dans(E.plan) && u < 0.76 ? 0 : directeurs);
    nommerVecteur(nomVPlan, S.B, plus(S.B, vP), 0.6, -20, plateau.surgir('vPlan'), dans(E.plan) && u < 0.92 ? 0 : directeurs * (1 - 0.999 * bosse(u, 2.2, 3)));

    // Le plan : un parallélogramme bâti sur u et v, puis un rectangle autour du triangle BDE.
    const [mini, maxi] = [-0.22, 1.05];
    const parallelogramme: Plan = { contour: [auPlan(mini, mini), auPlan(maxi, mini), auPlan(maxi, maxi), auPlan(mini, maxi)], normal: N };
    const surface = etape <= E.gauches ? parallelogramme : RECTANGLE;
    const opPlan = op('plan');
    placer(plan, { d: trace(surface.contour.map(P), true) });
    opacite(plan, opPlan);
    placer(triangle, { d: trace([place.B, place.D, place.E], true) });
    opacite(triangle, op('triangle'));
    const ecran = opPlan > 0.4 ? surface : null;

    // Deux droites non coplanaires : (AB) passe devant (CG).
    const gauches = op('gauches');
    const [qAB, qCG] = [[0.37, 0.6], [0.5, 0.75]].map(([a, b]) => (dans(E.gauches) ? entre(u, a, b) : 1));
    const surAB = (s: number) => surSegment(S.A, S.B, s);
    const surCG = (s: number) => surSegment(S.C, S.G, s);
    for (const nom of ['fondAB', 'AB']) segments[nom].tracer(surAB(0.5 - 0.95 * qAB), surAB(0.5 + 1.5 * qAB), null);
    segments.CG.tracer(surCG(0.5 - 1.1 * qCG), surCG(0.5 + 0.85 * qCG), null);
    opacite(segments.AB.el, gauches);
    opacite(segments.CG.el, qCG > 0 ? gauches : 0);
    opacite(segments.fondAB.el, gauches * (dans(E.gauches) ? entre(u, 1.1, 1.3) : 1));
    const [ax, ay] = P(surAB(-0.45));
    placer(nomAB, { x: ax + 8 * loupe, y: ay - 12 * loupe });
    opacite(nomAB, dans(E.gauches) && u < 0.55 ? 0 : gauches);
    const [gx, gy] = P(surCG(1.22));
    placer(nomCG, { x: gx + 28 * loupe, y: gy + 6 });
    opacite(nomCG, dans(E.gauches) && u < 0.7 ? 0 : gauches);
    for (const el of [nomAB, nomCG]) grossir(el, loupe);
    // L'anneau du point commun apparent se sépare en deux : B d'un côté, C de l'autre.
    anneaux.forEach((el, i) => {
      const [x, y] = place[i ? 'C' : 'B'];
      placer(el, { cx: x, cy: y, r: (13 + 6 * bosse(u, 0.8, 1)) * loupe });
      opacite(el, pendant(E.gauches, 0.8, 2.6, 0.12) * (i && u < 1.1 ? 0 : 1));
    });

    // Un vecteur normal : AG est orthogonale à BD et à BE, donc à toute droite du plan.
    const qD = dans(E.normal) ? entre(u, 0.47, 0.85) : 1;
    const diagonale = op('diagonale');
    const tete = dans(E.normal) ? entre(u, 3.12, 3.3) : dans(E.equation) || dans(E.libre) ? 1 : dans(E.distance) ? 1 - entre(u, 0, 0.3) : 0;
    segments.diagonale.tracer(S.A, fois(qD * (1 - 0.06 * tete), S.G), ecran);
    segments.diagonale.el.style.strokeWidth = (4 + 2.5 * battement('n')).toFixed(2);
    opacite(segments.diagonale.el, diagonale);
    if (dans(E.normal)) pointe(qD, fois(qD, S.G), 'sec');
    const [g0, g1] = [P(fois(0.9, S.G)), P(S.G)];
    vecteurs.n.tracer(...g0, ...g1, 4 + 2.5 * battement('n'));
    opacite(vecteurs.n.el, tete > 0 ? diagonale * tete : 0);
    placer(pointK, { cx: P(K)[0], cy: P(K)[1] });
    grossir(pointK, plateau.surgir('K'));
    opacite(pointK, op('K'));
    onde(E.normal, 0.88, K, 'csc');
    onde(E.distance, 1.62, K, 'sin');
    /** Petit carré de l'angle droit en p, entre deux directions unitaires. */
    const angleDroit = (el: SVGPathElement, p: Point3, a: Point3, b: Point3, visible: number, cote = 0.09) => {
      placer(el, { d: trace([P(plus(p, fois(cote, a))), P(plus(p, fois(cote, plus(a, b)))), P(plus(p, fois(cote, b)))]) });
      opacite(el, visible);
    };
    const versN = unitaire(N);
    // Chaque côté du triangle s'allume, puis glisse jusqu'à K : l'angle droit devient visible.
    const cotes = [
      { nom: 'BD', bout: S.D, a: 1.2 },
      { nom: 'BE', bout: S.E, a: 1.52 },
    ].map(({ nom, bout, a }, i) => {
      const d = moins(bout, S.B);
      const q = entre(u, a + 0.14, a + 0.3);
      const milieu = surSegment(surSegment(S.B, bout, 0.5), K, q);
      segments[nom].tracer(plus(milieu, fois(-0.5, d)), plus(milieu, fois(0.5, d)), null);
      segments[nom].el.style.strokeWidth = (4.5 + 3 * battement(nom)).toFixed(2);
      const v = pendant(E.normal, a, 2.05);
      opacite(segments[nom].el, v);
      angleDroit(droits[i], K, versN, fois(i ? 1 : -1, unitaire(d)), v * entre(q, 0.9, 1), 0.12);
      return v;
    });
    const angle = melanger(-0.6, 2.5 * Math.PI, entre(u, 2.05, 2.6));
    const e: Point3 = plus(fois(Math.cos(angle), E1), fois(Math.sin(angle), E2));
    segments.tourne.tracer(plus(K, fois(-0.56, e)), plus(K, fois(0.62, e)), null);
    opacite(segments.tourne.el, pendant(E.normal, 2.05, 3.1));

    // Vecteur normal recopié en B, pour l'angle droit avec BM.
    const copie = dans(E.equation) ? entre(u, 0.36, 0.6) : 1;
    const oN = fois(copie, S.B);
    vecteur(vecteurs.nB, oN, plus(oN, N), 4 + 2.5 * battement('n'), dans(E.equation) ? entre(u, 0.34, 0.38) : dans(E.distance) ? 1 - entre(u, 0, 0.2) : 0);
    const nEnB = dans(E.equation) ? copie : dans(E.distance) ? 1 : 0;
    const nomA: Point3 = fois(nEnB, S.B);
    nommerVecteur(nomN, nomA, plus(nomA, N), melanger(0.72, 0.94, nEnB), melanger(-20, 20, nEnB), plateau.surgir('n') * (1 + 0.3 * battement('n')), dans(E.normal) && u < 3.3 ? 0 : tete > 0 || nEnB ? diagonale * (dans(E.distance) ? 1 - entre(u, 0, 0.2) : 1) : 0);

    // Le point M : sur la droite, dans le plan, puis n'importe où.
    let m: Point3 = [0, 0, 0];
    let origine: Point3 | null = null;
    let vuM = 0;
    if (dans(E.droite)) [m, origine, vuM] = [fois(t, N), S.A, entre(u, 1.08, 1.1)];
    else if (dans(E.plan)) {
      const [x, y] = [trajet(u, TRAJET_PLAN, 1), trajet(u, TRAJET_PLAN, 2)];
      [m, origine, vuM] = [auPlan(x, y), S.B, entre(u, 1.04, 1.06)];
      segments.versX.tracer(m, auPlan(x, 0), null);
      segments.versY.tracer(m, auPlan(0, y), null);
    } else if (dans(E.equation)) {
      const [a, b, w] = [1, 2, 3].map((i) => trajet(u, TRAJET_M, i));
      [m, origine, vuM] = [plus(dansLePlan(a, b), fois(w, N)), S.B, entre(u, 0.1, 0.12)];
    } else if (dans(E.libre)) {
      const c = (nom: string) => Number(curseurs.find((x) => x.dataset.curseur === nom)!.value);
      [m, vuM] = [[c('x'), c('y'), c('z')], 1];
    }
    for (const nom of ['versX', 'versY']) opacite(segments[nom].el, pendant(E.plan, 1.1) * (1 - colineaire));
    let produit = m[0] + m[1] + m[2] - 1;
    if (Math.abs(produit) < 1e-6) produit = 0;
    if (origine) vecteur(vecteurs.AM, origine, m, 4, vuM);
    else opacite(vecteurs.AM.el, 0);
    const [mx, my] = P(m);
    for (const el of [pointM, halo]) placer(el, { cx: mx, cy: my });
    const derriere = ecran && produit * Math.sign(scalaire(vue.oeil, N)) < 0 ? 0.6 : 1;
    opacite(pointM, vuM * derriere);
    grossir(pointM, plateau.surgir('M'));
    opacite(halo, dans(E.libre) ? 1 : 0);
    const [px, py] = origine ? P(origine) : [cx, cy];
    const lM = Math.hypot(mx - px, my - py);
    const vers = borner(lM / 30);
    placer(noms.M, { x: mx + loupe * melanger(0, (20 * (mx - px)) / (lM || 1), vers), y: my + 6 + loupe * melanger(-20, (20 * (my - py)) / (lM || 1), vers) });
    opacite(noms.M, vuM);
    grossir(noms.M, plateau.surgir('M') * loupe * (1 + 0.4 * battement('M')));
    onde(E.droite, 1.62, m, 'tan');
    onde(E.equation, 2.44, m, 'sin');

    // Projeté orthogonal de M sur le plan, quand M en sort ou que l'élève le déplace.
    const h = plus(m, fois(-produit / 3, N));
    const projete = Math.abs(produit) < 0.02 ? 0 : dans(E.libre) ? Number(visibles.has('projete')) : dans(E.equation) ? Number(u > 2.08) : 0;
    segments.projete.tracer(m, h, ecran);
    opacite(segments.projete.el, projete);
    placer(pointH, { cx: P(h)[0], cy: P(h)[1] });
    opacite(pointH, projete);
    const [hx, hy] = P(h);
    const lH = Math.hypot(hx - mx, hy - my) || 1;
    placer(noms.H, { x: hx + (18 * loupe * (hx - mx)) / lH, y: hy + (18 * loupe * (hy - my)) / lH + 6 });
    opacite(noms.H, dans(E.libre) ? projete * borner((lH - 12) / 8) : 0);

    // Le chemin le plus court : G, K et un autre point N du plan.
    const n: Point3 = dansLePlan(trajet(u, TRAJET_N, 1), trajet(u, TRAJET_N, 2));
    const cherche = pendant(E.distance, 0.2, 1.05);
    const compare = pendant(E.distance, 2.02, 3.05, 0.1);
    const vuN = Math.max(cherche, compare);
    segments.GN.tracer(S.G, n, ecran);
    opacite(segments.GN.el, vuN);
    segments.KN.tracer(K, n, null);
    opacite(segments.KN.el, compare);
    placer(triangleGKN, { d: trace([place.G, P(K), P(n)], true) });
    opacite(triangleGKN, compare);
    placer(pointN, { cx: P(n)[0], cy: P(n)[1] });
    opacite(pointN, vuN);
    const [nx, ny] = P(n);
    const [kx, ky] = P(K);
    const lN = Math.hypot(nx - kx, ny - ky) || 1;
    placer(noms.N, { x: nx + (18 * loupe * (nx - kx)) / lN, y: ny + (18 * loupe * (ny - ky)) / lN + 6 });
    opacite(noms.N, vuN);
    const qK = dans(E.distance) ? entre(u, 1.2, 1.58) : 0;
    segments.GK.tracer(S.G, surSegment(S.G, K, qK), ecran);
    segments.GK.el.style.strokeWidth = (5 + 3 * battement('GK')).toFixed(2);
    opacite(segments.GK.el, qK > 0 ? 1 : 0);
    if (dans(E.distance)) pointe(qK, surSegment(S.G, K, qK), 'sin');
    onde(E.distance, 0.25, S.G, 'sin');
    placer(noms.K, { x: kx - 15 * loupe, y: ky + 20 * loupe });
    opacite(noms.K, op('K') * (dans(E.normal) ? 1 - Math.max(...cotes) : 1));
    grossir(noms.K, plateau.surgir('K') * loupe);

    // Le nom d'un sommet s'efface quand un point mobile, ou son nom, passe devant lui.
    const lieu = (el: Element): Point2 => [Number(el.getAttribute('x')), Number(el.getAttribute('y')) - 6];
    const passants: Point2[] = [...(vuM ? [lieu(noms.M), [mx, my] as Point2] : []), ...(vuN ? [lieu(noms.N), [nx, ny] as Point2] : [])];
    for (const [nom, el] of Object.entries(sommets)) {
      const [x, y] = lieu(el);
      opacite(el, opacitesNoms[nom] * passants.reduce((m, [a, b]) => Math.min(m, borner((Math.hypot(a - x, b - y) / loupe - 15) / 8)), 1));
    }

    // Angles droits : en K (droite qui tourne, puis triangle GKN), en B (n et BM), en H (projeté libre).
    if (dans(E.normal)) angleDroit(droits[2], K, versN, e, pendant(E.normal, 2.05, 3.1), 0.12);
    else if (dans(E.distance)) angleDroit(droits[2], K, versN, compare ? unitaire(moins(n, K)) : E1, u > 1.7 ? entre(u, 1.7, 1.78) : 0);
    else if (dans(E.equation)) angleDroit(droits[2], S.B, versN, unitaire(moins(m, S.B)), pendant(E.equation, 0.62, 2.08), 0.12);
    else if (dans(E.libre) && projete) angleDroit(droits[2], h, fois(Math.sign(produit), versN), E1, borner((norme(moins(m, h)) - 0.12) / 0.05));
    else opacite(droits[2], 0);

    // Point A, départ des trois vecteurs et de la droite.
    placer(pointA, { cx: place.A[0], cy: place.A[1] });
    opacite(pointA, dans(E.base) || dans(E.droite) ? 1 : dans(E.plan) ? 1 - entre(u, 0, 0.2) : 0);

    // Formule sous la figure.
    const [V, vU, vV, vN] = [vect('AM', 'tan'), vect('u', 'sec'), vect('v', 'cot'), vect('n', 'sec')];
    const uBleu = vect('u', 'cos');
    const somme = [` = ${vect('AB', 'cos')}`, ` + ${vect('AD', 'tan')}`, ` + ${vect('AE', 'cot')}`];
    const signe = produit > 0 ? 'cot' : produit < 0 ? 'sin' : 'csc';
    const decimales = dans(E.libre) ? 2 : 1;
    const equation = `<i>x</i> + <i>y</i> + <i>z</i> − 1 ${egal([produit], decimales)} ${colorer(simple(produit, decimales), signe)}`;
    const note = (contenu: string) => `<small>${contenu}</small>`;
    const terme = (v: number) => nombre(v, 1);
    const [xP, yP] = [trajet(u, TRAJET_PLAN, 1), trajet(u, TRAJET_PLAN, 2)];
    const formules: Record<number, [number, string][]> = {
      [E.relief]: [],
      [E.base]: [
        [2.3, vect('AG', 'sec') + somme[0]],
        [2.52, vect('AG', 'sec') + somme[0] + somme[1]],
        [2.76, vect('AG', 'sec') + somme.join('')],
        [3.35, `<i>G</i> (${colorer('1', 'cos')} ; ${colorer('1', 'tan')} ; ${colorer('1', 'cot')})`],
      ],
      [E.droite]: [[1.12, `${V} = <i>t</i> ${vU}`], [1.4, `${V} ${egal([t])} ${terme(t)} ${vU}`]],
      [E.plan]: [
        [1.06, `${vect('BM', 'tan')} = <i>x</i> ${uBleu} + <i>y</i> ${vV}`],
        [1.3, `${vect('BM', 'tan')} ${egal([xP, yP])} ${terme(xP)} ${uBleu} ${yP < -0.05 ? '−' : '+'} ${terme(Math.abs(yP))} ${vV}`],
        [2.4, `${uBleu} et ${vV} colinéaires : une droite`],
        [2.95, `${uBleu} et ${vV} non colinéaires : un plan`],
      ],
      [E.gauches]: [[0.8, `${colorer('(AB)', 'cos')} et ${colorer('(CG)', 'sin')} : sécantes ?`], [1.6, `${colorer('(AB)', 'cos')} et ${colorer('(CG)', 'sin')} : aucun point commun`], [2.45, `${colorer('(AB)', 'cos')} et ${colorer('(CG)', 'sin')} : non coplanaires`]],
      [E.normal]: [
        [1.3, `${vect('AG', 'sec')} · ${vect('BD', 'cos')} = 0`],
        [1.6, `${vect('AG', 'sec')} · ${vect('BE', 'cot')} = 0`],
        [2.1, `${colorer('(AG)', 'sec')} orthogonale au plan ${colorer('(BDE)', 'csc')}`],
        [3.3, `${vN} (1 ; 1 ; 1) normal au plan ${colorer('(BDE)', 'csc')}`],
      ],
      [E.equation]: [
        [0.62, `${vect('BM', 'tan')} · ${vN} = 0`],
        [1.2, `1 × (<i>x</i> − 1) + 1 × <i>y</i> + 1 × <i>z</i> = 0`],
        [1.52, equation],
        [2.12, `${equation} ${note('M hors du plan')}`],
      ],
      [E.distance]: [
        [1.62, `<i>K</i> : projeté orthogonal de <i>G</i>`],
        [2.1, `${colorer('GN', 'tan')} ≈ ${nombre(norme(moins(n, S.G)))} &gt; ${colorer('GK', 'sin')} ≈ 1,15`],
        [3.1, `distance de <i>G</i> au plan : ${colorer('GK', 'sin')} ≈ 1,15`],
      ],
      [E.libre]: [[0, `${equation} ${note(produit === 0 ? 'M dans le plan' : 'M hors du plan')}`]],
    };
    ecrireFormule(u, formules[etape]);

    plateau.finir();

    // Valeurs et réglages de la manipulation libre.
    panneau.hidden = !libre;
    valeurs.M.textContent = `(${m.map((v) => simple(v, 2)).join(' ; ')})`;
    valeurs.produit.textContent = simple(produit, 2);
    valeurs.distance.textContent = simple(Math.abs(produit) / Math.sqrt(3), 2);
    valeurs.ou.textContent = produit === 0 ? 'M est dans le plan (BDE)' : `M est hors du plan, du côté de ${produit > 0 ? 'G' : 'A'}`;
    for (const b of boutons) b.setAttribute('aria-pressed', String(visibles.has(b.dataset.partie!)));
  }

  return { dessiner };
};
