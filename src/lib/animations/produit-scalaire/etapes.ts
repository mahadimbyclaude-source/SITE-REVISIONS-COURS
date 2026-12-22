// Animation « Le produit scalaire, pas à pas » : textes des étapes. Dessin : scene.ts.
// L'ordre des étapes et des phrases est utilisé par la scène : garder les deux d'accord.
// Après un changement dans « voix », refaire l'enregistrement : npm run voix -- produit-scalaire
import type { Animation } from '../types';
import enregistrement from './voix.json';

const md = String.raw;

export const produitScalaire: Animation = {
  slug: 'produit-scalaire',
  titre: 'Le produit scalaire, pas à pas',
  accroche:
    'Une ombre et un rectangle pour comprendre le produit scalaire : son signe selon l’angle, les coordonnées, le théorème d’Al-Kashi et le vecteur normal.',
  figure:
    'Deux vecteurs AB et AC de même origine A. Le vecteur AC tourne ; son ombre AH sur la droite (AB) et le rectangle de côtés AB et AH montrent la valeur et le signe du produit scalaire.',
  chapitres: ['premiere/maths/produit-scalaire'],
  enregistrement,
  etapes: [
    {
      titre: 'Deux vecteurs, un nombre',
      texte: md`On dessine deux vecteurs à partir du même point $A$ : $\overrightarrow{AB}$, de longueur $4$, et $\overrightarrow{AC}$, de longueur $3$. Leur **produit scalaire**, noté $\overrightarrow{AB} \cdot \overrightarrow{AC}$, n’est pas un vecteur : c’est un **nombre**.`,
      voix: [
        'On dessine deux vecteurs à partir du même point A.',
        'Le premier, AB, a pour longueur 4. Le deuxième, AC, a pour longueur 3.',
        'Leur produit scalaire n’est pas un vecteur : c’est un nombre. Il dit s’ils vont plutôt dans le même sens, ou non.',
      ],
    },
    {
      titre: 'L’ombre d’un vecteur',
      texte: md`On éclaire $\overrightarrow{AC}$ perpendiculairement à la droite $(AB)$. Son ombre va de $A$ à $H$ : $H$ est le **projeté orthogonal** de $C$ sur $(AB)$. Le produit scalaire vaut $AB \times AH$, comme l’aire d’un rectangle : $\mathord{4 \times 1{,}5 = 6}$.`,
      voix: [
        'Imagine une lumière qui tombe tout droit sur la droite AB.',
        'Le vecteur AC y laisse une ombre, de A jusqu’à H. Le point H, c’est le projeté orthogonal de C.',
        'Le produit scalaire, c’est AB fois AH. Comme l’aire d’un rectangle : 4 fois 1,5, égale 6.',
      ],
    },
    {
      titre: 'Avec le cosinus de l’angle',
      texte: md`Dans le triangle $AHC$, rectangle en $H$, $AH = AC \times \cos\theta$. On obtient $\mathord{\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos\theta}$. Avec $\theta = 60^\circ$ : $\mathord{4 \times 3 \times \dfrac{1}{2} = 6}$.`,
      voix: [
        'Appelons thêta l’angle entre les deux vecteurs.',
        'Dans le triangle rectangle AHC, la longueur AH est égale à AC fois le cosinus de thêta.',
        'Le produit scalaire est donc égal à AB, fois AC, fois le cosinus de l’angle.',
        'Ici, l’angle mesure 60 degrés : 4 fois 3, fois un demi, on retrouve bien 6.',
      ],
    },
    {
      titre: 'Angle aigu : positif',
      texte: md`On fait tourner $\overrightarrow{AC}$. S’il a la même direction et le même sens que $\overrightarrow{AB}$, l’ombre est la plus longue : le produit scalaire est maximal, $\mathord{AB \times AC = 12}$. Tant que l’angle est **aigu**, il reste **positif**.`,
      voix: [
        'Faisons tourner le vecteur AC.',
        'S’il a la même direction et le même sens que AB, l’ombre est la plus longue possible. Le produit scalaire est maximal : il vaut 12.',
        'Quand l’angle grandit, l’ombre raccourcit. Mais tant que l’angle est aigu, le produit scalaire reste positif.',
      ],
    },
    {
      titre: 'Angle droit : zéro',
      texte: md`À $90^\circ$, $H$ arrive en $A$ : il n’y a plus d’ombre, et le produit scalaire est **nul**. C’est vrai dans les deux sens : deux vecteurs sont **orthogonaux** si et seulement si leur produit scalaire vaut $0$.`,
      voix: [
        'À 90 degrés, H arrive en A : il n’y a plus d’ombre du tout.',
        'Le produit scalaire est nul. Et c’est vrai dans les deux sens : s’il est nul, alors les vecteurs sont orthogonaux.',
      ],
    },
    {
      titre: 'Angle obtus : négatif',
      texte: md`Au-delà de $90^\circ$, $H$ passe de l’autre côté de $A$ : l’ombre part dans le sens contraire de $\overrightarrow{AB}$. Le produit scalaire est **négatif** et vaut $-AB \times AH$. À $120^\circ$ : $\mathord{-4 \times 1{,}5 = -6}$.`,
      voix: [
        'Si l’angle dépasse 90 degrés, H passe de l’autre côté de A.',
        'L’ombre part dans le sens contraire de AB. Le produit scalaire devient négatif.',
        'Il vaut moins AB fois AH. Ici, à 120 degrés, il vaut moins 6.',
      ],
    },
    {
      titre: 'Avec les coordonnées',
      texte: md`Dans un **repère orthonormé**, avec $\overrightarrow{AB}(4\,;\,1)$ et $\overrightarrow{AC}(1\,;\,3)$, on multiplie les abscisses entre elles, puis les ordonnées entre elles, et on ajoute : $\mathord{xx' + yy' = 4 \times 1 + 1 \times 3 = 7}$.`,
      voix: [
        'Dans un repère orthonormé, on peut aussi se servir des coordonnées.',
        'On multiplie les abscisses entre elles : 4 fois 1, ça fait 4.',
        'Puis les ordonnées entre elles : 1 fois 3, ça fait 3.',
        'On ajoute les deux résultats : le produit scalaire est égal à 7.',
      ],
    },
    {
      titre: 'Dans un triangle : Al-Kashi',
      texte: md`On dessine un carré sur chaque côté du triangle $ABC$. Le théorème d’**Al-Kashi** dit que $\mathord{BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB} \cdot \overrightarrow{AC}}$. À $60^\circ$, $\mathord{16 + 9 - 12 = 13}$. Si l’angle est droit, on retrouve **Pythagore** : $\mathord{16 + 9 = 25}$.`,
      voix: [
        'Relions B et C pour former un triangle. Et sur chaque côté, dessinons un carré.',
        'BC au carré est égal à AB au carré, plus AC au carré, moins 2 fois le produit scalaire. C’est le théorème d’Al-Kashi.',
        'Et si l’angle est droit, le produit scalaire est nul : on retrouve le théorème de Pythagore.',
      ],
    },
    {
      titre: 'Un vecteur normal',
      texte: md`Où placer $M$ pour que $\overrightarrow{AM} \cdot \vec{n} = 0$ ? Partout où $\overrightarrow{AM}$ est orthogonal à $\vec{n}$. Ces points forment une droite qui passe par $A$ : on dit que $\vec{n}$ est un **vecteur normal** à cette droite.`,
      voix: [
        'Dernière idée. On fixe un vecteur n, au point A.',
        'Où placer un point M pour que le produit scalaire de AM et de n soit nul ?',
        'Il faut que AM soit orthogonal à n. Tous ces points M forment une droite.',
        'On dit que n est un vecteur normal à cette droite. À ton tour, maintenant : déplace le point C !',
      ],
    },
    {
      titre: 'À toi de jouer',
      texte: md`Fais glisser le point $C$, ou utilise les curseurs. Regarde l’ombre $AH$, le rectangle et le signe du produit scalaire. Cherche une position où il vaut $0$, puis une autre où il vaut $6$.`,
      voix: [],
      libre: true,
    },
  ],
};
