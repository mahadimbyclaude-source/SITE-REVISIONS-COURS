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

  $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(1\,;\,1\,;\,0)$, $D(0\,;\,1\,;\,0)$, $E(0\,;\,0\,;\,1)$, $F(1\,;\,0\,;\,1)$, $G(1\,;\,1\,;\,1)$, $H(0\,;\,1\,;\,1)$. Par exemple $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$, d’où $C(1\,;\,1\,;\,0)$.

  > **2. Démarche.** Chaque point est le milieu d’un segment dont on connaît les extrémités : on fait la moyenne des coordonnées.

  1. $I$ milieu de $[EG]$ : $I\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,1\right)$.
  2. $J$ milieu de $[BG]$ : $J\left(1\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.
  3. $K$ milieu de $[CD]$ : $K\left(\dfrac{1}{2}\,;\,1\,;\,0\right)$.
  4. $\Omega$ milieu de $[AG]$ : $\Omega\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  > **3. Démarche.** Coordonnées « extrémité moins origine », puis formule de la norme (le repère est orthonormé).

  $\overrightarrow{IJ}\left(1 - \dfrac{1}{2}\,;\,\dfrac{1}{2} - \dfrac{1}{2}\,;\,\dfrac{1}{2} - 1\right)$, soit $\overrightarrow{IJ}\left(\dfrac{1}{2}\,;\,0\,;\,-\dfrac{1}{2}\right)$. Donc

  $$
  IJ = \sqrt{\frac{1}{4} + 0 + \frac{1}{4}} = \sqrt{\frac{1}{2}} = \frac{\sqrt{2}}{2}.
  $$

  > **4. Démarche.** On calcule le milieu de chaque segment et on vérifie qu’on retrouve les coordonnées de $\Omega$.

  - Milieu de $[EC]$ : $\left(\dfrac{0 + 1}{2}\,;\,\dfrac{0 + 1}{2}\,;\,\dfrac{1 + 0}{2}\right) = \left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ : c’est $\Omega$.
  - $K'$ est le milieu de $[AC]$ : $K'\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right)$. Le milieu de $[IK']$ est $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ : c’est encore $\Omega$.

  **À retenir.** Dans le repère $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$ d’un cube, les coordonnées des sommets sont des $0$ et des $1$. Les milieux et les centres de faces s’obtiennent en faisant la moyenne des coordonnées, et les longueurs avec $\sqrt{x^2 + y^2 + z^2}$ car le repère est orthonormé.
---
