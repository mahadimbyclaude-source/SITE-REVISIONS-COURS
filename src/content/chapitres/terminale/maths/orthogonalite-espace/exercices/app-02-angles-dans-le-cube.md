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

  **1.** $\overrightarrow{AG}(1\,;\,1\,;\,1)$ et $\overrightarrow{AB}(1\,;\,0\,;\,0)$ : $\overrightarrow{AG} \cdot \overrightarrow{AB} = 1$, $AG = \sqrt{3}$ et $AB = 1$. Donc

  $$
  \cos\theta = \frac{1}{\sqrt{3}} \approx 0,577, \qquad \theta \approx 54,7°.
  $$

  **2.** $\overrightarrow{BH}(-1\,;\,1\,;\,1)$ : $\overrightarrow{AG} \cdot \overrightarrow{BH} = -1 + 1 + 1 = 1$, et $AG = BH = \sqrt{3}$. Donc $\cos\theta = \dfrac{1}{3}$, et $\theta \approx 70,5°$. Les diagonales du cube ne sont pas perpendiculaires (contrairement à celles d’une face carrée).

  **3.** $\overrightarrow{AF}(1\,;\,0\,;\,1)$ et $\overrightarrow{AH}(0\,;\,1\,;\,1)$ : $\overrightarrow{AF} \cdot \overrightarrow{AH} = 0 + 0 + 1 = 1$, et $AF = AH = \sqrt{2}$. Donc

  $$
  \cos\widehat{FAH} = \frac{1}{\sqrt{2} \times \sqrt{2}} = \frac{1}{2}, \qquad \widehat{FAH} = 60°.
  $$

  Le triangle $AFH$ est isocèle en $A$ ($AF = AH$) avec un angle de $60°$ en $A$ : ses deux autres angles mesurent $\dfrac{180° - 60°}{2} = 60°$. Il est **équilatéral** (on vérifie d’ailleurs que $FH = \sqrt{1 + 1 + 0} = \sqrt{2}$).

  **4.** $\overrightarrow{AC}(1\,;\,1\,;\,0)$, $\overrightarrow{AF}(1\,;\,0\,;\,1)$, $\overrightarrow{AH}(0\,;\,1\,;\,1)$, $\overrightarrow{CF}(0\,;\,-1\,;\,1)$, $\overrightarrow{CH}(-1\,;\,0\,;\,1)$, $\overrightarrow{FH}(-1\,;\,1\,;\,0)$. Chaque vecteur a deux coordonnées égales à $\pm 1$ et une nulle, donc une norme égale à $\sqrt{2}$. Les six arêtes mesurent $\sqrt{2}$ : le tétraèdre $ACFH$ est **régulier**.

  **À retenir.** Dans un cube, le repère adapté rend les calculs d’angles immédiats : on calcule le produit scalaire et les normes avec les coordonnées, puis on en déduit le cosinus de l’angle.
---
