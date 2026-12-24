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

  **Étape 1 : vecteur $\overrightarrow{IK}$.** $I$ est le milieu de $[AB]$ et $K$ celui de $[AC]$ :

  $$
  \begin{aligned}
  \overrightarrow{IK} &= \overrightarrow{IA} + \overrightarrow{AK} \\
  &= \frac{1}{2}\overrightarrow{BA} + \frac{1}{2}\overrightarrow{AC} \\
  &= \frac{1}{2}\left(\overrightarrow{BA} + \overrightarrow{AC}\right) \\
  &= \frac{1}{2}\overrightarrow{BC}.
  \end{aligned}
  $$

  **Étape 2 : vecteur $\overrightarrow{LJ}$.** $L$ est le milieu de $[BD]$ et $J$ celui de $[CD]$ :

  $$
  \begin{aligned}
  \overrightarrow{LJ} &= \overrightarrow{LD} + \overrightarrow{DJ} \\
  &= \frac{1}{2}\overrightarrow{BD} + \frac{1}{2}\overrightarrow{DC} \\
  &= \frac{1}{2}\overrightarrow{BC}.
  \end{aligned}
  $$

  > **1.b. Démarche.** Deux vecteurs égaux forment, avec leurs extrémités, un parallélogramme : c’est une figure plane.

  **Étape 1 : égalité de vecteurs.** D’après la question 1.a, $\overrightarrow{IK} = \overrightarrow{LJ}$.

  **Étape 2 : les points ne sont pas alignés.** La droite $(LJ)$ est contenue dans le plan $(BCD)$. Le point $I$ n’est pas dans ce plan, car $I$ est sur la droite $(AB)$, qui ne coupe $(BCD)$ qu’en $B$, et $I \neq B$.

  **Conclusion.** $IKJL$ est un parallélogramme. C’est une figure plane : les points $I$, $K$, $J$, $L$ sont coplanaires.

  > **2.a. Démarche.** On cherche deux vecteurs égaux parmi les arêtes.

  **Étape 1 : arêtes verticales.** Dans le cube, $\overrightarrow{BF} = \overrightarrow{AE}$ et $\overrightarrow{DH} = \overrightarrow{AE}$, donc $\overrightarrow{BF} = \overrightarrow{DH}$.

  **Conclusion.** $BFHD$ est un parallélogramme (c’est même un rectangle) : les points $B$, $D$, $H$, $F$ sont coplanaires.

  > **2.b. Démarche.** Chasles, puis les égalités de vecteurs lues sur les faces carrées.

  $$
  \begin{aligned}
  \overrightarrow{DB} &= \overrightarrow{DA} + \overrightarrow{AB} = \overrightarrow{AB} - \overrightarrow{AD} \\
  \overrightarrow{DG} &= \overrightarrow{DC} + \overrightarrow{CG} = \overrightarrow{AB} + \overrightarrow{AE} \\
  \overrightarrow{DE} &= \overrightarrow{DA} + \overrightarrow{AE} = -\overrightarrow{AD} + \overrightarrow{AE}
  \end{aligned}
  $$

  On a utilisé $\overrightarrow{DC} = \overrightarrow{AB}$ et $\overrightarrow{CG} = \overrightarrow{AE}$, lues sur les faces du cube.

  > **2.c. Démarche.** $D$, $B$, $G$, $E$ sont coplanaires si et seulement si $\overrightarrow{DE}$ est une combinaison linéaire de $\overrightarrow{DB}$ et $\overrightarrow{DG}$ (qui ne sont pas colinéaires). On suppose que c’est le cas et on cherche une contradiction, grâce à l’unicité de la décomposition dans la base.

  **Étape 1 : supposition.** On suppose qu’il existe deux réels $a$ et $b$ tels que $\overrightarrow{DE} = a\overrightarrow{DB} + b\overrightarrow{DG}$. Avec la question 2.b :

  $$
  \begin{aligned}
  -\overrightarrow{AD} + \overrightarrow{AE} &= a\left(\overrightarrow{AB} - \overrightarrow{AD}\right) + b\left(\overrightarrow{AB} + \overrightarrow{AE}\right) \\
  &= (a + b)\overrightarrow{AB} - a\overrightarrow{AD} + b\overrightarrow{AE}.
  \end{aligned}
  $$

  **Étape 2 : identification.** La décomposition dans la base $\left(\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$ est unique. On identifie les coefficients :

  $$
  \begin{cases} a + b = 0 \\ -a = -1 \\ b = 1 \end{cases}
  \iff
  \begin{cases} a + b = 0 \\ a = 1 \\ b = 1 \end{cases}
  $$

  **Étape 3 : contradiction.** Les deux dernières équations donnent $a + b = 2$, et la première demande $a + b = 0$ : le système n’a pas de solution.

  **Conclusion.** Les points $D$, $B$, $G$, $E$ ne sont **pas** coplanaires : ils forment un tétraèdre.

  **À retenir.** Pour montrer que quatre points sont coplanaires, on peut trouver deux vecteurs égaux (parallélogramme) ou écrire l’un des vecteurs comme combinaison linéaire de deux autres. Pour montrer qu’ils ne le sont pas, on suppose une telle écriture et on aboutit à une contradiction en identifiant les coefficients dans une base.
---
