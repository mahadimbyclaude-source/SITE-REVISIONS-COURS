// Animation « Le cercle trigonométrique, pas à pas » : textes des étapes. Dessin : scene.ts.
// L'ordre des étapes et des phrases est utilisé par la scène : garder les deux d'accord.
// Après un changement dans « voix », refaire l'enregistrement : npm run voix -- cercle-trigonometrique
import type { Animation } from '../types';
import enregistrement from './voix.json';

const md = String.raw;

export const cercleTrigonometrique: Animation = {
  slug: 'cercle-trigonometrique',
  titre: 'Le cercle trigonométrique, pas à pas',
  accroche:
    'D’où viennent le cosinus, le sinus et la tangente, et ce que mesurent la cotangente, la sécante et la cosécante : six longueurs sur une seule figure.',
  figure:
    'Cercle trigonométrique de centre O et de rayon 1. Un point M tourne sur le cercle ; les longueurs cosinus, sinus, tangente, cotangente, sécante et cosécante apparaissent une par une, chacune avec sa couleur.',
  chapitres: ['premiere/maths/trigonometrie', 'terminale/maths/sinus-cosinus'],
  enregistrement,
  etapes: [
    {
      titre: 'Un cercle de rayon 1',
      texte: md`On part d’un repère orthonormé. Le **cercle trigonométrique** a pour centre $O$ et pour rayon $1$. On le parcourt dans le **sens direct**, l’inverse des aiguilles d’une montre, en partant du point $I$.`,
      voix: [
        'Pour commencer, on prend un repère orthonormé.',
        'On trace un cercle de centre O et de rayon 1. C’est le cercle trigonométrique.',
        'On part du point I, et on tourne toujours dans le sens direct : l’inverse des aiguilles d’une montre.',
      ],
    },
    {
      titre: 'Un nombre x devient un point M',
      texte: md`On pose une droite graduée contre le cercle, en $I$, et on l’**enroule** autour. Le réel $x$ tombe sur un point $M$. L’arc qui va de $I$ à $M$ a donc pour longueur $x$ : c’est l’angle, en **radians**.`,
      voix: [
        'Maintenant, on pose une droite graduée contre le cercle, au point I.',
        'Et on l’enroule autour, comme un fil sur une bobine.',
        'Le nombre x tombe alors sur un point du cercle. On l’appelle M.',
        'L’arc qui va de I à M a donc pour longueur x. Et c’est aussi l’angle, en radians.',
      ],
    },
    {
      titre: 'Le cosinus',
      texte: md`On descend de $M$ jusqu’à l’axe horizontal. Le point où l’on arrive donne l’**abscisse** de $M$ : c’est le **cosinus** de $x$, noté $\cos x$. Si $M$ se déplace, il change avec lui.`,
      voix: [
        'Depuis M, on descend tout droit jusqu’à l’axe horizontal.',
        'Là, on lit l’abscisse de M. C’est le cosinus de x.',
        'Et si M se déplace, le cosinus change avec lui.',
      ],
    },
    {
      titre: 'Le sinus',
      texte: md`On va de $M$ jusqu’à l’axe vertical. La hauteur obtenue est l’**ordonnée** de $M$ : c’est le **sinus** de $x$, noté $\sin x$. Le point $M$ a donc pour coordonnées $(\cos x\,;\,\sin x)$.`,
      voix: [
        'Cette fois, on part de M vers l’axe vertical.',
        'On lit la hauteur de M, son ordonnée. C’est le sinus de x.',
        'Quand M monte, le sinus augmente. Quand M descend, il diminue.',
        'Le point M a donc deux coordonnées : d’abord le cosinus, puis le sinus.',
      ],
    },
    {
      titre: 'Un tour complet : les signes',
      texte: md`$M$ fait le tour du cercle. Le cosinus est positif à droite et négatif à gauche. Le sinus est positif en haut et négatif en bas. Après un tour, c’est-à-dire $2\pi$, on retrouve les mêmes valeurs.`,
      voix: [
        'Faisons faire un tour complet à M.',
        'À droite, le cosinus est positif.',
        'À gauche, il est négatif.',
        'En haut, le sinus est positif.',
        'En bas, il est négatif.',
        'Et après un tour, c’est-à-dire deux pi, on retrouve exactement les mêmes valeurs.',
      ],
    },
    {
      titre: 'Un triangle rectangle caché',
      texte: md`On glisse le sinus contre $M$. Un triangle rectangle apparaît, et son hypoténuse est un rayon : elle mesure $1$. Le théorème de Pythagore donne $\mathord{\cos^2 x + \sin^2 x = 1}$. $M$ peut tourner, le total ne bouge pas.`,
      voix: [
        'On glisse le sinus contre M, et un triangle rectangle apparaît.',
        'Son hypoténuse est un rayon du cercle : elle mesure 1.',
        'Le théorème de Pythagore donne donc : cosinus carré de x, plus sinus carré de x, égale 1.',
        'Et c’est toujours vrai. M peut tourner, le total ne bouge pas.',
      ],
    },
    {
      titre: 'La tangente',
      texte: md`On trace la droite qui **touche** le cercle en $I$ (en latin, « tangere » veut dire toucher). La droite $(OM)$ la coupe en $T$ : la hauteur de $T$ est la **tangente** de $x$. Avec le théorème de Thalès dans les deux triangles colorés, $\mathord{\tan x = \dfrac{\sin x}{\cos x}}$.`,
      voix: [
        'On trace la droite qui touche le cercle au point I.',
        'Toucher, en latin, se dit tangere. D’où le mot tangente.',
        'On prolonge OM jusqu’à cette droite, et on arrive en T.',
        'La hauteur de T, c’est la tangente de x.',
        'Les deux triangles colorés ont la même forme. D’après le théorème de Thalès, la tangente est donc égale au sinus divisé par le cosinus.',
      ],
    },
    {
      titre: 'Quand la tangente s’envole',
      texte: md`Si $M$ monte vers le haut du cercle, $T$ monte aussi loin que l’on veut. Pour $\mathord{x = \dfrac{\pi}{2}}$, la droite $(OM)$ est verticale et ne coupe plus la droite tangente : $\cos x = 0$, et la tangente **n’est pas définie**.`,
      voix: [
        'Que se passe-t-il quand M monte vers le haut du cercle ?',
        'Le point T s’envole, aussi loin que l’on veut !',
        'Et pour x égale pi sur 2, la droite OM est verticale. Elle ne coupe plus la droite tangente.',
        'Le cosinus vaut zéro, et la tangente n’est pas définie.',
      ],
    },
    {
      titre: 'La cotangente',
      texte: md`Même idée avec la droite qui touche le cercle tout en haut, en $J$. La droite $(OM)$ la coupe en $K$. L’abscisse de $K$ est la **cotangente** de $x$ : $\mathord{\cot x = \dfrac{\cos x}{\sin x}}$.`,
      voix: [
        'Même idée, avec la droite qui touche le cercle tout en haut, au point J.',
        'La droite OM la coupe au point K.',
        'L’abscisse de K, c’est la cotangente de x.',
        'Elle est égale au cosinus divisé par le sinus.',
      ],
      horsProgramme: true,
    },
    {
      titre: 'La sécante',
      texte: md`La droite $(OM)$ **coupe** le cercle (en latin, « secare » veut dire couper). Ici, la **sécante** de $x$ est la longueur $OT$. Dans le triangle rectangle $OIT$, $\cos x = \dfrac{OI}{OT} = \dfrac{1}{OT}$, donc $\mathord{\sec x = \dfrac{1}{\cos x}}$.`,
      voix: [
        'La droite OM coupe le cercle. Et couper, en latin, se dit secare.',
        'Ici, la sécante de x, c’est la longueur OT.',
        'Dans le triangle rectangle OIT, le cosinus est égal à 1 sur OT.',
        'Donc la sécante, c’est l’inverse du cosinus.',
      ],
      horsProgramme: true,
    },
    {
      titre: 'La cosécante',
      texte: md`Sur la même droite, on va maintenant jusqu’à $K$. Ici, la **cosécante** de $x$ est la longueur $OK$. Dans le triangle rectangle $OJK$, $\sin x = \dfrac{OJ}{OK} = \dfrac{1}{OK}$, donc $\mathord{\csc x = \dfrac{1}{\sin x}}$.`,
      voix: [
        'Sur la même droite, on s’arrête cette fois au point K.',
        'Ici, la cosécante de x, c’est la longueur OK.',
        'Dans le triangle rectangle OJK, le sinus est égal à 1 sur OK.',
        'Donc la cosécante, c’est l’inverse du sinus.',
      ],
      horsProgramme: true,
    },
    {
      titre: 'Pourquoi « co » ?',
      texte: md`« Co » vient de **complémentaire**. La symétrie par rapport à la droite d’équation $y = x$ envoie $M$ sur $M'$, associé à $\mathord{\dfrac{\pi}{2} - x}$. Le sinus de l’un est le **co**sinus de l’autre, la tangente devient la **co**tangente, et la sécante devient la **co**sécante.`,
      voix: [
        'Et pourquoi ce petit « co » ? Il vient du mot complémentaire.',
        'Avec la symétrie par rapport à la droite y égale x, M devient M prime. Son angle est pi sur 2 moins x.',
        'Le sinus de l’un est le cosinus de l’autre.',
        'La tangente devient la cotangente.',
        'Et la sécante devient la cosécante.',
        'Tu connais maintenant les six longueurs. À ton tour : fais tourner M sur le cercle !',
      ],
      horsProgramme: true,
    },
    {
      titre: 'À toi de jouer',
      texte: md`Fais glisser le point $M$ sur le cercle, ou utilise le curseur, et regarde les six valeurs changer. Une valeur est négative quand sa longueur part dans l’autre sens. Touche une valeur pour afficher ou cacher sa longueur sur la figure.`,
      voix: [],
      libre: true,
    },
  ],
};
