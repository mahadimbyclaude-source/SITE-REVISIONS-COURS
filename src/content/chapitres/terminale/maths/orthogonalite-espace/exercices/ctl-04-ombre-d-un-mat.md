---
titre: L’ombre d’un mât contre un mur
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - orthogonalite-espace
  - vecteurs-droites-plans-espace
ordre: 4

enonce: |
  L’espace est muni d’un repère orthonormé d’unité $1$ m. Le sol est le plan d’équation $z = 0$. Un mât vertical est représenté par le segment $[PT]$, avec $P(0\,;\,0\,;\,0)$ et $T(0\,;\,0\,;\,3)$. Les rayons du soleil sont tous parallèles au vecteur $\vec{u}(2\,;\,1\,;\,-1)$.

  1. Donner une représentation paramétrique du rayon de soleil $\mathcal{R}$ qui passe par le sommet $T$ du mât.
  2. On suppose d’abord qu’il n’y a aucun obstacle. Déterminer le point $T'$ où le rayon $\mathcal{R}$ touche le sol. Quelle est la longueur de l’ombre du mât, au centimètre près ?
  3. Un mur vertical est représenté par le plan $\mathcal{M}$ d’équation $x = 4$.
     1. Donner un vecteur normal au mur, et justifier que le mur est perpendiculaire au sol.
     2. Déterminer le point $T''$ où le rayon $\mathcal{R}$ rencontre le mur. À quelle hauteur l’ombre du sommet du mât apparaît-elle sur le mur ?
  4. On admet que l’ombre du mât est contenue dans le plan $\mathcal{V}$ qui contient le mât et qui est parallèle à $\vec{u}$.
     1. Montrer que $\vec{w}(1\,;\,-2\,;\,0)$ est normal au plan $\mathcal{V}$, puis donner une équation de $\mathcal{V}$.
     2. Vérifier que $T''$ appartient à $\mathcal{V}$.
     3. Décrire l’ombre du mât : une partie au sol, une partie sur le mur. Calculer la longueur de la partie au sol.
  5. Calculer la hauteur du soleil au-dessus de l’horizon, c’est-à-dire l’angle entre un rayon et le sol, au dixième de degré près.

indices:
  - |
    Question 2 : le rayon touche le sol quand sa cote est nulle. Question 3 : le sol a pour vecteur normal $\vec{k}(0\,;\,0\,;\,1)$ ; deux plans sont perpendiculaires si leurs vecteurs normaux sont orthogonaux.
  - |
    Question 4 : $\mathcal{V}$ est dirigé par $\vec{k}$ (le mât est vertical) et par $\vec{u}$. Question 5 : si $\alpha$ est l’angle entre $\vec{u}$ et le sol, l’angle entre $\vec{u}$ et la verticale $-\vec{k}$ vaut $90° - \alpha$ ; utilise un produit scalaire.

correction: |
  > **1. Démarche.** Le rayon passe par $T$ et est dirigé par $\vec{u}$.

  Le rayon passe par $T(0\,;\,0\,;\,3)$ et il est dirigé par $\vec{u}(2\,;\,1\,;\,-1)$ :

  $$
  \mathcal{R} : \begin{cases} x = 2t \\ y = t \\ z = 3 - t \end{cases} \qquad (t \in \R).
  $$

  > **2. Démarche.** On cherche le point du rayon de cote nulle ; l’ombre va du pied du mât à ce point.

  **Étape 1 : point d’impact.** Le sol a pour équation $z = 0$ :

  $$
  \begin{cases} x = 2t \\ y = t \\ z = 3 - t \\ z = 0 \end{cases}
  \iff
  \begin{cases} t = 3 \\ x = 6 \\ y = 3 \\ z = 0 \end{cases}
  $$

  Donc $T'(6\,;\,3\,;\,0)$.

  **Étape 2 : longueur de l’ombre.** L’ombre est le segment $[PT']$, avec $P(0\,;\,0\,;\,0)$ :

  $$
  \begin{aligned}
  PT' &= \sqrt{36 + 9 + 0} \\
  &= \sqrt{45} \\
  &= 3\sqrt{5} \approx 6{,}71\ \text{m}.
  \end{aligned}
  $$

  **Conclusion.** Sans obstacle, l’ombre mesure environ $6{,}71$ m.

  > **3. Démarche.** Vecteurs normaux et produit scalaire pour la perpendicularité ; puis intersection d’une droite et d’un plan.

  **3.a.** Le mur a pour équation $x - 4 = 0$ : un vecteur normal est $\vec{\imath}(1\,;\,0\,;\,0)$. Le sol a pour vecteur normal $\vec{k}(0\,;\,0\,;\,1)$. Comme $\vec{\imath} \cdot \vec{k} = 0$, le mur est perpendiculaire au sol.

  **3.b.** On cherche le point commun au rayon et au mur :

  $$
  \begin{cases} x = 2t \\ y = t \\ z = 3 - t \\ x = 4 \end{cases}
  \iff
  \begin{cases} t = 2 \\ x = 4 \\ y = 2 \\ z = 1 \end{cases}
  $$

  Donc $T''(4\,;\,2\,;\,1)$. Le rayon rencontre le mur pour $t = 2$, **avant** d’atteindre le sol ($t = 3$).

  **Conclusion.** L’ombre du sommet du mât apparaît sur le mur, à $1$ m de hauteur.

  > **4. Démarche.** Un vecteur normal à $\mathcal{V}$ est orthogonal à deux vecteurs directeurs non colinéaires : $\vec{k}$ et $\vec{u}$. Le plan passe par $P$.

  **4.a.** Le plan $\mathcal{V}$ contient le mât, dirigé par $\vec{k}$, et il est parallèle à $\vec{u}$. Ces deux vecteurs ne sont pas colinéaires, et :

  $$
  \begin{aligned}
  \vec{w} \cdot \vec{k} &= 0 + 0 + 0 = 0 \\
  \vec{w} \cdot \vec{u} &= 1 \times 2 + (-2) \times 1 + 0 = 0
  \end{aligned}
  $$

  Donc $\vec{w}(1\,;\,-2\,;\,0)$ est normal à $\mathcal{V}$, qui a une équation de la forme $x - 2y + d = 0$. Comme $P(0\,;\,0\,;\,0) \in \mathcal{V}$, $d = 0$ : une équation de $\mathcal{V}$ est $x - 2y = 0$.

  **4.b.** Pour $T''(4\,;\,2\,;\,1)$ : $4 - 2 \times 2 = 0$, donc $T'' \in \mathcal{V}$.

  **4.c.** L’ombre est l’intersection de $\mathcal{V}$ avec le sol, puis avec le mur.

  - **Au sol** : $\begin{cases} x - 2y = 0 \\ z = 0 \end{cases}$ donne les points $(2y\,;\,y\,;\,0)$. L’ombre va de $P$ jusqu’au pied du mur, où $x = 4$ : c’est le point $Q(4\,;\,2\,;\,0)$.
  - **Sur le mur** : $\begin{cases} x - 2y = 0 \\ x = 4 \end{cases}$ donne $x = 4$ et $y = 2$. L’ombre est le segment vertical $[QT'']$, de longueur $1$ m.

  La partie au sol mesure :

  $$
  \begin{aligned}
  PQ &= \sqrt{16 + 4 + 0} \\
  &= \sqrt{20} \\
  &= 2\sqrt{5} \approx 4{,}47\ \text{m}.
  \end{aligned}
  $$

  **Conclusion.** L’ombre est formée de $4{,}47$ m au sol environ, puis de $1$ m à la verticale sur le mur.

  > **5. Démarche.** On calcule l’angle entre le rayon et la verticale avec un produit scalaire, puis on en déduit l’angle avec le sol.

  **Étape 1 : angle avec la verticale.** Le rayon descend : on compare $\vec{u}$ au vecteur $-\vec{k}(0\,;\,0\,;\,-1)$, dirigé vers le bas. $\vec{u} \cdot (-\vec{k}) = 1$, $\|\vec{u}\| = \sqrt{4 + 1 + 1} = \sqrt{6}$ et $\|{-\vec{k}}\| = 1$ :

  $$
  \cos\beta = \frac{1}{\sqrt{6}}, \quad \text{donc} \quad \beta \approx 65{,}9°.
  $$

  **Étape 2 : angle avec le sol.** La verticale est perpendiculaire au sol : $\alpha = 90° - \beta \approx 24{,}1°$.

  **Conclusion.** Le soleil est à environ $24{,}1°$ au-dessus de l’horizon.

  *Vérification :* dans le triangle $TPT'$ rectangle en $P$, $\tan\alpha = \dfrac{TP}{PT'} = \dfrac{3}{3\sqrt{5}} = \dfrac{1}{\sqrt{5}}$, ce qui donne aussi $\alpha \approx 24{,}1°$.

  **À retenir.** Un rayon lumineux est une droite paramétrée ; son point d’impact sur une surface plane est l’intersection de cette droite et d’un plan. On choisit le premier obstacle rencontré, celui qui correspond à la plus petite valeur positive du paramètre.
---
