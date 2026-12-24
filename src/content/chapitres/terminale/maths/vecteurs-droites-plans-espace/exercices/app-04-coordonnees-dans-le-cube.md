---
titre: Coordonnées dans un cube
type: application
notion: Bases et repères
difficulte: Facile
ordre: 4

enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.). On se place dans le repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$.

  1. Donner les coordonnées des huit sommets du cube.
  2. Donner les coordonnées des points suivants :
     1. $I$, centre de la face $EFGH$ ;
     2. $J$, centre de la face $BCGF$ ;
     3. $K$, milieu de l’arête $[CD]$ ;
     4. $\Omega$, centre du cube (milieu de la grande diagonale $[AG]$).
  3. Calculer les coordonnées du vecteur $\overrightarrow{IJ}$, puis la longueur $IJ$.
  4. Montrer que $\Omega$ est aussi le milieu de $[EC]$ et de $[IK']$, où $K'$ est le centre de la face $ABCD$.

indices:
  - |
    $M(x\,;\,y\,;\,z)$ signifie $\overrightarrow{AM} = x\overrightarrow{AB} + y\overrightarrow{AD} + z\overrightarrow{AE}$ : $x$ compte les déplacements « vers $B$ », $y$ « vers $D$ » et $z$ « vers le haut ». Par exemple $G(1\,;\,1\,;\,1)$.
  - |
    Le centre d’une face carrée est le milieu de l’une de ses diagonales : $I$ est le milieu de $[EG]$, $J$ celui de $[BG]$. Le repère est orthonormé, donc $IJ = \sqrt{x^2 + y^2 + z^2}$ avec les coordonnées de $\overrightarrow{IJ}$.

correction: |
  > **1. Démarche.** On écrit $\overrightarrow{AM}$ comme combinaison des trois arêtes issues de $A$ ; les coefficients sont les coordonnées.

  **Étape 1 : un exemple.** $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD} = 1\,\overrightarrow{AB} + 1\,\overrightarrow{AD} + 0\,\overrightarrow{AE}$, donc $C(1\,;\,1\,;\,0)$. De même, $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$ donne $G(1\,;\,1\,;\,1)$.

  **Étape 2 : tous les sommets.**

  | Face du bas | Face du haut |
  | --- | --- |
  | $A(0\,;\,0\,;\,0)$ | $E(0\,;\,0\,;\,1)$ |
  | $B(1\,;\,0\,;\,0)$ | $F(1\,;\,0\,;\,1)$ |
  | $C(1\,;\,1\,;\,0)$ | $G(1\,;\,1\,;\,1)$ |
  | $D(0\,;\,1\,;\,0)$ | $H(0\,;\,1\,;\,1)$ |

  *Remarque :* un sommet du haut a les mêmes deux premières coordonnées que le sommet situé en dessous de lui.

  > **2. Démarche.** Chaque point est le milieu d’un segment dont on connaît les extrémités : on fait la moyenne des coordonnées.

  **2.a.** $I$ est le milieu de la diagonale $[EG]$, avec $E(0\,;\,0\,;\,1)$ et $G(1\,;\,1\,;\,1)$ :

  $$
  I\left(\frac{0 + 1}{2}\,;\,\frac{0 + 1}{2}\,;\,\frac{1 + 1}{2}\right), \qquad \text{soit } I\left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,1\right).
  $$

  **2.b.** $J$ est le milieu de la diagonale $[BG]$, avec $B(1\,;\,0\,;\,0)$ et $G(1\,;\,1\,;\,1)$ : $J\left(1\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  **2.c.** $K$ est le milieu de $[CD]$, avec $C(1\,;\,1\,;\,0)$ et $D(0\,;\,1\,;\,0)$ : $K\left(\dfrac{1}{2}\,;\,1\,;\,0\right)$.

  **2.d.** $\Omega$ est le milieu de $[AG]$, avec $A(0\,;\,0\,;\,0)$ et $G(1\,;\,1\,;\,1)$ : $\Omega\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  > **3. Démarche.** Coordonnées « extrémité moins origine », puis formule de la norme (le repère est orthonormé).

  **Étape 1 : coordonnées du vecteur.**

  $$
  \overrightarrow{IJ}\left(1 - \frac{1}{2}\,;\,\frac{1}{2} - \frac{1}{2}\,;\,\frac{1}{2} - 1\right), \qquad \text{soit } \overrightarrow{IJ}\left(\frac{1}{2}\,;\,0\,;\,-\frac{1}{2}\right).
  $$

  **Étape 2 : longueur.** Le repère est orthonormé :

  $$
  \begin{aligned}
  IJ &= \sqrt{\left(\frac{1}{2}\right)^2 + 0^2 + \left(-\frac{1}{2}\right)^2} \\
  &= \sqrt{\frac{1}{4} + \frac{1}{4}} \\
  &= \sqrt{\frac{1}{2}} \\
  &= \frac{\sqrt{2}}{2}.
  \end{aligned}
  $$

  > **4. Démarche.** On calcule le milieu de chaque segment et on vérifie qu’on retrouve les coordonnées de $\Omega$.

  **Étape 1 : milieu de $[EC]$.** Avec $E(0\,;\,0\,;\,1)$ et $C(1\,;\,1\,;\,0)$ :

  $$
  \left(\frac{0 + 1}{2}\,;\,\frac{0 + 1}{2}\,;\,\frac{1 + 0}{2}\right) = \left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,\frac{1}{2}\right).
  $$

  Ce sont les coordonnées de $\Omega$.

  **Étape 2 : milieu de $[IK']$.** $K'$ est le milieu de $[AC]$, donc $K'\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right)$. Avec $I\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,1\right)$, le milieu de $[IK']$ a pour coordonnées $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  **Conclusion.** $\Omega$ est le milieu de $[EC]$ et de $[IK']$.

  **À retenir.** Dans le repère $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$ d’un cube, les coordonnées des sommets sont des $0$ et des $1$. Les milieux et les centres de faces s’obtiennent en faisant la moyenne des coordonnées, et les longueurs avec $\sqrt{x^2 + y^2 + z^2}$ car le repère est orthonormé.
---
