---
titre: Cercle, tangente et trinôme
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - produit-scalaire
  - second-degre
ordre: 4

enonce: |
  Le plan est muni d’un repère orthonormé. Soit $\mathcal{C}$ l’ensemble des points $M(x\,;\,y)$ tels que $x^2 + y^2 - 4x + 2y - 20 = 0$.

  1. Montrer que $\mathcal{C}$ est un cercle dont on précisera le centre $\Omega$ et le rayon.
  2. Vérifier que le point $A(5\,;\,3)$ appartient à $\mathcal{C}$.
  3. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ en $A$.
  4. La droite $T$ coupe l’axe des abscisses en $B$. Déterminer les coordonnées de $B$ puis montrer que le triangle $\Omega AB$ est rectangle en $A$. Calculer son aire.
  5. Déterminer les points d’intersection de $\mathcal{C}$ avec l’axe des abscisses.

indices:
  - |
    Piste générale : met $x^2 - 4x$ et $y^2 + 2y$ sous forme canonique pour reconnaître $(x - a)^2 + (y - b)^2 = r^2$.
  - |
    Plus précis : la tangente en $A$ est la droite passant par $A$ de vecteur normal $\overrightarrow{\Omega A}$.
  - |
    Pour la question 5, remplace $y$ par $0$ dans l’équation de $\mathcal{C}$ : tu obtiens un trinôme en $x$.

correction: |
  > **1. Démarche.** On regroupe les termes en $x$ et les termes en $y$, puis on met chaque groupe sous forme canonique pour obtenir $(x - a)^2 + (y - b)^2 = R^2$.

  **Étape 1 : formes canoniques.** $x^2 - 4x = (x - 2)^2 - 4$ et $y^2 + 2y = (y + 1)^2 - 1$.

  **Étape 2 : on remplace.**

  $$
  \begin{aligned}
  &x^2 + y^2 - 4x + 2y - 20 = 0 \\
  &\iff (x - 2)^2 - 4 + (y + 1)^2 - 1 - 20 = 0 \\
  &\iff (x - 2)^2 + (y + 1)^2 = 25.
  \end{aligned}
  $$

  **Conclusion.** $\mathcal{C}$ est le cercle de centre $\Omega(2\,;\,-1)$ et de rayon $\sqrt{25} = 5$. Attention au signe : $y + 1 = y - (-1)$.

  > **2. Démarche.** Un point est sur le cercle si ses coordonnées vérifient l’équation. On remplace $x$ par $5$ et $y$ par $3$.

  $$
  \begin{aligned}
  (5 - 2)^2 + (3 + 1)^2 &= 3^2 + 4^2 \\
  &= 9 + 16 \\
  &= 25.
  \end{aligned}
  $$

  **Conclusion.** L’équation est vérifiée : $A \in \mathcal{C}$.

  > **3. Démarche.** La tangente à un cercle est perpendiculaire au rayon au point de contact : $\overrightarrow{\Omega A}$ est donc un vecteur normal à $T$.

  **Étape 1 : vecteur normal.** $\overrightarrow{\Omega A}$ a pour coordonnées $(5 - 2\,;\,3 - (-1)) = (3\,;\,4)$.

  **Étape 2 : équation.** $M(x\,;\,y)$ est sur $T$ si et seulement si $\overrightarrow{AM} \cdot \overrightarrow{\Omega A} = 0$ :

  $$
  \begin{aligned}
  & 3(x - 5) + 4(y - 3) = 0 \\
  \iff\ & 3x - 15 + 4y - 12 = 0 \\
  \iff\ & 3x + 4y - 27 = 0.
  \end{aligned}
  $$

  **Conclusion.** $T$ a pour équation $3x + 4y - 27 = 0$.

  > **4. Démarche.** Un point de l’axe des abscisses a une ordonnée nulle : on résout un système pour trouver $B$. L’angle droit se montre avec un produit scalaire nul, et l’aire se calcule avec les deux côtés de l’angle droit.

  **Étape 1 : coordonnées de $B$.**

  $$
  \begin{aligned}
  & \begin{cases} 3x + 4y - 27 = 0 \\ y = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 3x = 27 \\ y = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 9 \\ y = 0 \end{cases}
  \end{aligned}
  $$

  Donc $B$ a pour coordonnées $(9\,;\,0)$.

  **Étape 2 : triangle rectangle.** $\overrightarrow{A\Omega}$ a pour coordonnées $(-3\,;\,-4)$ et $\overrightarrow{AB}$ a pour coordonnées $(4\,;\,-3)$. Alors

  $$
  \begin{aligned}
  \overrightarrow{A\Omega} \cdot \overrightarrow{AB} &= (-3) \times 4 + (-4) \times (-3) \\
  &= -12 + 12 \\
  &= 0.
  \end{aligned}
  $$

  Le triangle $\Omega AB$ est donc rectangle en $A$.

  **Étape 3 : aire.** $\Omega A = 5$ (c’est un rayon) et $AB = \sqrt{4^2 + (-3)^2} = \sqrt{25} = 5$. Donc

  $$
  \mathcal{A} = \frac{\Omega A \times AB}{2} = \frac{5 \times 5}{2} = \frac{25}{2}.
  $$

  **Conclusion.** L’aire du triangle $\Omega AB$ est de $12{,}5$ unités d’aire. Ce triangle est même rectangle isocèle.

  > **5. Démarche.** On cherche les points du cercle dont l’ordonnée est nulle : on remplace $y$ par $0$ dans l’équation du cercle.

  $$
  \begin{aligned}
  & \begin{cases} (x - 2)^2 + (y + 1)^2 = 25 \\ y = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} (x - 2)^2 + 1 = 25 \\ y = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} (x - 2)^2 = 24 \\ y = 0 \end{cases}
  \end{aligned}
  $$

  Comme $\sqrt{24} = \sqrt{4 \times 6} = 2\sqrt{6}$, on obtient

  $$
  x - 2 = -2\sqrt{6} \ \text{ ou } \ x - 2 = 2\sqrt{6}.
  $$

  **Conclusion.** Les points d’intersection sont $(2 - 2\sqrt{6}\,;\,0)$ et $(2 + 2\sqrt{6}\,;\,0)$. Leurs abscisses valent environ $-2{,}9$ et $6{,}9$.

  **À retenir.** Une équation de la forme $x^2 + y^2 + ax + by + c = 0$ se met toujours sous forme canonique : on lit ensuite le centre et le rayon. Pour une tangente, le réflexe est « perpendiculaire au rayon ».
---
