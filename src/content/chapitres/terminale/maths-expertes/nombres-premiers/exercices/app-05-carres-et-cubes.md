---
titre: Rendre un nombre carré ou cube
type: application
notion: Décomposition en facteurs premiers
difficulte: Moyen
ordre: 5

enonce: |
  On donne $540 = 2^2 \times 3^3 \times 5$.

  1. Déterminer le plus petit entier naturel non nul $k$ tel que $540k$ soit un carré parfait. Préciser la racine carrée obtenue.
  2. Déterminer le plus petit entier naturel non nul $m$ tel que $540m$ soit le cube d’un entier. Préciser cet entier.
  3. Montrer que $\sqrt{540}$ n’est pas un nombre rationnel.

indices:
  - |
    Un entier est un carré si tous ses exposants sont pairs, un cube si tous ses exposants sont multiples de $3$. On complète les exposants au plus petit possible.
  - |
    Pour la question 3, si $\sqrt{540} = \dfrac{a}{b}$, alors $540b^2 = a^2$. Compare les exposants de $3$ dans les décompositions des deux membres.

correction: |
  > **1. Démarche.** On rend chaque exposant pair en ajoutant le moins possible.

  **Étape 1 : exposants à corriger.** Dans $540 = 2^2 \times 3^3 \times 5^1$, les exposants de $3$ et de $5$ sont impairs. Il faut au moins un facteur $3$ et un facteur $5$ de plus : $k = 3 \times 5 = 15$.

  **Étape 2 : vérification.**

  $$
  \begin{aligned}
  540 \times 15 &= 2^2 \times 3^4 \times 5^2 \\
  &= \left(2 \times 3^2 \times 5\right)^2 \\
  &= 90^2.
  \end{aligned}
  $$

  **Étape 3 : $k$ est le plus petit.** Si $540k$ est un carré, les exposants de $3$ et de $5$ y sont pairs. Donc $k$ contient au moins un facteur $3$ et un facteur $5$ : $k \geq 15$.

  **Conclusion.** $k = 15$, et la racine carrée de $540 \times 15$ est $90$.

  > **2. Démarche.** On complète chaque exposant jusqu’au multiple de $3$ suivant.

  **Étape 1 : exposants à corriger.** Dans un cube, tous les exposants sont des multiples de $3$ :

  | Facteur | Exposant dans $540$ | Multiple de $3$ suivant | À ajouter |
  | --- | --- | --- | --- |
  | $2$ | $2$ | $3$ | $1$ |
  | $3$ | $3$ | $3$ | $0$ |
  | $5$ | $1$ | $3$ | $2$ |

  Le plus petit $m$ est donc $m = 2^1 \times 5^2 = 50$.

  **Étape 2 : vérification.**

  $$
  \begin{aligned}
  540 \times 50 &= 2^3 \times 3^3 \times 5^3 \\
  &= (2 \times 3 \times 5)^3 \\
  &= 30^3.
  \end{aligned}
  $$

  **Conclusion.** $m = 50$, et $540 \times 50 = 27\,000$ est le cube de $30$.

  > **3. Démarche.** Par l’absurde, on compare la parité des exposants de $3$ des deux côtés d’une égalité d’entiers.

  **Étape 1 : supposition.** On suppose que $\sqrt{540}$ est rationnel : $\sqrt{540} = \dfrac{a}{b}$, avec $a$ et $b$ entiers naturels non nuls. On élève au carré : $a^2 = 540b^2$.

  **Étape 2 : exposant de $3$ dans chaque membre.**

  - Dans $a^2$, il est pair : c’est le double de l’exposant de $3$ dans $a$.
  - Dans $540b^2 = 2^2 \times 3^3 \times 5 \times b^2$, c’est $3$ plus un nombre pair : il est impair.

  **Étape 3 : contradiction.** Un même entier aurait deux décompositions différentes, ce qui contredit l’unicité de la décomposition en facteurs premiers.

  **Conclusion.** $\sqrt{540}$ n’est pas un nombre rationnel.

  **À retenir.** Dans la décomposition d’un carré, tous les exposants sont pairs ; dans celle d’un cube, ils sont multiples de $3$. L’unicité de la décomposition permet de prouver des irrationalités.
---
