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

  **Étape 1 : $ABCD$ est un parallélogramme.** $\overrightarrow{AB}(0\,;\,4\,;\,0)$ et $\overrightarrow{DC}(0\,;\,4\,;\,0)$ : ces vecteurs sont égaux.

  **Étape 2 : c’est un carré.** $\overrightarrow{AD}(-4\,;\,0\,;\,0)$, donc $AB = AD = 4$, et $\overrightarrow{AB} \cdot \overrightarrow{AD} = 0 + 0 + 0 = 0$. Deux côtés consécutifs sont égaux et perpendiculaires.

  **Étape 3 : centre.** Le milieu de la diagonale $[AC]$ est $\left(\dfrac{2 - 2}{2}\,;\,\dfrac{-2 + 2}{2}\,;\,0\right) = (0\,;\,0\,;\,0)$ : le centre est $O$.

  **Étape 4 : $(SO)$ est orthogonale au plan $(ABC)$.** $\overrightarrow{OS}(0\,;\,0\,;\,6)$, donc $\overrightarrow{OS} \cdot \overrightarrow{AB} = 0$ et $\overrightarrow{OS} \cdot \overrightarrow{AD} = 0$. $(SO)$ est orthogonale à deux droites sécantes du plan, $(AB)$ et $(AD)$ : elle est orthogonale au plan $(ABC)$.

  **Étape 5 : volume.** La base a pour aire $4^2 = 16$ cm² et la hauteur est $SO = 6$ cm :

  $$
  V = \frac{1}{3} \times 16 \times 6 = 32\ \text{cm}^3.
  $$

  > **2. Démarche.** $\vec{n}$ doit être orthogonal à deux vecteurs non colinéaires du plan ; puis la constante avec $S$.

  **Étape 1 : vecteurs du plan.** $\overrightarrow{SA}(2\,;\,-2\,;\,-6)$ et $\overrightarrow{SB}(2\,;\,2\,;\,-6)$. Leurs premières coordonnées sont égales mais pas les deuxièmes : ils ne sont pas colinéaires.

  **Étape 2 : produits scalaires.**

  $$
  \begin{aligned}
  \vec{n} \cdot \overrightarrow{SA} &= 3 \times 2 + 0 + 1 \times (-6) = 0 \\
  \vec{n} \cdot \overrightarrow{SB} &= 3 \times 2 + 0 + 1 \times (-6) = 0
  \end{aligned}
  $$

  $\vec{n}$ est donc normal au plan $(SAB)$.

  **Étape 3 : équation.** Elle est de la forme $3x + z + d = 0$. Avec $S(0\,;\,0\,;\,6)$ : $6 + d = 0$, donc $d = -6$.

  **Conclusion.** Le plan $(SAB)$ a pour équation $3x + z - 6 = 0$.

  *Vérification :* $A(2\,;\,-2\,;\,0)$ donne $6 + 0 - 6 = 0$.

  > **3. Démarche.** Droite passant par $O$ dirigée par $\vec{n}$, puis intersection avec le plan.

  **Étape 1 : droite orthogonale au plan passant par $O$.** Elle est dirigée par $\vec{n}(3\,;\,0\,;\,1)$ : $x = 3t$, $y = 0$, $z = t$.

  **Étape 2 : intersection.** On remplace dans l’équation du plan : $3 \times 3t + t - 6 = 10t - 6$.

  $$
  \begin{aligned}
  & \begin{cases} x = 3t \\ y = 0 \\ z = t \\ 3x + z - 6 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 3t \\ y = 0 \\ z = t \\ 10t - 6 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} t = 0{,}6 \\ x = 1{,}8 \\ y = 0 \\ z = 0{,}6 \end{cases}
  \end{aligned}
  $$

  Donc $H(1{,}8\,;\,0\,;\,0{,}6)$.

  **Étape 3 : distance.** $\overrightarrow{OH} = 0{,}6\,\vec{n}$, donc :

  $$
  \begin{aligned}
  OH &= 0{,}6 \times \sqrt{9 + 0 + 1} \\
  &= 0{,}6\sqrt{10} \approx 1{,}9\ \text{cm}.
  \end{aligned}
  $$

  **Conclusion.** $H(1{,}8\,;\,0\,;\,0{,}6)$ et $OH = 0{,}6\sqrt{10} \approx 1{,}9$ cm.

  > **4. Démarche.** On montre que $\overrightarrow{SH}$ est un multiple de $\overrightarrow{SI}$, avec un coefficient entre $0$ et $1$.

  **Étape 1 : coordonnées.** $I(2\,;\,0\,;\,0)$ est le milieu de $[AB]$, donc $\overrightarrow{SI}(2\,;\,0\,;\,-6)$ et $\overrightarrow{SH}(1{,}8\,;\,0\,;\,-5{,}4)$.

  **Étape 2 : comparaison.** $0{,}9 \times 2 = 1{,}8$ et $0{,}9 \times (-6) = -5{,}4$, donc $\overrightarrow{SH} = 0{,}9\,\overrightarrow{SI}$.

  **Conclusion.** Comme $0 \leq 0{,}9 \leq 1$, le point $H$ appartient au segment $[SI]$.

  > **5. Démarche.** Le triangle $SAB$ est isocèle en $S$, donc $[SI]$ en est une hauteur. Puis on calcule le volume de $OSAB$ avec deux couples base/hauteur.

  **Étape 1 : aire de $SAB$.** $SA = SB$, donc $SAB$ est isocèle en $S$ et la médiane $[SI]$ est aussi une hauteur. $SI = \sqrt{4 + 0 + 36} = \sqrt{40} = 2\sqrt{10}$, donc :

  $$
  \begin{aligned}
  \text{aire}(SAB) &= \frac{AB \times SI}{2} \\
  &= \frac{4 \times 2\sqrt{10}}{2} \\
  &= 4\sqrt{10}\ \text{cm}^2.
  \end{aligned}
  $$

  **Étape 2 : volume avec la base $OAB$.** $OAB$ est le quart du carré, d’aire $4$ cm², et la hauteur est $SO = 6$ :

  $$
  V = \frac{1}{3} \times 4 \times 6 = 8\ \text{cm}^3.
  $$

  **Étape 3 : volume avec la base $SAB$.** $(OH)$ est orthogonale au plan $(SAB)$, donc la hauteur est $OH$ :

  $$
  \begin{aligned}
  V &= \frac{1}{3} \times 4\sqrt{10} \times 0{,}6\sqrt{10} \\
  &= \frac{1}{3} \times 2{,}4 \times 10 \\
  &= 8\ \text{cm}^3.
  \end{aligned}
  $$

  **Conclusion.** L’aire de $SAB$ est $4\sqrt{10}$ cm², et les deux calculs donnent le même volume, $8$ cm³. C’est bien le quart du volume de la pyramide.

  > **6. Démarche.** Dans le triangle $SIO$ rectangle en $O$, on connaît les deux côtés de l’angle droit.

  **Étape 1 : triangle rectangle.** $(SO)$ est orthogonale au plan $(ABC)$, donc à la droite $(OI)$ : le triangle $SIO$ est rectangle en $O$, avec $SO = 6$ et $OI = 2$.

  **Étape 2 : tangente.**

  $$
  \begin{aligned}
  \tan\widehat{SIO} &= \frac{SO}{OI} \\
  &= \frac{6}{2} \\
  &= 3.
  \end{aligned}
  $$

  **Conclusion.** $\widehat{SIO} \approx 71{,}6°$. C’est l’inclinaison de la face $SAB$ par rapport à la base.

  **À retenir.** Le projeté orthogonal d’un point sur un plan donne la hauteur d’un solide. Calculer un volume de deux façons (deux bases différentes) est un excellent moyen de vérifier une distance.
---
