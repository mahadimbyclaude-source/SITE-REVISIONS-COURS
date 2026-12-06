// Moteur de la calculatrice : lecture de l'expression, calcul et mise en forme du résultat.
// Pas de eval : l'expression est découpée en jetons puis calculée par descente récursive.
//
// Écritures acceptées : virgule ou point décimal ; × * ÷ / + − - ^ ! ( ) ; exposants ² ³ ⁻¹…
// (« 10⁻³ ») ; √ ou sqrt ; sin cos tan, sin⁻¹ (ou arcsin, asin)… ; ln, log (base 10), exp ;
// π (ou pi), e, Ans (dernier résultat) ; notation 1,5E-3 ; multiplication implicite (2π, 3(1+2)).
// Les parenthèses oubliées en fin de calcul sont fermées automatiquement.

export type UniteAngle = 'deg' | 'rad';

export interface OptionsCalcul {
  angle: UniteAngle;
  /** Dernier résultat, utilisé par « Ans ». */
  ans?: number;
}

export type Resultat = { ok: true; valeur: number } | { ok: false; erreur: string };

class ErreurCalcul extends Error {}

type Jeton =
  | { type: 'nombre'; valeur: number }
  | { type: 'exposant'; valeur: number }
  | { type: 'op'; valeur: string }
  | { type: 'nom'; valeur: string };

const EXPOSANTS: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+',
};

const OPERATEURS: Record<string, string> = {
  '+': '+', '-': '-', '−': '-', '–': '-', '×': '*', '*': '*', '·': '*', '÷': '/', '/': '/', '^': '^', '!': '!', '(': '(', ')': ')',
};

// Noms reconnus (les plus longs d'abord pour que « sin⁻¹ » passe avant « sin »), avec leur forme canonique.
const NOMS: [string, string][] = (
  [
    ['sin⁻¹', 'asin'], ['cos⁻¹', 'acos'], ['tan⁻¹', 'atan'],
    ['arcsin', 'asin'], ['arccos', 'acos'], ['arctan', 'atan'],
    ['asin', 'asin'], ['acos', 'acos'], ['atan', 'atan'],
    ['sqrt', '√'], ['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan'],
    ['exp', 'exp'], ['log', 'log'], ['ln', 'ln'],
    ['Ans', 'Ans'], ['ans', 'Ans'], ['ANS', 'Ans'], ['pi', 'π'], ['π', 'π'], ['√', '√'], ['e', 'e'],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

const FONCTIONS = new Set(['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log', 'exp', '√']);

function decouper(texte: string): Jeton[] {
  const jetons: Jeton[] = [];
  let i = 0;
  while (i < texte.length) {
    const c = texte[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    // Nombre : 12 ; 3,5 ; .5 ; 1,5E-3
    const nombre = /^(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:E[+\-−]?\d+)?/.exec(texte.slice(i));
    if (nombre) {
      const precedent = jetons.at(-1);
      if (precedent?.type === 'nombre') throw new ErreurCalcul('Erreur de syntaxe');
      jetons.push({ type: 'nombre', valeur: Number(nombre[0].replace(',', '.').replace('−', '-')) });
      i += nombre[0].length;
      continue;
    }
    if (c in EXPOSANTS) {
      let brut = '';
      while (i < texte.length && texte[i] in EXPOSANTS) brut += EXPOSANTS[texte[i++]];
      if (!/^[+-]?\d+$/.test(brut)) throw new ErreurCalcul('Exposant mal écrit');
      jetons.push({ type: 'exposant', valeur: Number(brut) });
      continue;
    }
    if (c in OPERATEURS) {
      jetons.push({ type: 'op', valeur: OPERATEURS[c] });
      i++;
      continue;
    }
    const nom = NOMS.find(([forme]) => texte.startsWith(forme, i));
    if (nom) {
      jetons.push({ type: 'nom', valeur: nom[1] });
      i += nom[0].length;
      continue;
    }
    const mot = /^[\p{L}]+/u.exec(texte.slice(i));
    throw new ErreurCalcul(mot ? `« ${mot[0]} » n’est pas reconnu` : `Caractère « ${c} » non reconnu`);
  }
  return jetons;
}

// Arrondit à 0 les restes de calcul en virgule flottante (sin π, 0,1 + 0,2 − 0,3…).
const PRESQUE_NUL = 1e-14;

function verifier(valeur: number): number {
  if (Number.isNaN(valeur)) throw new ErreurCalcul('Hors du domaine de définition');
  if (!Number.isFinite(valeur)) throw new ErreurCalcul('Résultat trop grand');
  return valeur;
}

function factorielle(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new ErreurCalcul('n! n’est défini que pour un entier naturel');
  if (n > 170) throw new ErreurCalcul('Résultat trop grand');
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

function puissance(base: number, exposant: number): number {
  if (base === 0 && exposant === 0) throw new ErreurCalcul('0⁰ n’est pas défini');
  if (base === 0 && exposant < 0) throw new ErreurCalcul('Division par zéro');
  return verifier(base ** exposant);
}

function trigo(nom: string, x: number, angle: UniteAngle): number {
  if (angle === 'deg') {
    // Valeurs exactes aux multiples de 90° (sin 180° = 0, tan 90° non défini…).
    const r = ((x % 360) + 360) % 360;
    if (r % 90 === 0) {
      const quart = r / 90;
      const sin = [0, 1, 0, -1][quart];
      const cos = [1, 0, -1, 0][quart];
      if (nom === 'sin') return sin;
      if (nom === 'cos') return cos;
      if (cos === 0) throw new ErreurCalcul('tan n’est pas définie en ce point');
      return sin / cos;
    }
    x = (x * Math.PI) / 180;
  }
  if (nom === 'tan' && Math.abs(Math.cos(x)) < 1e-15) throw new ErreurCalcul('tan n’est pas définie en ce point');
  const v = nom === 'sin' ? Math.sin(x) : nom === 'cos' ? Math.cos(x) : Math.tan(x);
  return Math.abs(v) < 1e-15 ? 0 : v;
}

function appliquer(nom: string, x: number, angle: UniteAngle): number {
  switch (nom) {
    case 'sin':
    case 'cos':
    case 'tan':
      return trigo(nom, x, angle);
    case 'asin':
    case 'acos': {
      if (x < -1 || x > 1) throw new ErreurCalcul(`${nom === 'asin' ? 'sin⁻¹' : 'cos⁻¹'} n’est défini que sur [−1 ; 1]`);
      const v = nom === 'asin' ? Math.asin(x) : Math.acos(x);
      return angle === 'deg' ? (v * 180) / Math.PI : v;
    }
    case 'atan': {
      const v = Math.atan(x);
      return angle === 'deg' ? (v * 180) / Math.PI : v;
    }
    case 'ln':
    case 'log':
      if (x <= 0) throw new ErreurCalcul(`${nom} n’est défini que pour un nombre strictement positif`);
      return nom === 'ln' ? Math.log(x) : Math.log10(x);
    case 'exp':
      return verifier(Math.exp(x));
    case '√':
      if (x < 0) throw new ErreurCalcul('Racine carrée d’un nombre négatif');
      return Math.sqrt(x);
  }
  throw new ErreurCalcul('Erreur de syntaxe');
}

class Lecteur {
  private pos = 0;
  constructor(
    private jetons: Jeton[],
    private options: OptionsCalcul,
  ) {}

  private voir() {
    return this.jetons[this.pos];
  }

  private estOp(valeur: string) {
    const j = this.voir();
    return j?.type === 'op' && j.valeur === valeur;
  }

  lire(): number {
    if (this.jetons.length === 0) throw new ErreurCalcul('Calcul vide');
    const v = this.somme();
    if (this.pos < this.jetons.length) {
      throw new ErreurCalcul(this.estOp(')') ? 'Parenthèse fermante en trop' : 'Erreur de syntaxe');
    }
    return v;
  }

  private somme(): number {
    let v = this.produit();
    while (this.estOp('+') || this.estOp('-')) {
      const signe = (this.jetons[this.pos++] as { valeur: string }).valeur === '+' ? 1 : -1;
      const w = this.produit();
      const r = verifier(v + signe * w);
      v = Math.abs(r) < PRESQUE_NUL * Math.max(Math.abs(v), Math.abs(w)) ? 0 : r;
    }
    return v;
  }

  // Un jeton qui peut commencer un facteur sans opérateur devant : multiplication implicite.
  private debutImplicite() {
    const j = this.voir();
    return j?.type === 'nombre' || j?.type === 'nom' || (j?.type === 'op' && j.valeur === '(');
  }

  private produit(): number {
    let v = this.signe();
    for (;;) {
      if (this.estOp('*')) {
        this.pos++;
        v = verifier(v * this.signe());
      } else if (this.estOp('/')) {
        this.pos++;
        const d = this.signe();
        if (d === 0) throw new ErreurCalcul('Division par zéro');
        v = verifier(v / d);
      } else if (this.debutImplicite()) {
        v = verifier(v * this.puissance());
      } else {
        return v;
      }
    }
  }

  private signe(): number {
    if (this.estOp('-')) {
      this.pos++;
      return -this.signe();
    }
    if (this.estOp('+')) {
      this.pos++;
      return this.signe();
    }
    return this.puissance();
  }

  // a^b^c se lit a^(b^c) ; −2² = −4 ; 2^−1 = 0,5.
  private puissance(): number {
    const base = this.postfixe();
    if (this.estOp('^')) {
      this.pos++;
      if (!this.voir()) throw new ErreurCalcul('Exposant manquant');
      return puissance(base, this.signe());
    }
    return base;
  }

  private postfixe(): number {
    let v = this.primaire();
    for (;;) {
      const j = this.voir();
      if (j?.type === 'op' && j.valeur === '!') {
        this.pos++;
        v = factorielle(v);
      } else if (j?.type === 'exposant') {
        this.pos++;
        v = puissance(v, j.valeur);
      } else {
        return v;
      }
    }
  }

  private parentheses(): number {
    this.pos++; // « ( »
    if (this.estOp(')')) throw new ErreurCalcul('Parenthèses vides');
    const v = this.somme();
    if (this.estOp(')')) this.pos++;
    else if (this.voir()) throw new ErreurCalcul('Erreur de syntaxe');
    // Sinon : fin du calcul, la parenthèse est fermée automatiquement.
    return v;
  }

  private primaire(): number {
    const j = this.voir();
    if (!j) throw new ErreurCalcul('Calcul incomplet');
    if (j.type === 'nombre') {
      this.pos++;
      return j.valeur;
    }
    if (j.type === 'op' && j.valeur === '(') return this.parentheses();
    if (j.type === 'nom') {
      this.pos++;
      if (j.valeur === 'π') return Math.PI;
      if (j.valeur === 'e') return Math.E;
      if (j.valeur === 'Ans') {
        if (this.options.ans === undefined) throw new ErreurCalcul('Ans : aucun résultat précédent');
        return this.options.ans;
      }
      if (FONCTIONS.has(j.valeur)) {
        if (!this.voir()) throw new ErreurCalcul('Calcul incomplet');
        // sin(30)² = (sin 30)² ; sans parenthèses, la fonction porte sur le facteur suivant : √2×3 = (√2)×3.
        const x = this.estOp('(') ? this.parentheses() : this.signe();
        return verifier(appliquer(j.valeur, x, this.options.angle));
      }
    }
    if (j.type === 'op' && j.valeur === ')') throw new ErreurCalcul('Parenthèse fermante en trop');
    throw new ErreurCalcul('Erreur de syntaxe');
  }
}

export function calculer(expression: string, options: OptionsCalcul): Resultat {
  try {
    const valeur = new Lecteur(decouper(expression), options).lire();
    return { ok: true, valeur: valeur === 0 ? 0 : valeur };
  } catch (e) {
    if (e instanceof ErreurCalcul) return { ok: false, erreur: e.message };
    return { ok: false, erreur: 'Erreur de calcul' };
  }
}

const VERS_EXPOSANT: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻',
};

const CHIFFRES_SIGNIFICATIFS = 10;

/** Écriture française du résultat : 0,5 ; −12 345,6 ; 6,022×10²³ (10 chiffres significatifs). */
export function formater(valeur: number): string {
  if (valeur === 0 || !Number.isFinite(valeur)) return valeur === 0 ? '0' : String(valeur);
  const arrondi = Number(valeur.toPrecision(CHIFFRES_SIGNIFICATIFS));
  const abs = Math.abs(arrondi);
  const signe = arrondi < 0 ? '−' : '';
  if (abs >= 1e10 || abs < 1e-6) {
    const [mantisse, exposant] = abs.toExponential(CHIFFRES_SIGNIFICATIFS - 1).split('e');
    const m = String(Number(mantisse)).replace('.', ',');
    const e = String(Number(exposant)).replace(/./g, (c) => VERS_EXPOSANT[c] ?? c);
    return `${signe}${m}×10${e}`;
  }
  const [entier, decimales] = String(abs).split('.');
  // Espace fine insécable entre les milliers à partir de 5 chiffres (12 345, mais 2025).
  const groupe = entier.length >= 5 ? entier.replace(/\B(?=(\d{3})+$)/g, ' ') : entier;
  return signe + groupe + (decimales ? `,${decimales}` : '');
}
