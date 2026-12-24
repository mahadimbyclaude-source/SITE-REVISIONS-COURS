---
titre: Angles dans un cube
type: application
notion: Produit scalaire
difficulte: Moyen
ordre: 2

enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.). On se place dans le repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$.

  1. Calculer une mesure de l’angle entre la grande diagonale $\overrightarrow{AG}$ et l’arête $\overrightarrow{AB}$, au dixième de degré près.
  2. Calculer une mesure de l’angle entre les deux grandes diagonales $\overrightarrow{AG}$ et $\overrightarrow{BH}$.
  3. Calculer $\overrightarrow{AF} \cdot \overrightarrow{AH}$, puis la mesure exacte de l’angle $\widehat{FAH}$. Quelle est la nature du triangle $AFH$ ?
  4. Montrer que les six arêtes du tétraèdre $ACFH$ ont la même longueur.

indices:
  - |
    Écris les coordonnées des sommets (des $0$ et des $1$), puis celles des vecteurs. Utilise $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \times \|\vec{v}\|}$.
  - |
    Question 3 : un triangle isocèle avec un angle de $60°$ au sommet principal est équilatéral. Question 4 : chaque arête du tétraèdre est une diagonale d’une face du cube.

correction: |
  > **Démarche générale.** On traduit tout en coordonnées dans le repère orthonormé du cube : $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(1\,;\,1\,;\,0)$, $D(0\,;\,1\,;\,0)$, $E(0\,;\,0\,;\,1)$, $F(1\,;\,0\,;\,1)$, $G(1\,;\,1\,;\,1)$, $H(0\,;\,1\,;\,1)$. Les angles s’obtiennent ensuite avec le cosinus.

  **1.** **Étape 1 : coordonnées.** $\overrightarrow{AG}(1\,;\,1\,;\,1)$ et $\overrightarrow{AB}(1\,;\,0\,;\,0)$.

  **Étape 2 : produit scalaire et longueurs.**

  $$
  \begin{aligned}
  \overrightarrow{AG} \cdot \overrightarrow{AB} &= 1 + 0 + 0 = 1 \\
  AG &= \sqrt{1 + 1 + 1} = \sqrt{3} \\
  AB &= 1
  \end{aligned}
  $$

  **Étape 3 : angle.** $\cos\theta = \dfrac{1}{\sqrt{3} \times 1} \approx 0{,}577$.

  **Conclusion.** L’angle entre $\overrightarrow{AG}$ et $\overrightarrow{AB}$ mesure environ $54{,}7°$.

  **2.** **Étape 1 : coordonnées.** $\overrightarrow{AG}(1\,;\,1\,;\,1)$ et $\overrightarrow{BH}(0 - 1\,;\,1 - 0\,;\,1 - 0) = (-1\,;\,1\,;\,1)$.

  **Étape 2 : produit scalaire et longueurs.** $\overrightarrow{AG} \cdot \overrightarrow{BH} = -1 + 1 + 1 = 1$, et $AG = BH = \sqrt{3}$.

  **Étape 3 : angle.**

  $$
  \cos\theta = \frac{1}{\sqrt{3} \times \sqrt{3}} = \frac{1}{3}.
  $$

  **Conclusion.** $\theta \approx 70{,}5°$. Les grandes diagonales du cube ne sont pas perpendiculaires, contrairement aux diagonales d’une face carrée.

  **3.** **Étape 1 : produit scalaire.** $\overrightarrow{AF}(1\,;\,0\,;\,1)$ et $\overrightarrow{AH}(0\,;\,1\,;\,1)$, donc $\overrightarrow{AF} \cdot \overrightarrow{AH} = 0 + 0 + 1 = 1$.

  **Étape 2 : longueurs.** $AF = \sqrt{1 + 0 + 1} = \sqrt{2}$ et $AH = \sqrt{0 + 1 + 1} = \sqrt{2}$.

  **Étape 3 : angle.**

  $$
  \begin{aligned}
  \cos\widehat{FAH} &= \frac{1}{\sqrt{2} \times \sqrt{2}} \\
  &= \frac{1}{2},
  \end{aligned}
  $$

  donc

  $$
  \widehat{FAH} = 60°.
  $$

  **Étape 4 : nature du triangle.** $AF = AH$, donc $AFH$ est isocèle en $A$. Ses deux autres angles sont égaux et mesurent $\dfrac{180° - 60°}{2} = 60°$.

  **Conclusion.** Le triangle $AFH$ a trois angles de $60°$ : il est **équilatéral**.

  *Vérification :* $FH = \sqrt{1 + 1 + 0} = \sqrt{2}$.

  **4.** **Étape 1 : coordonnées des six arêtes.**

  $$
  \begin{array}{ll}
  \overrightarrow{AC}(1\,;\,1\,;\,0) & \overrightarrow{CF}(0\,;\,-1\,;\,1) \\
  \overrightarrow{AF}(1\,;\,0\,;\,1) & \overrightarrow{CH}(-1\,;\,0\,;\,1) \\
  \overrightarrow{AH}(0\,;\,1\,;\,1) & \overrightarrow{FH}(-1\,;\,1\,;\,0)
  \end{array}
  $$

  **Étape 2 : longueurs.** Chaque vecteur a une coordonnée nulle et deux coordonnées égales à $1$ ou $-1$. Sa norme est donc $\sqrt{1 + 1 + 0} = \sqrt{2}$.

  **Conclusion.** Les six arêtes mesurent $\sqrt{2}$ : le tétraèdre $ACFH$ est **régulier**.

  **À retenir.** Dans un cube, le repère adapté rend les calculs d’angles immédiats : on calcule le produit scalaire et les normes avec les coordonnées, puis on en déduit le cosinus de l’angle.
---
