// Animation « Droites et plans de l'espace, pas à pas » : textes des étapes. Dessin : scene.ts.
// L'ordre des étapes et des phrases est utilisé par la scène : garder les deux d'accord.
// Après un changement dans « voix », refaire l'enregistrement : npm run voix -- droites-plans-espace
import type { Animation } from '../types';
import enregistrement from './voix.json';

const md = String.raw;

export const droitesPlansEspace: Animation = {
  slug: 'droites-plans-espace',
  titre: 'Droites et plans de l’espace, pas à pas',
  accroche:
    'Un cube que l’on fait tourner pour voir ce qu’un dessin à plat cache : droites, plans, vecteur normal, équation d’un plan et projeté orthogonal.',
  figure:
    'Cube ABCDEFGH qui tourne dans l’espace. On y voit apparaître un repère, la droite (AG), le plan (BDE), un vecteur normal à ce plan et le projeté orthogonal K du point G.',
  chapitres: ['terminale/maths/vecteurs-droites-plans-espace', 'terminale/maths/orthogonalite-espace'],
  enregistrement,
  etapes: [
    {
      titre: 'Une figure en relief',
      texte: md`Vu exactement de face, le cube $ABCDEFGH$ ressemble à un carré. Quand il tourne, sa profondeur apparaît. Les arêtes cachées sont en **pointillés**. Tu peux tourner la figure à tout moment, en la faisant glisser.`,
      voix: [
        'Regarde ce cube. Il est juste en face de nous : on dirait un simple carré.',
        'Faisons tourner la figure : la profondeur apparaît. Les arêtes cachées sont en pointillés.',
        'Toi aussi, tu peux tourner la figure à tout moment : il suffit de la faire glisser.',
      ],
    },
    {
      titre: 'Trois vecteurs pour se repérer',
      texte: md`On part de $A$, avec les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$. Ils ne sont pas coplanaires : c’est une **base** de l’espace. Comme $\mathord{\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}}$, on a $G(1\,;\,1\,;\,1)$.`,
      voix: [
        'On part du point A, avec trois vecteurs : AB, AD et AE.',
        'Ils ne sont pas dans un même plan. C’est une base de l’espace.',
        'Pour aller de A à G, on avance de AB, puis de AD, puis on monte de AE.',
        'Les coordonnées de G sont donc 1, 1 et 1.',
      ],
    },
    {
      titre: 'Une droite : un point, un vecteur',
      texte: md`La droite passant par $A$ et de **vecteur directeur** $\vec{u}$ est l’ensemble des points $M$ tels que $\mathord{\overrightarrow{AM} = t\,\vec{u}}$, où $t$ est un réel. Ici, $\vec{u} = \overrightarrow{AG}$ : c’est la droite $(AG)$.`,
      voix: [
        'Pour définir une droite, il suffit d’un point, A, et d’un vecteur directeur, u.',
        'On part de A, et on avance de t fois u. On arrive au point M.',
        'Quand t augmente, M avance. Quand t est négatif, M recule. Il parcourt ainsi toute la droite.',
      ],
    },
    {
      titre: 'Un plan : un point, deux vecteurs',
      texte: md`Pour un plan, il faut un point et **deux** vecteurs non colinéaires. Les points $M$ tels que $\mathord{\overrightarrow{BM} = x\,\vec{u} + y\,\vec{v}}$ remplissent tout le plan. Ici, $\vec{u} = \overrightarrow{BD}$ et $\vec{v} = \overrightarrow{BE}$ : c’est le plan $(BDE)$.`,
      voix: [
        'Pour définir un plan, il faut un point, B, et deux vecteurs, u et v.',
        'En avançant un peu selon u, et un peu selon v, le point M atteint n’importe quel endroit du plan.',
        'Mais si u et v ont la même direction, M reste sur une droite. Il faut donc deux vecteurs non colinéaires.',
      ],
    },
    {
      titre: 'Deux droites qui ne se croisent pas',
      texte: md`De face, les droites $(AB)$ et $(CG)$ ont l’air de se couper. En tournant, on voit que $(CG)$ passe **derrière** $(AB)$. Elles n’ont aucun point commun, et pourtant elles ne sont pas parallèles : elles sont **non coplanaires**.`,
      voix: [
        'Regarde les droites AB et CG. De face, elles ont l’air de se couper.',
        'Mais si on tourne, on voit que CG passe derrière AB. Elles ne se touchent pas.',
        'Pourtant, elles ne sont pas parallèles. On dit qu’elles sont non coplanaires : aucun plan ne les contient toutes les deux.',
      ],
    },
    {
      titre: 'Un vecteur normal au plan',
      texte: md`La droite $(AG)$ est orthogonale à $(BD)$ et à $(BE)$, deux droites **sécantes** du plan $(BDE)$. Cela suffit : elle est orthogonale à toutes les droites du plan. Le vecteur $\vec{n} = \overrightarrow{AG}$ est un **vecteur normal** à ce plan.`,
      voix: [
        'Revenons au plan BDE, et traçons la grande diagonale AG.',
        'Elle est orthogonale à BD, et aussi à BE. Ce sont deux droites sécantes du plan.',
        'Cela suffit : elle est orthogonale à toutes les droites du plan. De profil, on le voit bien.',
        'On dit que n est un vecteur normal au plan.',
      ],
    },
    {
      titre: 'L’équation du plan',
      texte: md`Un point $M(x\,;\,y\,;\,z)$ est dans le plan $(BDE)$ quand $\overrightarrow{BM} \cdot \vec{n} = 0$. Avec $B(1\,;\,0\,;\,0)$ et $\vec{n}(1\,;\,1\,;\,1)$, on obtient $\mathord{x + y + z - 1 = 0}$ : c’est une **équation cartésienne** du plan.`,
      voix: [
        'Un point M est dans le plan quand le vecteur BM est orthogonal à n : leur produit scalaire est nul.',
        'Avec les coordonnées, on trouve : x plus y plus z, moins 1, égale zéro. C’est une équation du plan.',
        'Si M quitte le plan, le résultat n’est plus nul.',
      ],
    },
    {
      titre: 'Le chemin le plus court',
      texte: md`En suivant la direction de $\vec{n}$ depuis $G$, on arrive au point $K$ : c’est le **projeté orthogonal** de $G$ sur le plan. C’est le point du plan le plus proche de $G$ : si $N$ est un autre point du plan, $GN > GK$. La longueur $GK$ est la **distance** de $G$ au plan.`,
      voix: [
        'Comment aller du point G jusqu’au plan par le chemin le plus court ?',
        'On suit la direction de n, jusqu’au point K. C’est le projeté orthogonal de G.',
        'Pour tout autre point N du plan, le chemin est plus long : c’est l’hypoténuse d’un triangle rectangle.',
        'La longueur GK est la distance du point G au plan. À ton tour, maintenant : tourne la figure !',
      ],
    },
    {
      titre: 'À toi de jouer',
      texte: md`Fais tourner la figure dans tous les sens. Déplace $M$ avec les trois curseurs, et cherche des positions où $\mathord{x + y + z - 1}$ vaut $0$ : le plan $(BDE)$ contient alors ce point. Touche un bouton pour afficher ou cacher une partie.`,
      voix: [],
      libre: true,
    },
  ],
};
