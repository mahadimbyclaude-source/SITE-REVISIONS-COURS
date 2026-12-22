// Petits outils de dessin et de temps, communs à toutes les scènes.

export const borner = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Départ et arrivée en douceur. */
export const doux = (p: number) => {
  const x = borner(p);
  return x * x * (3 - 2 * x);
};

/** Avancement (0 à 1, en douceur) d'une action qui a lieu entre les instants a et b de l'étape. */
export const entre = (p: number, a: number, b: number) => doux((p - a) / (b - a));

/** Arrivée avec un léger dépassement, comme un ressort (0 à 1). */
export const rebond = (p: number) => {
  const x = borner(p) - 1;
  return 1 + 2.7 * x ** 3 + 1.7 * x ** 2;
};

/** Monte de 0 à 1 puis revient à 0, entre les instants a et b. */
export const bosse = (p: number, a: number, b: number) => Math.sin(Math.PI * borner((p - a) / (b - a))) ** 2;

/** Trajet souple par une suite de points [instant, valeur], sans dépasser les valeurs données. */
export function chemin(p: number, points: [number, number][]) {
  const n = points.length - 1;
  if (p <= points[0][0]) return points[0][1];
  if (p >= points[n][0]) return points[n][1];
  const i = points.findIndex(([instant]) => instant > p) - 1;
  const pente = (k: number) => (points[k + 1][1] - points[k][1]) / (points[k + 1][0] - points[k][0]);
  // Vitesse en un point : nulle aux deux bouts et aux demi-tours, sinon moyenne des deux pentes.
  const vitesse = (k: number) => {
    if (k === 0 || k === n || pente(k - 1) * pente(k) <= 0) return 0;
    return (2 * pente(k - 1) * pente(k)) / (pente(k - 1) + pente(k));
  };
  const duree = points[i + 1][0] - points[i][0];
  const x = (p - points[i][0]) / duree;
  return (
    points[i][1] + (points[i + 1][1] - points[i][1]) * x * x * (3 - 2 * x) +
    duree * (vitesse(i) * x * (1 - x) ** 2 - vitesse(i + 1) * x * x * (1 - x))
  );
}

export const melanger = (de: number, a: number, p: number) => de + (a - de) * p;

/** 0.5 → « 0,50 », -1 → « −1,00 ». */
export function nombre(v: number, decimales = 2) {
  const texte = Math.abs(v).toFixed(decimales).replace('.', ',');
  return v < 0 && Number(Math.abs(v).toFixed(decimales)) !== 0 ? `−${texte}` : texte;
}

type Attributs = Record<string, string | number>;

/** Crée un élément SVG dans « parent ». */
export function creer<K extends keyof SVGElementTagNameMap>(nom: K, attributs: Attributs, parent: Element) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', nom);
  placer(el, attributs);
  parent.append(el);
  return el;
}

export function placer(el: Element, attributs: Attributs) {
  for (const [nom, valeur] of Object.entries(attributs)) {
    el.setAttribute(nom, typeof valeur === 'number' ? String(Math.round(valeur * 100) / 100) : valeur);
  }
}

/** Grossit un élément autour de son centre (1 : taille normale). */
export function grossir(el: SVGElement, taille: number) {
  el.style.transform = Math.abs(taille - 1) < 0.001 ? '' : `scale(${Math.max(0, taille).toFixed(3)})`;
}

/** Opacité ; un élément invisible n'est plus affiché du tout. */
export function opacite(el: SVGElement | HTMLElement, valeur: number) {
  el.style.opacity = String(Math.round(valeur * 1000) / 1000);
  el.style.display = valeur <= 0.001 ? 'none' : '';
}
