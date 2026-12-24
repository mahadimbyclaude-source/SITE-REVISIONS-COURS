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

  **Étape 1 : colinéarité des vecteurs normaux.** $\vec{n}_1(1\,;\,2\,;\,-1)$ et $\vec{n}_2(2\,;\,-1\,;\,1)$. Si $\vec{n}_2 = k\vec{n}_1$, la première coordonnée donne $k = 2$, mais la deuxième donnerait $-1 = 2 \times 2$, ce qui est faux. Ils ne sont pas colinéaires : les plans sont sécants.

  **Étape 2 : perpendicularité.** $\vec{n}_1 \cdot \vec{n}_2 = 2 - 2 - 1 = -1 \neq 0$.

  **Conclusion.** $\mathcal{P}_1$ et $\mathcal{P}_2$ sont sécants, mais ils ne sont pas perpendiculaires.

  > **2. Démarche.** La droite d’intersection est l’ensemble des solutions du système des deux équations. On choisit $z$ comme paramètre et on exprime $x$ et $y$ en fonction de $t$.

  **Étape 1 : système.** On pose $z = t$ :

  $$
  \begin{cases} x + 2y = 1 + t \\ 2x - y = 3 - t \\ z = t \end{cases}
  $$

  **Étape 2 : résolution par substitution.** La deuxième équation donne $y = 2x - 3 + t$. On remplace dans la première :

  $$
  \begin{aligned}
  x + 2(2x - 3 + t) &= 1 + t \\
  5x - 6 + 2t &= 1 + t \\
  5x &= 7 - t \\
  x &= \frac{7 - t}{5}.
  \end{aligned}
  $$

  **Étape 3 : calcul de $y$.**

  $$
  \begin{aligned}
  y &= 2 \times \frac{7 - t}{5} - 3 + t \\
  &= \frac{14 - 2t - 15 + 5t}{5} \\
  &= \frac{-1 + 3t}{5}.
  \end{aligned}
  $$

  **Conclusion.**

  $$
  \Delta : \begin{cases} x = \dfrac{7}{5} - \dfrac{1}{5}t \\[4pt] y = -\dfrac{1}{5} + \dfrac{3}{5}t \\[4pt] z = t \end{cases} \qquad (t \in \R).
  $$

  > **3. Démarche.** On vérifie que $K$ est dans les deux plans (ou on trouve son paramètre), puis on prend un vecteur directeur sans fractions.

  **Étape 1 : $K$ appartient à $\Delta$.** $K(1\,;\,1\,;\,2)$ est dans les deux plans :

  - $\mathcal{P}_1$ : $1 + 2 - 2 - 1 = 0$ ;
  - $\mathcal{P}_2$ : $2 - 1 + 2 - 3 = 0$.

  C’est le point de paramètre $t = 2$.

  **Étape 2 : vecteur directeur sans fractions.** Le vecteur $\left(-\dfrac{1}{5}\,;\,\dfrac{3}{5}\,;\,1\right)$ dirige $\Delta$. On le multiplie par $5$ : $\vec{w}(-1\,;\,3\,;\,5)$ dirige aussi $\Delta$.

  **Conclusion.**

  $$
  \Delta : \begin{cases} x = 1 - s \\ y = 1 + 3s \\ z = 2 + 5s \end{cases} \qquad (s \in \R).
  $$

  *Vérification :* $\vec{w} \cdot \vec{n}_1 = -1 + 6 - 5 = 0$ et $\vec{w} \cdot \vec{n}_2 = -2 - 3 + 5 = 0$ : la droite est bien contenue dans les deux plans.

  > **4. Démarche.** Les points communs aux trois plans sont les points de $\Delta$ qui sont dans $\mathcal{P}_3$.

  **Étape 1 : remplacement dans l’équation de $\mathcal{P}_3$.**

  $$
  (1 - s) + (1 + 3s) + (2 + 5s) - 4 = 7s.
  $$

  **Étape 2 : résolution du système.**

  $$
  \begin{aligned}
  & \begin{cases} x = 1 - s \\ y = 1 + 3s \\ z = 2 + 5s \\ x + y + z - 4 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 1 - s \\ y = 1 + 3s \\ z = 2 + 5s \\ 7s = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = 0 \\ x = 1 \\ y = 1 \\ z = 2 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Les trois plans ont un seul point commun : $K(1\,;\,1\,;\,2)$.

  **À retenir.** Pour l’intersection de deux plans sécants, on résout le système des deux équations en prenant une inconnue comme paramètre. Le vecteur directeur obtenu est orthogonal aux deux vecteurs normaux : c’est une bonne vérification.
---
