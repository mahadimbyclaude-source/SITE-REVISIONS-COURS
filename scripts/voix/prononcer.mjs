// Écrit un texte comme il se dit : les noms de points et de variables deviennent des mots.
// « la longueur OT » → « la longueur o té », « M prime » → « ème prime », « x » → « ixe ».
// Le mot « y » (« on y trace ») n'est une variable que devant « égale », « plus », « moins » ou « fois ».
const LETTRES = {
  A: 'a', B: 'bé', C: 'cé', D: 'dé', E: 'euh', F: 'effe', G: 'gé', H: 'ache', I: 'i', J: 'ji', K: 'ka', L: 'elle', M: 'ème',
  N: 'ène', O: 'o', P: 'pé', Q: 'cu', R: 'erre', S: 'esse', T: 'té', U: 'u', V: 'vé', W: 'double vé', X: 'ixe', Y: 'i grec', Z: 'zède',
};
const MOTS = { tangere: 'tan-guéré', secare: 'sécaré', 'Al-Kashi': 'Al Kachi' };

const UNITES = [
  'zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize',
  'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf',
];
const DIZAINES = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante', 8: 'quatre-vingt' };

/** Un entier de 0 à 199, en lettres. */
function enLettres(n) {
  if (n >= 100) return n === 100 ? 'cent' : `cent ${enLettres(n - 100)}`;
  if (n < 20) return UNITES[n];
  let d = Math.floor(n / 10);
  if (d === 7 || d === 9) d--;
  const reste = n - 10 * d;
  if (reste === 0) return DIZAINES[d] + (d === 8 ? 's' : '');
  const et = (reste === 1 || reste === 11) && d < 8;
  return `${DIZAINES[d]}${et ? ' et ' : '-'}${UNITES[reste]}`;
}

export function prononcer(texte) {
  return texte
    .replace(/[«»]\s?|\s?»/g, '')
    .replace(/(?<![\p{L}\p{N}’'])([A-Z]{1,4})(?![\p{L}\p{N}’'])(?!-)/gu, (mot, lettres, position) =>
      // Un « A » seul en début de phrase est le verbe, pas un point.
      lettres === 'A' && position === 0 ? mot : [...lettres].map((l) => LETTRES[l]).join(' '),
    )
    .replace(/(?<![\p{L}\p{N}’'])([xzuvwtnk]|y(?= (?:égale|plus|moins|fois)))(?![\p{L}\p{N}’'])/gu, (_, l) => LETTRES[l.toUpperCase()])
    .replace(/(\d+),(\d+)/g, '$1 virgule $2')
    .replace(/\d+/g, (n) => enLettres(Number(n)))
    .replace(/(?<!\p{L})(tangere|secare|Al-Kashi)(?!\p{L})/gu, (mot) => MOTS[mot])
    .replace(/\s+/g, ' ')
    .trim();
}
