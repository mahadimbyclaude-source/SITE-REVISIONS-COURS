---
titre: Points coplanaires ou non
type: application
notion: Plans et coplanarité
difficulte: Moyen
ordre: 3

enonce: |
  1. $ABCD$ est un tétraèdre ; $I$, $J$, $K$, $L$ sont les milieux respectifs de $[AB]$, $[CD]$, $[AC]$ et $[BD]$.
     1. Montrer que $\overrightarrow{IK} = \dfrac{1}{2}\overrightarrow{BC}$ et $\overrightarrow{LJ} = \dfrac{1}{2}\overrightarrow{BC}$.
     2. En déduire que les points $I$, $K$, $J$, $L$ sont coplanaires, et préciser la nature du quadrilatère $IKJL$.
  2. $ABCDEFGH$ est un cube (face du bas $ABCD$, $E$ au-dessus de $A$, etc.).
     1. Montrer que les points $B$, $D$, $H$, $F$ sont coplanaires.
     2. Exprimer $\overrightarrow{DB}$, $\overrightarrow{DG}$ et $\overrightarrow{DE}$ en fonction de $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$.
     3. Les points $D$, $B$, $G$, $E$ sont-ils coplanaires ? On rappelle que $\left(\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$ est une base : la décomposition d’un vecteur dans cette base est unique.

indices:
  - |
    Question 1.a : c’est le théorème des milieux, dans le triangle $ABC$ puis dans le triangle $BCD$. Un quadrilatère $MNPQ$ tel que $\overrightarrow{MN} = \overrightarrow{QP}$ est un parallélogramme, donc plan.
  - |
    Question 2.c : suppose qu’il existe $a$ et $b$ tels que $\overrightarrow{DE} = a\overrightarrow{DB} + b\overrightarrow{DG}$, remplace par les expressions de la question 2.b et identifie les coefficients de $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$.

correction: |
  > **1.a. Démarche.** On décompose avec la relation de Chasles en passant par les sommets, en utilisant le fait que $I$, $K$, $L$, $J$ sont des milieux.

  $\overrightarrow{IK} = \overrightarrow{IA} + \overrightarrow{AK} = \dfrac{1}{2}\overrightarrow{BA} + \dfrac{1}{2}\overrightarrow{AC} = \dfrac{1}{2}\left(\overrightarrow{BA} + \overrightarrow{AC}\right) = \dfrac{1}{2}\overrightarrow{BC}$.

  De même, $\overrightarrow{LJ} = \overrightarrow{LD} + \overrightarrow{DJ} = \dfrac{1}{2}\overrightarrow{BD} + \dfrac{1}{2}\overrightarrow{DC} = \dfrac{1}{2}\overrightarrow{BC}$.

  > **1.b. Démarche.** Deux vecteurs égaux forment, avec leurs extrémités, un parallélogramme : c’est une figure plane.

  $\overrightarrow{IK} = \overrightarrow{LJ}$, donc $IKJL$ est un parallélogramme (les points ne sont pas alignés, car $I$ n’est pas sur la droite $(LJ)$, qui est dans le plan $(BCD)$). Ses quatre sommets sont donc coplanaires.

  > **2.a. Démarche.** On cherche deux vecteurs égaux parmi les arêtes.

  $\overrightarrow{BF} = \overrightarrow{AE} = \overrightarrow{DH}$, donc $BFHD$ est un parallélogramme (c’est même un rectangle) : $B$, $D$, $H$, $F$ sont coplanaires.

  > **2.b. Démarche.** Chasles, puis les égalités de vecteurs lues sur les faces carrées.

  - $\overrightarrow{DB} = \overrightarrow{DA} + \overrightarrow{AB} = \overrightarrow{AB} - \overrightarrow{AD}$.
  - $\overrightarrow{DG} = \overrightarrow{DC} + \overrightarrow{CG} = \overrightarrow{AB} + \overrightarrow{AE}$.
  - $\overrightarrow{DE} = \overrightarrow{DA} + \overrightarrow{AE} = -\overrightarrow{AD} + \overrightarrow{AE}$.

  > **2.c. Démarche.** $D$, $B$, $G$, $E$ sont coplanaires si et seulement si $\overrightarrow{DE}$ est une combinaison linéaire de $\overrightarrow{DB}$ et $\overrightarrow{DG}$ (qui ne sont pas colinéaires). On suppose que c’est le cas et on cherche une contradiction, grâce à l’unicité de la décomposition dans la base.

  Supposons $\overrightarrow{DE} = a\overrightarrow{DB} + b\overrightarrow{DG}$. Alors

  $$
  -\overrightarrow{AD} + \overrightarrow{AE} = a\left(\overrightarrow{AB} - \overrightarrow{AD}\right) + b\left(\overrightarrow{AB} + \overrightarrow{AE}\right) = (a + b)\overrightarrow{AB} - a\overrightarrow{AD} + b\overrightarrow{AE}.
  $$

  Par unicité de la décomposition, on identifie les coefficients de $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$, ce qui donne un système :

  $$
  \begin{cases} a + b = 0 \\ -a = -1 \\ b = 1 \end{cases}
  \iff
  \begin{cases} a + b = 0 \\ a = 1 \\ b = 1 \end{cases}
  $$

  Les deux dernières équations imposent $a = 1$ et $b = 1$, mais alors $a + b = 2 \neq 0$ : la première n’est pas vérifiée, le système n’a pas de solution. C’est une contradiction. Les points $D$, $B$, $G$, $E$ ne sont **pas** coplanaires : ils forment un tétraèdre.

  **À retenir.** Pour montrer que quatre points sont coplanaires, on peut trouver deux vecteurs égaux (parallélogramme) ou écrire l’un des vecteurs comme combinaison linéaire de deux autres. Pour montrer qu’ils ne le sont pas, on suppose une telle écriture et on aboutit à une contradiction en identifiant les coefficients dans une base.
---
