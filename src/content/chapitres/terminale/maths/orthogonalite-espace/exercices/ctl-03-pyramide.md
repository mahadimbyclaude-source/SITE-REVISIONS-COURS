---
titre: Une pyramide à base carrée
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - orthogonalite-espace
  - vecteurs-droites-plans-espace
ordre: 3

enonce: |
  L’espace est muni d’un repère orthonormé $\left(O\,;\,\vec{\imath},\vec{\jmath},\vec{k}\right)$ d’unité $1$ cm. On considère la pyramide $SABCD$ de sommets

  $$
  A(2\,;\,-2\,;\,0), \quad B(2\,;\,2\,;\,0), \quad C(-2\,;\,2\,;\,0), \quad D(-2\,;\,-2\,;\,0), \quad S(0\,;\,0\,;\,6).
  $$

  1. Montrer que $ABCD$ est un carré de centre $O$, et que la droite $(SO)$ est orthogonale au plan $(ABC)$. Calculer le volume de la pyramide.
  2. Montrer que $\vec{n}(3\,;\,0\,;\,1)$ est un vecteur normal au plan $(SAB)$, puis déterminer une équation de ce plan.
  3. Déterminer les coordonnées du projeté orthogonal $H$ de $O$ sur le plan $(SAB)$, puis la distance $OH$ (valeur exacte, puis arrondie au millimètre).
  4. On note $I$ le milieu de $[AB]$. Montrer que $H$ appartient au segment $[SI]$.
  5. Calculer l’aire du triangle $SAB$. En déduire, de deux façons différentes, le volume du tétraèdre $OSAB$, et vérifier la cohérence des résultats.
  6. Calculer une mesure de l’angle $\widehat{SIO}$, au dixième de degré près.

indices:
  - |
    Question 1 : compare $\overrightarrow{AB}$ et $\overrightarrow{DC}$, puis les longueurs et un produit scalaire. Le volume d’une pyramide est $\dfrac{1}{3} \times \text{aire de la base} \times \text{hauteur}$. Question 3 : droite passant par $O$ dirigée par $\vec{n}$, puis intersection avec le plan.
  - |
    Question 5 : $(SI)$ est la hauteur du triangle isocèle $SAB$ ; le tétraèdre $OSAB$ a pour base $OAB$ et pour hauteur $SO$, ou pour base $SAB$ et pour hauteur $OH$. Question 6 : le triangle $SIO$ est rectangle en $O$.

correction: |
  > **1. Démarche.** Un carré est un parallélogramme avec deux côtés consécutifs de même longueur et perpendiculaires. Pour l’orthogonalité de $(SO)$, deux droites sécantes du plan suffisent.

  $\overrightarrow{AB}(0\,;\,4\,;\,0) = \overrightarrow{DC}$, donc $ABCD$ est un parallélogramme. $\overrightarrow{AD}(-4\,;\,0\,;\,0)$, donc $AB = AD = 4$ et $\overrightarrow{AB} \cdot \overrightarrow{AD} = 0$ : c’est un carré. Le milieu de $[AC]$ est $(0\,;\,0\,;\,0)$ : son centre est $O$.

  $\overrightarrow{OS}(0\,;\,0\,;\,6)$ est orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AD}$ (produits scalaires nuls), qui dirigent deux droites sécantes du plan $(ABC)$ : $(SO)$ est orthogonale à ce plan, et $SO = 6$ est la hauteur. Le volume vaut $\dfrac{1}{3} \times 16 \times 6 = 32$ cm³.

  > **2. Démarche.** $\vec{n}$ doit être orthogonal à deux vecteurs non colinéaires du plan ; puis la constante avec $S$.

  $\overrightarrow{SA}(2\,;\,-2\,;\,-6)$ et $\overrightarrow{SB}(2\,;\,2\,;\,-6)$ ne sont pas colinéaires. $\vec{n} \cdot \overrightarrow{SA} = 6 + 0 - 6 = 0$ et $\vec{n} \cdot \overrightarrow{SB} = 6 + 0 - 6 = 0$ : $\vec{n}$ est normal à $(SAB)$.

  Équation $3x + z + d = 0$, avec $S$ : $6 + d = 0$, donc $(SAB) : 3x + z - 6 = 0$ (on vérifie : $A$ donne $6 + 0 - 6 = 0$).

  > **3. Démarche.** Droite passant par $O$ dirigée par $\vec{n}$, puis intersection avec le plan.

  Cette droite a pour représentation $x = 3t$, $y = 0$, $z = t$. Les coordonnées de $H$ vérifient le système formé par cette représentation et l’équation du plan ; on remplace $x$ et $z$ dans l’équation du plan :

  $$
  \begin{cases} x = 3t \\ y = 0 \\ z = t \\ 3x + z - 6 = 0 \end{cases}
  \iff
  \begin{cases} x = 3t \\ y = 0 \\ z = t \\ 10t - 6 = 0 \end{cases}
  $$

  Donc $t = 0,6$ et $H(1,8\,;\,0\,;\,0,6)$. Alors $\overrightarrow{OH} = 0,6\,\vec{n}$ et

  $$
  OH = 0,6\sqrt{9 + 0 + 1} = 0,6\sqrt{10} \approx 1,9\ \text{cm}.
  $$

  > **4. Démarche.** On montre que $\overrightarrow{SH}$ est un multiple de $\overrightarrow{SI}$, avec un coefficient entre $0$ et $1$.

  $I(2\,;\,0\,;\,0)$, $\overrightarrow{SI}(2\,;\,0\,;\,-6)$ et $\overrightarrow{SH}(1,8\,;\,0\,;\,-5,4) = 0,9\,\overrightarrow{SI}$. Comme $0 \leq 0,9 \leq 1$, le point $H$ est sur le segment $[SI]$.

  > **5. Démarche.** Le triangle $SAB$ est isocèle en $S$, donc $[SI]$ en est une hauteur. Puis on calcule le volume de $OSAB$ avec deux couples base/hauteur.

  $SI = \sqrt{4 + 0 + 36} = \sqrt{40} = 2\sqrt{10}$, donc l’aire de $SAB$ vaut $\dfrac{AB \times SI}{2} = \dfrac{4 \times 2\sqrt{10}}{2} = 4\sqrt{10}$ cm².

  - Avec la base $OAB$ (le quart du carré, d’aire $4$) et la hauteur $SO = 6$ : $V = \dfrac{1}{3} \times 4 \times 6 = 8$ cm³.
  - Avec la base $SAB$ et la hauteur $OH$ (car $(OH)$ est orthogonale au plan $(SAB)$) : $V = \dfrac{1}{3} \times 4\sqrt{10} \times 0,6\sqrt{10} = \dfrac{1}{3} \times 24 = 8$ cm³.

  Les deux calculs concordent, et $8$ est bien le quart du volume de la pyramide (par symétrie).

  > **6. Démarche.** Dans le triangle $SIO$ rectangle en $O$, on connaît les deux côtés de l’angle droit.

  $SO = 6$ et $OI = 2$, donc $\tan\widehat{SIO} = \dfrac{6}{2} = 3$, et $\widehat{SIO} \approx 71,6°$. C’est l’inclinaison de la face $SAB$ par rapport à la base.

  **À retenir.** Le projeté orthogonal d’un point sur un plan donne la hauteur d’un solide. Calculer un volume de deux façons (deux bases différentes) est un excellent moyen de vérifier une distance.
---
