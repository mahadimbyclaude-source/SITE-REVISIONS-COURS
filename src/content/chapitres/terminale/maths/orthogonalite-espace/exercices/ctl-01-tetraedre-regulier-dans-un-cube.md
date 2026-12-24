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

  **Étape 1 : deux vecteurs du plan.** $C(1\,;\,1\,;\,0)$, $F(1\,;\,0\,;\,1)$ et $H(0\,;\,1\,;\,1)$, donc $\overrightarrow{CF}(0\,;\,-1\,;\,1)$ et $\overrightarrow{CH}(-1\,;\,0\,;\,1)$. Ils ne sont pas colinéaires : l’un a une première coordonnée nulle, l’autre non.

  **Étape 2 : produits scalaires.**

  $$
  \begin{aligned}
  \vec{n} \cdot \overrightarrow{CF} &= 0 - 1 + 1 = 0 \\
  \vec{n} \cdot \overrightarrow{CH} &= -1 + 0 + 1 = 0
  \end{aligned}
  $$

  $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(CFH)$ : il est normal à ce plan.

  **Étape 3 : équation.** Elle est de la forme $x + y + z + d = 0$. Avec $C$ : $1 + 1 + 0 + d = 0$, donc $d = -2$.

  **Conclusion.** Le plan $(CFH)$ a pour équation $x + y + z - 2 = 0$.

  *Vérification :* $F$ donne $1 + 0 + 1 - 2 = 0$ et $H$ donne $0 + 1 + 1 - 2 = 0$.

  > **2. Démarche.** La droite orthogonale au plan est dirigée par $\vec{n}$.

  $\Delta$ est orthogonale au plan $(CFH)$, donc dirigée par $\vec{n}(1\,;\,1\,;\,1)$. Elle passe par $A(0\,;\,0\,;\,0)$ :

  $$
  \Delta : \begin{cases} x = t \\ y = t \\ z = t \end{cases} \qquad (t \in \R).
  $$

  *Remarque :* pour $t = 1$, on obtient $G(1\,;\,1\,;\,1)$. $\Delta$ est la grande diagonale $(AG)$ du cube.

  > **3. Démarche.** $K$ est l’intersection de $\Delta$ et du plan. On compare ensuite avec la moyenne des coordonnées de $C$, $F$, $H$.

  **Étape 1 : coordonnées de $K$.** $K$ est le point commun à $\Delta$ et au plan $(CFH)$ :

  $$
  \begin{aligned}
  & \begin{cases} x = t \\ y = t \\ z = t \\ x + y + z - 2 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = t \\ y = t \\ z = t \\ 3t - 2 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} t = \dfrac{2}{3} \\ x = y = z = \dfrac{2}{3} \end{cases}
  \end{aligned}
  $$

  Donc $K\left(\dfrac{2}{3}\,;\,\dfrac{2}{3}\,;\,\dfrac{2}{3}\right)$.

  **Étape 2 : centre de gravité.** Ses coordonnées sont les moyennes de celles de $C$, $F$ et $H$ :

  $$
  \begin{aligned}
  & \left(\frac{1 + 1 + 0}{3}\,;\,\frac{1 + 0 + 1}{3}\,;\,\frac{0 + 1 + 1}{3}\right) \\
  =\ & \left(\frac{2}{3}\,;\,\frac{2}{3}\,;\,\frac{2}{3}\right).
  \end{aligned}
  $$

  **Conclusion.** $K$ est le centre de gravité du triangle $CFH$.

  > **4. Démarche.** Distance entre deux points dans un repère orthonormé.

  $\overrightarrow{AK}\left(\dfrac{2}{3}\,;\,\dfrac{2}{3}\,;\,\dfrac{2}{3}\right) = \dfrac{2}{3}\vec{n}$, donc :

  $$
  \begin{aligned}
  AK &= \frac{2}{3}\|\vec{n}\| \\
  &= \frac{2}{3}\sqrt{1 + 1 + 1} \\
  &= \frac{2\sqrt{3}}{3}.
  \end{aligned}
  $$

  **Conclusion.** $AK = \dfrac{2\sqrt{3}}{3} \approx 1{,}15$.

  > **5. Démarche.** Aire d’un triangle équilatéral, puis formule du volume avec la hauteur $AK$, qui est bien la hauteur issue de $A$ puisque $(AK)$ est orthogonale au plan $(CFH)$.

  **Étape 1 : aire de $CFH$.** C’est un triangle équilatéral de côté $\sqrt{2}$. Sa hauteur mesure $\dfrac{\sqrt{3}}{2} \times \sqrt{2}$, donc :

  $$
  \begin{aligned}
  \mathcal{B} &= \frac{1}{2} \times \sqrt{2} \times \frac{\sqrt{3}}{2} \times \sqrt{2} \\
  &= \frac{2\sqrt{3}}{4} \\
  &= \frac{\sqrt{3}}{2}.
  \end{aligned}
  $$

  **Étape 2 : volume.** $(AK)$ est orthogonale au plan $(CFH)$, donc $AK$ est la hauteur issue de $A$ :

  $$
  \begin{aligned}
  V &= \frac{1}{3} \times \mathcal{B} \times AK \\
  &= \frac{1}{3} \times \frac{\sqrt{3}}{2} \times \frac{2\sqrt{3}}{3} \\
  &= \frac{1}{3} \times \frac{2 \times 3}{6} \\
  &= \frac{1}{3}.
  \end{aligned}
  $$

  **Conclusion.** Le volume du tétraèdre $ACFH$ est $\dfrac{1}{3}$ : c’est le tiers du volume du cube.

  > **6. Démarche.** Volume du cube moins le volume des quatre coins.

  **Étape 1 : volume d’un coin.** Le coin $ABCF$ a pour base le triangle $ABC$, rectangle en $B$, d’aire $\dfrac{1 \times 1}{2} = \dfrac{1}{2}$. Sa hauteur est $BF = 1$, car l’arête $[BF]$ est orthogonale à la face du bas. Son volume est :

  $$
  \frac{1}{3} \times \frac{1}{2} \times 1 = \frac{1}{6}.
  $$

  **Étape 2 : volume restant.** Les quatre coins $ABCF$, $ACDH$, $AEFH$ et $CFGH$ ont le même volume. Le cube a pour volume $1$, donc :

  $$
  \begin{aligned}
  V &= 1 - 4 \times \frac{1}{6} \\
  &= 1 - \frac{2}{3} \\
  &= \frac{1}{3}.
  \end{aligned}
  $$

  **Conclusion.** On retrouve le résultat de la question 5.

  **À retenir.** Pour calculer la hauteur d’un tétraèdre, on projette orthogonalement le sommet sur le plan de la face opposée : droite dirigée par le vecteur normal, puis intersection avec le plan. La distance obtenue sert directement dans la formule du volume.
---
