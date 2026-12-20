---
titre: Le volume d’un tétraèdre régulier
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - orthogonalite-espace
  - vecteurs-droites-plans-espace
ordre: 1

enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.), muni du repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$. On admet que le tétraèdre $ACFH$ est régulier : ses six arêtes mesurent $\sqrt{2}$.

  On rappelle que le volume d’un tétraèdre est $V = \dfrac{1}{3} \times \mathcal{B} \times h$, où $\mathcal{B}$ est l’aire d’une face et $h$ la hauteur correspondante.

  1. Montrer que le vecteur $\vec{n}(1\,;\,1\,;\,1)$ est normal au plan $(CFH)$. En déduire une équation cartésienne de ce plan.
  2. Donner une représentation paramétrique de la droite $\Delta$ passant par $A$ et orthogonale au plan $(CFH)$.
  3. Déterminer les coordonnées du point $K$, projeté orthogonal de $A$ sur le plan $(CFH)$. Montrer que $K$ est le centre de gravité du triangle $CFH$.
  4. Calculer la distance $AK$.
  5. Calculer l’aire du triangle équilatéral $CFH$, puis le volume du tétraèdre $ACFH$.
  6. Retrouver ce volume autrement : le cube est formé du tétraèdre $ACFH$ et de quatre « coins » identiques, comme le tétraèdre $ABCF$. Calculer le volume d’un coin, et conclure.

indices:
  - |
    Question 1 : vérifie que $\vec{n}$ est orthogonal à $\overrightarrow{CF}$ et à $\overrightarrow{CH}$. Question 3 : remplace la représentation paramétrique de $\Delta$ dans l’équation du plan. Le centre de gravité d’un triangle a pour coordonnées la moyenne de celles des sommets.
  - |
    Question 5 : la hauteur d’un triangle équilatéral de côté $a$ mesure $\dfrac{\sqrt{3}}{2}a$. Question 6 : le coin $ABCF$ a pour base le triangle rectangle $ABC$ et pour hauteur $BF$.

correction: |
  > **1. Démarche.** Un vecteur est normal à un plan s’il est orthogonal à deux vecteurs directeurs non colinéaires de ce plan. On trouve ensuite la constante avec un point du plan.

  $C(1\,;\,1\,;\,0)$, $F(1\,;\,0\,;\,1)$, $H(0\,;\,1\,;\,1)$, donc $\overrightarrow{CF}(0\,;\,-1\,;\,1)$ et $\overrightarrow{CH}(-1\,;\,0\,;\,1)$, non colinéaires. On a $\vec{n} \cdot \overrightarrow{CF} = 0 - 1 + 1 = 0$ et $\vec{n} \cdot \overrightarrow{CH} = -1 + 0 + 1 = 0$ : $\vec{n}$ est normal au plan $(CFH)$.

  Une équation est donc $x + y + z + d = 0$ ; avec $C$ : $2 + d = 0$, soit $d = -2$. Le plan $(CFH)$ a pour équation $x + y + z - 2 = 0$ (on vérifie avec $F$ et $H$).

  > **2. Démarche.** La droite orthogonale au plan est dirigée par $\vec{n}$.

  $\Delta : x = t$, $y = t$, $z = t$ ($t \in \R$). C’est la grande diagonale $(AG)$ du cube.

  > **3. Démarche.** $K$ est l’intersection de $\Delta$ et du plan. On compare ensuite avec la moyenne des coordonnées de $C$, $F$, $H$.

  Les coordonnées de $K$ vérifient le système formé par la représentation de $\Delta$ et l’équation du plan. On remplace $x$, $y$, $z$ dans cette équation :

  $$
  \begin{cases} x = t \\ y = t \\ z = t \\ x + y + z - 2 = 0 \end{cases}
  \iff
  \begin{cases} x = t \\ y = t \\ z = t \\ 3t - 2 = 0 \end{cases}
  \iff
  \begin{cases} t = \dfrac{2}{3} \\ x = y = z = \dfrac{2}{3} \end{cases}
  $$

  Donc $K\left(\dfrac{2}{3}\,;\,\dfrac{2}{3}\,;\,\dfrac{2}{3}\right)$.

  Le centre de gravité de $CFH$ a pour coordonnées $\left(\dfrac{1 + 1 + 0}{3}\,;\,\dfrac{1 + 0 + 1}{3}\,;\,\dfrac{0 + 1 + 1}{3}\right) = \left(\dfrac{2}{3}\,;\,\dfrac{2}{3}\,;\,\dfrac{2}{3}\right)$ : c’est bien $K$.

  > **4. Démarche.** Distance entre deux points dans un repère orthonormé.

  $\overrightarrow{AK} = \dfrac{2}{3}\vec{n}$, donc $AK = \dfrac{2}{3}\|\vec{n}\| = \dfrac{2\sqrt{3}}{3}$.

  > **5. Démarche.** Aire d’un triangle équilatéral, puis formule du volume avec la hauteur $AK$, qui est bien la hauteur issue de $A$ puisque $(AK)$ est orthogonale au plan $(CFH)$.

  Le triangle $CFH$ a pour côté $a = \sqrt{2}$, donc pour hauteur $\dfrac{\sqrt{3}}{2}\sqrt{2}$ et pour aire

  $$
  \mathcal{B} = \frac{1}{2} \times \sqrt{2} \times \frac{\sqrt{3}}{2}\sqrt{2} = \frac{\sqrt{3}}{2}.
  $$

  Le volume vaut alors

  $$
  V = \frac{1}{3} \times \frac{\sqrt{3}}{2} \times \frac{2\sqrt{3}}{3} = \frac{1}{3} \times \frac{2 \times 3}{6} = \frac{1}{3}.
  $$

  > **6. Démarche.** Volume du cube moins le volume des quatre coins.

  Le coin $ABCF$ a pour base le triangle rectangle $ABC$, d’aire $\dfrac{1}{2}$, et pour hauteur $BF = 1$ (l’arête $[BF]$ est orthogonale à la face du bas). Son volume est $\dfrac{1}{3} \times \dfrac{1}{2} \times 1 = \dfrac{1}{6}$.

  Les quatre coins ($ABCF$, $ACDH$, $AEFH$ et $CFGH$) ont le même volume, donc $V = 1 - 4 \times \dfrac{1}{6} = \dfrac{1}{3}$ : on retrouve le résultat.

  **À retenir.** Pour calculer la hauteur d’un tétraèdre, on projette orthogonalement le sommet sur le plan de la face opposée : droite dirigée par le vecteur normal, puis intersection avec le plan. La distance obtenue sert directement dans la formule du volume.
---
