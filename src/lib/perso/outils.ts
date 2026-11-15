// Barre d'outils des zones de texte de l'éditeur : insère des modèles de formules,
// et explique chacun (rappel court après un clic, guide détaillé avec exemple).
// Dans les textes, ⟪…⟫ désigne ce que l'élève tape (affiché en police de code).
import { echapperHtml } from '../texte';

export const OUTILS = [
  {
    id: 'formule',
    insere: 'Formule insérée',
    libelle: 'Formule',
    aide: 'Formule dans une phrase',
    role: 'Écrire une formule au milieu d’une phrase : une expression, un calcul, une égalité.',
    etapes: [
      'Tout ce qui est écrit entre deux symboles ⟪$⟫ devient une formule.',
      'Le bouton insère ⟪$x$⟫ : remplace le ⟪x⟫ par ta formule, sans effacer les ⟪$⟫.',
      'Pour une puissance, écris ⟪x^2⟫ ; pour un indice, ⟪u_n⟫. Les autres symboles sont dans l’aide-mémoire plus bas.',
    ],
    exemple: 'La fonction $f(x) = x^2 + 1$ est positive sur $\\R$.',
    rappel:
      'Remplace le ⟪x⟫ sélectionné par ta formule, en gardant les deux ⟪$⟫ autour. Le résultat s’affiche dans l’aperçu.',
  },
  {
    id: 'centree',
    insere: 'Formule centrée insérée',
    libelle: 'Formule centrée',
    aide: 'Formule seule sur sa ligne, centrée',
    role: 'Mettre en valeur une formule importante, seule sur sa ligne et centrée : un résultat, un long calcul, un tableau.',
    etapes: [
      'La formule est encadrée par deux lignes qui contiennent seulement ⟪$$⟫.',
      'Écris ta formule entre ces deux lignes, à la place de l’exemple.',
      'Si elle est très large, elle défilera horizontalement sur téléphone.',
    ],
    exemple: 'On obtient :\n\n$$\nf\'(x) = 2x - 4\n$$',
    rappel:
      'Écris ta formule entre les deux lignes ⟪$$⟫ : elle s’affichera seule sur sa ligne, centrée. Regarde l’aperçu.',
  },
  {
    id: 'fraction',
    insere: 'Fraction insérée',
    libelle: 'Fraction',
    aide: 'Fraction avec une barre horizontale',
    role: 'Écrire une vraie fraction, avec une barre horizontale (jamais avec une barre oblique).',
    etapes: [
      '⟪\\dfrac{a}{b}⟫ affiche a sur b : le numérateur entre les premières accolades, le dénominateur entre les secondes.',
      'Le bouton ajoute aussi les ⟪$⟫ si tu n’es pas déjà dans une formule.',
      'Une fraction peut contenir n’importe quelle formule : ⟪\\dfrac{1}{x + 1}⟫.',
    ],
    exemple: 'On a $\\dfrac{3}{4} + \\dfrac{1}{4} = 1$ et $\\dfrac{1}{x + 1} > 0$ pour $x > -1$.',
    rappel:
      'Remplace ⟪a⟫ par le numérateur et ⟪b⟫ par le dénominateur : ⟪\\dfrac{a}{b}⟫ donne a sur b.',
  },
  {
    id: 'systeme',
    insere: 'Système inséré',
    libelle: 'Système',
    aide: 'Système d’équations avec une accolade',
    role: 'Écrire un système de plusieurs équations, avec la grande accolade à gauche.',
    etapes: [
      'Le système est une formule centrée, écrite entre ⟪\\begin{cases}⟫ et ⟪\\end{cases}⟫.',
      'Une équation par ligne ; chaque ligne, sauf la dernière, se termine par ⟪\\\\⟫.',
      'Remplace les deux équations d’exemple par les tiennes ; ajoute des lignes si besoin.',
    ],
    exemple: '$$\n\\begin{cases}\n2x + y = 5 \\\\\nx - y = 1\n\\end{cases}\n$$',
    rappel:
      'Une équation par ligne ; chaque ligne sauf la dernière se termine par ⟪\\\\⟫. Remplace les équations d’exemple par les tiennes.',
  },
  {
    id: 'variations',
    insere: 'Tableau de variations inséré',
    libelle: 'Tableau de variations',
    aide: 'Modèle de tableau de variations à compléter',
    role: 'Présenter le signe de la dérivée et les variations d’une fonction, comme au tableau.',
    etapes: [
      'Dans le tableau, ⟪&⟫ sépare deux cases d’une même ligne, ⟪\\\\⟫ termine une ligne et ⟪\\hline⟫ trace un trait horizontal.',
      'Ligne ⟪x⟫ : les valeurs importantes (bornes, valeurs où la dérivée s’annule), avec une case vide entre deux valeurs.',
      'Ligne ⟪f\'(x)⟫ : les signes ⟪+⟫ et ⟪-⟫ dans les cases vides, et ⟪0⟫ sous chaque valeur où la dérivée s’annule.',
      'Les trois lignes de ⟪f⟫ : en haut les maximums, au milieu les flèches ⟪\\nearrow⟫ (croissante) et ⟪\\searrow⟫ (décroissante), en bas les minimums.',
      'Garde le même nombre de cases sur chaque ligne, et remplace ⟪\\alpha⟫ par tes valeurs.',
    ],
    exemple: [
      '$$',
      '\\begin{array}{|c|ccccc|}',
      '\\hline',
      'x & -\\infty & & 2 & & +\\infty \\\\',
      '\\hline',
      "f'(x) & & - & 0 & + & \\\\",
      '\\hline',
      ' & & & & & \\\\',
      'f & & \\searrow & & \\nearrow & \\\\',
      ' & & & -3 & & \\\\',
      '\\hline',
      '\\end{array}',
      '$$',
    ].join('\n'),
    rappel:
      'Modèle à compléter : ⟪&⟫ sépare les cases, ⟪\\\\⟫ termine une ligne, ⟪\\nearrow⟫ et ⟪\\searrow⟫ sont les flèches. Remplace ⟪\\alpha⟫ et les signes par les tiens.',
  },
  {
    id: 'python',
    insere: 'Code Python inséré',
    libelle: 'Code Python',
    aide: 'Bloc de code Python',
    role: 'Montrer un programme Python : une boucle, un algorithme de seuil, une fonction.',
    etapes: [
      'Le programme s’écrit entre une ligne ⟪```python⟫ et une ligne ⟪```⟫ (trois accents graves).',
      'Il s’affiche tel quel, en police de code : il n’est pas exécuté.',
      'Garde les espaces au début des lignes : en Python, ils comptent.',
    ],
    exemple: '```python\nfor k in range(1, 4):\n    print(k ** 2)\n```',
    rappel:
      'Écris ton programme entre les deux lignes de trois accents graves : il s’affichera en police de code, sans être exécuté.',
  },
] as const;

export type IdOutil = (typeof OUTILS)[number]['id'];

/** Symboles courants : ce qu'on tape, et ce que ça signifie. */
export const AIDE_MEMOIRE = [
  { code: 'x^2', sens: 'puissance' },
  { code: 'x^{n+1}', sens: 'puissance de plusieurs caractères (entre accolades)' },
  { code: 'u_n', sens: 'indice' },
  { code: 'u_{n+1}', sens: 'indice de plusieurs caractères' },
  { code: '\\sqrt{x}', sens: 'racine carrée' },
  { code: '\\dfrac{a}{b}', sens: 'fraction' },
  { code: '2 \\times 3', sens: 'multiplication' },
  { code: 'a \\leq b', sens: 'inférieur ou égal' },
  { code: 'a \\geq b', sens: 'supérieur ou égal' },
  { code: 'a \\neq b', sens: 'différent de' },
  { code: '+\\infty', sens: 'plus l’infini' },
  { code: 'x \\in \\R', sens: 'appartient à l’ensemble des réels' },
  { code: '\\interff{a}{b}', sens: 'intervalle fermé' },
  { code: '\\interoo{a}{b}', sens: 'intervalle ouvert (⟪\\interof{a}{b}⟫ et ⟪\\interfo{a}{b}⟫ pour les semi-ouverts)' },
  { code: '\\Delta', sens: 'delta (discriminant)' },
  { code: '\\pi', sens: 'pi' },
  { code: '\\mathrm{e}^{x}', sens: 'exponentielle' },
  { code: '\\vec{u}', sens: 'vecteur' },
  { code: '\\cos x', sens: 'cosinus (de même ⟪\\sin x⟫ pour le sinus)' },
  { code: '0,25', sens: 'nombre décimal : la virgule s’écrit normalement' },
] as const;

/** Texte avec ⟪…⟫ → HTML, ce qui est entre ⟪ et ⟫ étant affiché en police de code. */
export function codeEnHtml(texte: string) {
  return texte
    .split(/(⟪[^⟫]*⟫)/)
    .map((morceau) =>
      morceau.startsWith('⟪') ? `<code>${echapperHtml(morceau.slice(1, -1))}</code>` : echapperHtml(morceau),
    )
    .join('');
}

/** Le curseur est-il à l'intérieur d'une formule ($…$ ou $$…$$) ? */
export function dansFormule(texte: string, position: number) {
  let enLigne = false;
  let centree = false;
  for (let i = 0; i < position; i++) {
    const c = texte[i];
    if (c === '\\') {
      i++;
      continue;
    }
    if (c !== '$') continue;
    if (texte[i + 1] === '$' && i + 1 < position) {
      if (!enLigne) centree = !centree;
      i++;
    } else if (!centree) {
      enLigne = !enLigne;
    }
  }
  return enLigne || centree;
}

const TABLEAU_VARIATIONS = [
  '\\begin{array}{|c|ccccc|}',
  '\\hline',
  'x & -\\infty & & \\alpha & & +\\infty \\\\',
  '\\hline',
  "f'(x) & & + & 0 & - & \\\\",
  '\\hline',
  ' & & & f(\\alpha) & & \\\\',
  'f & & \\nearrow & & \\searrow & \\\\',
  ' & & & & & \\\\',
  '\\hline',
  '\\end{array}',
].join('\n');

const SYSTEME = ['\\begin{cases}', '2x + y = 5 \\\\', 'x - y = 1', '\\end{cases}'].join('\n');

/** Texte à insérer, et la partie à sélectionner ensuite (pour la remplacer au clavier). */
function modele(outil: IdOutil, selection: string, enFormule: boolean) {
  const bloc = (contenu: string) => ({ texte: `\n$$\n${contenu}\n$$\n`, choix: contenu });
  switch (outil) {
    case 'formule': {
      const contenu = selection || 'x';
      return { texte: `$${contenu}$`, choix: contenu };
    }
    case 'centree':
      return bloc(selection || 'f(x) = x^2');
    case 'fraction': {
      const num = selection || 'a';
      const frac = `\\dfrac{${num}}{b}`;
      return { texte: enFormule ? frac : `$${frac}$`, choix: num };
    }
    case 'systeme':
      return bloc(SYSTEME);
    case 'variations':
      return bloc(TABLEAU_VARIATIONS);
    case 'python': {
      const code = selection || 'print("Bonjour")';
      return { texte: `\n\`\`\`python\n${code}\n\`\`\`\n`, choix: code };
    }
  }
}

export function insererModele(zone: HTMLTextAreaElement, outil: IdOutil) {
  const { selectionStart: debut, selectionEnd: fin, value } = zone;
  const { texte, choix } = modele(outil, value.slice(debut, fin), dansFormule(value, debut));
  zone.focus();
  zone.setSelectionRange(debut, fin);
  // execCommand garde l'historique « Annuler » ; setRangeText sert de solution de repli.
  const ok = typeof document.execCommand === 'function' && document.execCommand('insertText', false, texte);
  if (!ok) zone.setRangeText(texte, debut, fin, 'end');
  const position = debut + texte.indexOf(choix);
  zone.setSelectionRange(position, position + choix.length);
  if (!ok) zone.dispatchEvent(new Event('input', { bubbles: true }));
}
