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

  Dans $540 = 2^2 \times 3^3 \times 5$, les exposants de $3$ et de $5$ sont impairs. Le plus petit $k$ est $k = 3 \times 5 = 15$ : $540 \times 15 = 2^2 \times 3^4 \times 5^2 = (2 \times 3^2 \times 5)^2 = 90^2$.

  Il est bien minimal : si $540k$ est un carré, l’exposant de $3$ et celui de $5$ dans $540k$ sont pairs, donc $k$ contient au moins un facteur $3$ et un facteur $5$, et $k \geq 15$.

  > **2. Démarche.** On complète chaque exposant jusqu’au multiple de $3$ suivant.

  Il faut $2^3$, $3^3$ et $5^3$ : on multiplie par $2 \times 5^2 = 50$. Ainsi $540 \times 50 = 2^3 \times 3^3 \times 5^3 = 30^3 = 27\,000$, et $m = 50$ est minimal par le même raisonnement sur les exposants.

  > **3. Démarche.** Par l’absurde, on compare la parité des exposants de $3$ des deux côtés d’une égalité d’entiers.

  Supposons $\sqrt{540} = \dfrac{a}{b}$ avec $a$, $b$ entiers naturels non nuls. Alors $a^2 = 540b^2$. Dans la décomposition de $a^2$, l’exposant de $3$ est pair (le double de celui de $a$). Dans celle de $540b^2 = 2^2 \times 3^3 \times 5 \times b^2$, il vaut $3$ plus un nombre pair : il est impair. Par unicité de la décomposition, c’est impossible.

  Conclusion : $k = 15$ (avec $540 \times 15 = 90^2$), $m = 50$ (avec $540 \times 50 = 30^3$), et $\sqrt{540}$ est irrationnel.

  **À retenir.** Dans la décomposition d’un carré, tous les exposants sont pairs ; dans celle d’un cube, ils sont multiples de $3$. L’unicité de la décomposition permet de prouver des irrationalités.
---
