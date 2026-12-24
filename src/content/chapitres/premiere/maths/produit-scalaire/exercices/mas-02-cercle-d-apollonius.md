---
titre: Le cercle d’Apollonius
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - produit-scalaire
  - second-degre
ordre: 2
enonce: |
  Dans un repère orthonormé, on considère les points $A(0 \,;\, 0)$ et $B(3 \,;\, 0)$. On cherche l’ensemble $\Gamma$ des points $M$ du plan qui sont **deux fois plus loin** de $A$ que de $B$, c’est-à-dire tels que $MA = 2MB$.

  **Partie A. Avec les coordonnées**

  1. Soit $M(x \,;\, y)$. Montrer que $MA = 2MB$ si et seulement si $(x - 4)^2 + y^2 = 4$. En déduire la nature de $\Gamma$, son centre et son rayon.

  **Partie B. Sans coordonnées, avec le produit scalaire**

  On considère les points $I(2 \,;\, 0)$ et $J(6 \,;\, 0)$.

  2. Vérifier que $I$ et $J$ appartiennent à $\Gamma$, puis que $\overrightarrow{IA} + 2\overrightarrow{IB} = \vec{0}$ et $\overrightarrow{JA} - 2\overrightarrow{JB} = \vec{0}$.
  3. En utilisant la relation de Chasles, montrer que, pour tout point $M$ :
     $$
     \overrightarrow{MA} + 2\overrightarrow{MB} = 3\overrightarrow{MI}
     \qquad\text{et}\qquad
     \overrightarrow{MA} - 2\overrightarrow{MB} = -\overrightarrow{MJ}.
     $$
  4. En déduire que $MA^2 - 4MB^2 = -3\,\overrightarrow{MI} \cdot \overrightarrow{MJ}$, puis que $\Gamma$ est le cercle de diamètre $[IJ]$. Comparer avec la partie A.

  **Partie C. Exploitation et généralisation**

  5. Déterminer les points $M$ de $\Gamma$ pour lesquels l’aire du triangle $MAB$ est maximale, et la valeur de cette aire.
  6. Que devient l’ensemble des points $M$ tels que $MA = kMB$ lorsque $k = 1$ ?
  7. En adaptant la méthode de la partie B, déterminer l’ensemble des points $M$ tels que $MA = 3MB$. On cherchera deux points $I'$ et $J'$ de l’axe des abscisses tels que $\overrightarrow{I'A} + 3\overrightarrow{I'B} = \vec{0}$ et $\overrightarrow{J'A} - 3\overrightarrow{J'B} = \vec{0}$.
indices:
  - |
    Piste générale : deux longueurs positives sont égales si et seulement si leurs carrés sont égaux, donc $MA = 2MB \iff MA^2 = 4MB^2$. Pour reconnaître un cercle, mets l’équation sous forme canonique. Dans la partie B, insère le point $I$ (ou $J$) dans chaque vecteur : $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$.
  - |
    Plus précis : pour 4, utilise $\left(\vec{u} - \vec{v}\right) \cdot \left(\vec{u} + \vec{v}\right) = \|\vec{u}\|^2 - \|\vec{v}\|^2$ avec $\vec{u} = \overrightarrow{MA}$ et $\vec{v} = 2\overrightarrow{MB}$, puis la propriété du cours : $\overrightarrow{MI} \cdot \overrightarrow{MJ} = 0$ caractérise le cercle de diamètre $[IJ]$. Pour 7, pose $I'(x \,;\, 0)$ et résous $\overrightarrow{I'A} + 3\overrightarrow{I'B} = \vec{0}$ en abscisses.
correction: |
  > **1. Démarche.** On remplace l’égalité des longueurs par l’égalité de leurs carrés, on l’écrit en coordonnées, puis on fait apparaître une forme canonique.

  **Étape 1 : passer aux carrés.** Les longueurs sont positives, donc $MA = 2MB \iff MA^2 = 4MB^2$. En coordonnées :

  $$
  \begin{aligned}
  & x^2 + y^2 = 4\left[(x - 3)^2 + y^2\right] \\
  \iff\ & x^2 + y^2 = 4x^2 - 24x + 36 + 4y^2 \\
  \iff\ & 3x^2 + 3y^2 - 24x + 36 = 0.
  \end{aligned}
  $$

  **Étape 2 : faire apparaître l’équation d’un cercle.** On divise par $3$, puis on écrit $x^2 - 8x = (x - 4)^2 - 16$ :

  $$
  \begin{aligned}
  & x^2 - 8x + y^2 + 12 = 0 \\
  \iff\ & (x - 4)^2 - 16 + y^2 + 12 = 0 \\
  \iff\ & (x - 4)^2 + y^2 = 4.
  \end{aligned}
  $$

  **Conclusion.** $\Gamma$ est le cercle de centre $\Omega(4 \,;\, 0)$ et de rayon $\sqrt{4} = 2$.

  > **2. Démarche.** On calcule les distances, puis les coordonnées des vecteurs.

  $IA = 2$ et $IB = 1$, donc $IA = 2IB$ : $I \in \Gamma$. $JA = 6$ et $JB = 3$, donc $J \in \Gamma$.

  $\overrightarrow{IA}(-2 \,;\, 0)$ et $\overrightarrow{IB}(1 \,;\, 0)$ : $\overrightarrow{IA} + 2\overrightarrow{IB} = (-2 + 2 \,;\, 0) = \vec{0}$. $\overrightarrow{JA}(-6 \,;\, 0)$ et $\overrightarrow{JB}(-3 \,;\, 0)$ : $\overrightarrow{JA} - 2\overrightarrow{JB} = (-6 + 6 \,;\, 0) = \vec{0}$.

  > **3. Démarche.** On insère $I$ dans $\overrightarrow{MA}$ et $\overrightarrow{MB}$ avec la relation de Chasles, et les termes « parasites » s’annulent grâce à la question 2. Même chose avec $J$.

  **Étape 1 : relation de Chasles avec le point $I$.**

  $$
  \begin{aligned}
  \overrightarrow{MA} + 2\overrightarrow{MB} &= \overrightarrow{MI} + \overrightarrow{IA} + 2\overrightarrow{MI} + 2\overrightarrow{IB} \\
  &= 3\overrightarrow{MI} + \left(\overrightarrow{IA} + 2\overrightarrow{IB}\right) \\
  &= 3\overrightarrow{MI}.
  \end{aligned}
  $$

  **Étape 2 : relation de Chasles avec le point $J$.**

  $$
  \begin{aligned}
  \overrightarrow{MA} - 2\overrightarrow{MB} &= \overrightarrow{MJ} + \overrightarrow{JA} - 2\overrightarrow{MJ} - 2\overrightarrow{JB} \\
  &= -\overrightarrow{MJ} + \left(\overrightarrow{JA} - 2\overrightarrow{JB}\right) \\
  &= -\overrightarrow{MJ}.
  \end{aligned}
  $$

  **Conclusion.** $\overrightarrow{MA} + 2\overrightarrow{MB} = 3\overrightarrow{MI}$ et $\overrightarrow{MA} - 2\overrightarrow{MB} = -\overrightarrow{MJ}$.

  > **4. Démarche.** On écrit $MA^2 - 4MB^2$ comme une différence de deux carrés scalaires, on factorise, puis on utilise la question 3.

  **Étape 1 : factorisation.** On utilise $\vec{u}^{\,2} - \vec{v}^{\,2} = (\vec{u} - \vec{v}) \cdot (\vec{u} + \vec{v})$ avec $\vec{u} = \overrightarrow{MA}$ et $\vec{v} = 2\overrightarrow{MB}$ :

  $$
  \begin{aligned}
  MA^2 - 4MB^2 &= \left\|\overrightarrow{MA}\right\|^2 - \left\|2\overrightarrow{MB}\right\|^2 \\
  &= \left(\overrightarrow{MA} - 2\overrightarrow{MB}\right) \cdot \left(\overrightarrow{MA} + 2\overrightarrow{MB}\right) \\
  &= \left(-\overrightarrow{MJ}\right) \cdot 3\overrightarrow{MI} \\
  &= -3\,\overrightarrow{MI} \cdot \overrightarrow{MJ}.
  \end{aligned}
  $$

  **Étape 2 : traduction de $MA = 2MB$.**

  $$
  \begin{aligned}
  & MA = 2MB \\
  \iff\ & MA^2 - 4MB^2 = 0 \\
  \iff\ & \overrightarrow{MI} \cdot \overrightarrow{MJ} = 0.
  \end{aligned}
  $$

  D’après le cours, l’ensemble des points $M$ tels que $\overrightarrow{MI} \cdot \overrightarrow{MJ} = 0$ est le **cercle de diamètre $[IJ]$**.

  **Conclusion.** $\Gamma$ est le cercle de diamètre $[IJ]$. Son centre est le milieu de $[IJ]$, $(4 \,;\, 0)$, et son rayon est $\dfrac{IJ}{2} = 2$ : on retrouve le résultat de la partie A, sans calculer avec les coordonnées de $M$.

  > **5. Démarche.** La base $[AB]$ est fixe ; l’aire est maximale quand la hauteur, c’est-à-dire la distance de $M$ à l’axe des abscisses, est maximale.

  L’aire de $MAB$ vaut $\dfrac{AB \times |y|}{2} = \dfrac{3|y|}{2}$. Sur le cercle $(x - 4)^2 + y^2 = 4$, on a $y^2 \leq 4$, donc $|y| \leq 2$, avec égalité pour $x = 4$. L’aire est maximale, égale à $3$, pour $M(4 \,;\, 2)$ et $M(4 \,;\, -2)$.

  Vérification : pour $M(4 \,;\, 2)$, $MA = \sqrt{20} = 2\sqrt{5}$ et $MB = \sqrt{5}$.

  > **6. Démarche.** Pour $k = 1$, la condition devient $MA = MB$.

  L’ensemble des points équidistants de $A$ et $B$ est la **médiatrice** de $[AB]$, la droite d’équation $x = \dfrac{3}{2}$ : ce n’est pas un cercle.

  > **7. Démarche.** On cherche $I'$ et $J'$ sur l’axe des abscisses, puis on reprend exactement les questions 3 et 4 avec le coefficient $3$.

  **Étape 1 : le point $I'$.** On cherche $I'(x \,;\, 0)$ tel que $\overrightarrow{I'A} + 3\overrightarrow{I'B} = \vec{0}$. L’abscisse de ce vecteur est

  $$
  -x + 3(3 - x) = 9 - 4x.
  $$

  Elle est nulle pour $x = \dfrac{9}{4}$, donc $I'\left(\dfrac{9}{4} \,;\, 0\right)$.

  **Étape 2 : le point $J'$.** On cherche $J'(x \,;\, 0)$ tel que $\overrightarrow{J'A} - 3\overrightarrow{J'B} = \vec{0}$. L’abscisse de ce vecteur est

  $$
  -x - 3(3 - x) = 2x - 9.
  $$

  Elle est nulle pour $x = \dfrac{9}{2}$, donc $J'\left(\dfrac{9}{2} \,;\, 0\right)$.

  **Étape 3 : transformer $MA^2 - 9MB^2$.** Comme en 3 : $\overrightarrow{MA} + 3\overrightarrow{MB} = 4\overrightarrow{MI'}$ et $\overrightarrow{MA} - 3\overrightarrow{MB} = -2\overrightarrow{MJ'}$. Donc

  $$
  \begin{aligned}
  MA^2 - 9MB^2 &= \left(\overrightarrow{MA} - 3\overrightarrow{MB}\right) \cdot \left(\overrightarrow{MA} + 3\overrightarrow{MB}\right) \\
  &= -8\,\overrightarrow{MI'} \cdot \overrightarrow{MJ'}.
  \end{aligned}
  $$

  Ce produit scalaire est nul si et seulement si $M$ est sur le cercle de diamètre $[I'J']$.

  **Conclusion.** L’ensemble cherché est le cercle de diamètre $[I'J']$ : son centre est $\left(\dfrac{27}{8} \,;\, 0\right)$ et son rayon $\dfrac{1}{2}\left(\dfrac{9}{2} - \dfrac{9}{4}\right) = \dfrac{9}{8}$.

  **À retenir.** Pour transformer une condition sur des **distances** en condition sur des **vecteurs**, on passe aux carrés, puis on factorise $\|\vec{u}\|^2 - \|\vec{v}\|^2 = (\vec{u} - \vec{v}) \cdot (\vec{u} + \vec{v})$. La relation de Chasles, en insérant un point bien choisi, simplifie ensuite les sommes de vecteurs.
---
