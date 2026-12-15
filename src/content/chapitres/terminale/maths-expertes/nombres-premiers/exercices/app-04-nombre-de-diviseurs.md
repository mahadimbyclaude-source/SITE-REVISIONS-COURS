---
titre: Compter et lister des diviseurs
type: application
notion: Diviseurs et décomposition
difficulte: Moyen
ordre: 4

enonce: |
  1. Donner le nombre de diviseurs positifs de $360$, puis de $1001$.
  2. Lister les diviseurs positifs de $72$ à l’aide d’un tableau à double entrée.
  3. Déterminer le plus petit entier naturel ayant exactement $6$ diviseurs positifs.
  4. Montrer qu’un entier $n \geq 2$ a un nombre impair de diviseurs positifs si et seulement si c’est un carré parfait.

indices:
  - |
    Si $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$, le nombre de diviseurs est $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.
  - |
    Pour la question 3, $6 = 6$ ou $6 = 2 \times 3$ : $n = p^5$ ou $n = p^2 q$ avec $p \neq q$ premiers. Pour la question 4, un produit est impair si et seulement si tous ses facteurs le sont.

correction: |
  > **1. Démarche.** On décompose, puis on applique la formule $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.

  $360 = 2^3 \times 3^2 \times 5$ a $(3 + 1)(2 + 1)(1 + 1) = 24$ diviseurs positifs.

  $1001 = 7 \times 11 \times 13$ a $2 \times 2 \times 2 = 8$ diviseurs positifs.

  > **2. Démarche.** Les diviseurs de $72 = 2^3 \times 3^2$ sont les $2^a 3^b$ avec $0 \leq a \leq 3$ et $0 \leq b \leq 2$.

  | | $2^0$ | $2^1$ | $2^2$ | $2^3$ |
  | --- | --- | --- | --- | --- |
  | $3^0$ | $1$ | $2$ | $4$ | $8$ |
  | $3^1$ | $3$ | $6$ | $12$ | $24$ |
  | $3^2$ | $9$ | $18$ | $36$ | $72$ |

  On retrouve $4 \times 3 = 12$ diviseurs : $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$.

  > **3. Démarche.** On écrit $6$ comme produit de facteurs $\alpha_i + 1 \geq 2$, et on choisit les plus petits nombres premiers avec les plus grands exposants.

  Le nombre de diviseurs vaut $6$ si $n = p^5$ (un seul facteur) ou $n = p^2 q$ avec $p$, $q$ premiers distincts (car $6 = 3 \times 2$).

  - Le plus petit $p^5$ est $2^5 = 32$.
  - Le plus petit $p^2 q$ est $2^2 \times 3 = 12$ (devant $3^2 \times 2 = 18$).

  Le plus petit entier ayant $6$ diviseurs est $12$ : ses diviseurs sont $1, 2, 3, 4, 6, 12$.

  > **4. Démarche.** On traduit la parité du produit $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.

  Ce produit est impair si et seulement si chaque facteur $\alpha_i + 1$ est impair, c’est-à-dire si chaque $\alpha_i$ est pair. C’est exactement la condition pour que $n$ soit un carré parfait.

  Conclusion : $360$ a $24$ diviseurs, $1001$ en a $8$, $72$ en a $12$, le plus petit entier à $6$ diviseurs est $12$, et seuls les carrés parfaits ont un nombre impair de diviseurs.

  **À retenir.** Les diviseurs de $p_1^{\alpha_1} \cdots p_k^{\alpha_k}$ s’obtiennent en choisissant indépendamment chaque exposant entre $0$ et $\alpha_i$ : d’où leur nombre $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.
---
