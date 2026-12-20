---
titre: Intersection de deux plans, puis de trois
type: application
notion: Intersections
difficulte: Moyen
ordre: 11

enonce: |
  L’espace est muni d’un repère orthonormé. On considère les plans

  $$
  \mathcal{P}_1 : x + 2y - z - 1 = 0 \qquad \text{et} \qquad \mathcal{P}_2 : 2x - y + z - 3 = 0.
  $$

  1. Montrer que les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont sécants. Sont-ils perpendiculaires ?
  2. En posant $z = t$, déterminer une représentation paramétrique de leur droite d’intersection $\Delta$.
  3. Vérifier que le point $K(1\,;\,1\,;\,2)$ appartient à $\Delta$, et donner une représentation paramétrique plus simple de $\Delta$, passant par $K$.
  4. On considère le plan $\mathcal{P}_3 : x + y + z - 4 = 0$. Déterminer l’intersection des trois plans.

indices:
  - |
    Les plans sont sécants si leurs vecteurs normaux ne sont pas colinéaires. Avec $z = t$, le système devient $x + 2y = 1 + t$ et $2x - y = 3 - t$ : résous-le en $x$ et $y$.
  - |
    Un vecteur directeur de $\Delta$ est formé des coefficients de $t$ ; on peut le multiplier par $5$ pour éviter les fractions. Pour la question 4, cherche l’intersection de $\Delta$ et de $\mathcal{P}_3$.

correction: |
  > **1. Démarche.** On compare les vecteurs normaux : colinéaires ou non, puis produit scalaire.

  $\vec{n}_1(1\,;\,2\,;\,-1)$ et $\vec{n}_2(2\,;\,-1\,;\,1)$ ne sont pas colinéaires (la première coordonnée imposerait un coefficient $2$, mais $2 \times 2 \neq -1$) : les plans sont sécants. $\vec{n}_1 \cdot \vec{n}_2 = 2 - 2 - 1 = -1 \neq 0$ : ils ne sont pas perpendiculaires.

  > **2. Démarche.** La droite d’intersection est l’ensemble des solutions du système des deux équations. On choisit $z$ comme paramètre et on exprime $x$ et $y$ en fonction de $t$.

  Avec $z = t$, on isole $y$ dans la deuxième équation et on le remplace dans la première :

  $$
  \begin{cases} x + 2y = 1 + t \\ 2x - y = 3 - t \\ z = t \end{cases}
  \iff
  \begin{cases} x + 2(2x - 3 + t) = 1 + t \\ y = 2x - 3 + t \\ z = t \end{cases}
  \iff
  \begin{cases} x = \dfrac{7 - t}{5} \\ y = 2x - 3 + t \\ z = t \end{cases}
  $$

  En effet, la première équation s’écrit $5x - 6 + 2t = 1 + t$. Puis $y = \dfrac{14 - 2t}{5} - 3 + t = \dfrac{-1 + 3t}{5}$.

  $$
  \Delta : \begin{cases} x = \dfrac{7}{5} - \dfrac{1}{5}t \\[4pt] y = -\dfrac{1}{5} + \dfrac{3}{5}t \\[4pt] z = t \end{cases} \qquad (t \in \R).
  $$

  > **3. Démarche.** On vérifie que $K$ est dans les deux plans (ou on trouve son paramètre), puis on prend un vecteur directeur sans fractions.

  $K$ vérifie les deux équations : $1 + 2 - 2 - 1 = 0$ et $2 - 1 + 2 - 3 = 0$. C’est le point de paramètre $t = 2$. Le vecteur $\left(-\dfrac{1}{5}\,;\,\dfrac{3}{5}\,;\,1\right)$ dirige $\Delta$, donc aussi $5$ fois ce vecteur, $\vec{w}(-1\,;\,3\,;\,5)$ :

  $$
  \Delta : \begin{cases} x = 1 - s \\ y = 1 + 3s \\ z = 2 + 5s \end{cases} \qquad (s \in \R).
  $$

  Vérification : $\vec{w} \cdot \vec{n}_1 = -1 + 6 - 5 = 0$ et $\vec{w} \cdot \vec{n}_2 = -2 - 3 + 5 = 0$, comme il se doit pour une droite contenue dans les deux plans.

  > **4. Démarche.** Les points communs aux trois plans sont les points de $\Delta$ qui sont dans $\mathcal{P}_3$.

  Comme $(1 - s) + (1 + 3s) + (2 + 5s) - 4 = 7s$ :

  $$
  \begin{cases} x = 1 - s \\ y = 1 + 3s \\ z = 2 + 5s \\ x + y + z - 4 = 0 \end{cases}
  \iff
  \begin{cases} x = 1 - s \\ y = 1 + 3s \\ z = 2 + 5s \\ 7s = 0 \end{cases}
  \iff
  \begin{cases} s = 0 \\ x = 1 \\ y = 1 \\ z = 2 \end{cases}
  $$

  Les trois plans ont un seul point commun : $K(1\,;\,1\,;\,2)$.

  **À retenir.** Pour l’intersection de deux plans sécants, on résout le système des deux équations en prenant une inconnue comme paramètre. Le vecteur directeur obtenu est orthogonal aux deux vecteurs normaux : c’est une bonne vérification.
---
