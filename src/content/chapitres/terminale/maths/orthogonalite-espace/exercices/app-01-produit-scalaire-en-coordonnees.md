---
titre: Produit scalaire en coordonnées
type: application
notion: Produit scalaire
difficulte: Facile
ordre: 1

enonce: |
  L’espace est muni d’un repère orthonormé. On donne $\vec{u}(1\,;\,-2\,;\,2)$, $\vec{v}(3\,;\,1\,;\,-1)$ et $\vec{w}(2\,;\,1\,;\,0)$.

  1. Calculer $\vec{u} \cdot \vec{v}$, $\|\vec{u}\|$ et $\|\vec{v}\|$. En déduire une mesure de l’angle entre $\vec{u}$ et $\vec{v}$, au dixième de degré près.
  2. Les vecteurs $\vec{u}$ et $\vec{w}$ sont-ils orthogonaux ?
  3. Déterminer le réel $m$ tel que les vecteurs $\vec{u}$ et $\vec{t}(m\,;\,m\,;\,1)$ soient orthogonaux.
  4. On donne $A(1\,;\,0\,;\,2)$, $B(2\,;\,-2\,;\,4)$ et $C(3\,;\,1\,;\,1)$. Calculer une mesure de l’angle $\widehat{BAC}$, au dixième de degré près.

indices:
  - |
    Dans un repère orthonormé, $\vec{u} \cdot \vec{v} = xx' + yy' + zz'$ et $\|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$. L’angle $\theta$ vérifie $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \times \|\vec{v}\|}$.
  - |
    Deux vecteurs sont orthogonaux si leur produit scalaire est nul : pour la question 3, cela donne une équation d’inconnue $m$. Pour la question 4, utilise $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

correction: |
  > **1. Démarche.** On calcule le produit scalaire et les normes avec les coordonnées, puis on isole $\cos\theta$ dans la formule $\vec{u} \cdot \vec{v} = \|\vec{u}\| \times \|\vec{v}\| \times \cos\theta$.

  **Étape 1 : produit scalaire.**

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= 1 \times 3 + (-2) \times 1 + 2 \times (-1) \\
  &= 3 - 2 - 2 \\
  &= -1.
  \end{aligned}
  $$

  **Étape 2 : normes.**

  $$
  \begin{aligned}
  \|\vec{u}\| &= \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{9} = 3 \\
  \|\vec{v}\| &= \sqrt{3^2 + 1^2 + (-1)^2} = \sqrt{11}
  \end{aligned}
  $$

  **Étape 3 : angle.**

  $$
  \begin{aligned}
  \cos\theta &= \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \times \|\vec{v}\|} \\
  &= \frac{-1}{3\sqrt{11}} \approx -0{,}1005.
  \end{aligned}
  $$

  **Conclusion.** À la calculatrice, $\theta \approx 95{,}8°$. Le produit scalaire est négatif : il est normal que l’angle soit obtus.

  > **2. Démarche.** On calcule le produit scalaire et on regarde s’il est nul.

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{w} &= 1 \times 2 + (-2) \times 1 + 2 \times 0 \\
  &= 2 - 2 + 0 \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** Le produit scalaire est nul : $\vec{u}$ et $\vec{w}$ sont orthogonaux.

  > **3. Démarche.** On écrit que le produit scalaire est nul, ce qui donne une équation en $m$.

  **Étape 1 : produit scalaire en fonction de $m$.**

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{t} &= 1 \times m + (-2) \times m + 2 \times 1 \\
  &= 2 - m.
  \end{aligned}
  $$

  **Étape 2 : équation.** $2 - m = 0 \iff m = 2$.

  **Conclusion.** Les vecteurs $\vec{u}$ et $\vec{t}$ sont orthogonaux si et seulement si $m = 2$.

  > **4. Démarche.** L’angle $\widehat{BAC}$ est l’angle entre les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

  **Étape 1 : coordonnées.** « Extrémité moins origine » :

  $$
  \begin{aligned}
  \overrightarrow{AB}&(2 - 1\,;\,-2 - 0\,;\,4 - 2) = (1\,;\,-2\,;\,2) \\
  \overrightarrow{AC}&(3 - 1\,;\,1 - 0\,;\,1 - 2) = (2\,;\,1\,;\,-1)
  \end{aligned}
  $$

  **Étape 2 : produit scalaire et longueurs.**

  $$
  \begin{aligned}
  \overrightarrow{AB} \cdot \overrightarrow{AC} &= 2 - 2 - 2 = -2 \\
  AB &= \sqrt{1 + 4 + 4} = 3 \\
  AC &= \sqrt{4 + 1 + 1} = \sqrt{6}
  \end{aligned}
  $$

  **Étape 3 : angle.**

  $$
  \cos\widehat{BAC} = \frac{-2}{3\sqrt{6}} \approx -0{,}2722.
  $$

  **Conclusion.** $\widehat{BAC} \approx 105{,}8°$.

  **À retenir.** Dans un repère orthonormé de l’espace, le produit scalaire se calcule avec $xx' + yy' + zz'$. Il donne l’orthogonalité (produit nul) et les angles grâce à $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \times \|\vec{v}\|}$.
---
