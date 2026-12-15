---
titre: Raisonner selon le reste
type: application
notion: Division euclidienne
difficulte: Moyen
ordre: 4

enonce: |
  1. Montrer que, pour tout entier naturel $n$, le produit $n(n + 1)(n + 2)$ est divisible par $3$, en distinguant les cas selon le reste de $n$ dans la division par $3$.
  2. Montrer que le carré d’un entier est toujours de la forme $4k$ ou $4k + 1$.
  3. En déduire qu’un entier de la forme $4k + 3$ n’est jamais la somme de deux carrés d’entiers.

indices:
  - |
    Tout entier $n$ s’écrit $3q$, $3q + 1$ ou $3q + 2$. Dans chaque cas, l’un des trois facteurs est un multiple de $3$.
  - |
    Pour la question 2, distingue $n$ pair ($n = 2m$) et $n$ impair ($n = 2m + 1$). Pour la question 3, liste les restes possibles de $a^2 + b^2$ modulo $4$.

correction: |
  > **1. Démarche.** Il n’y a que trois restes possibles dans la division par $3$ : on traite les trois cas.

  - Si $n = 3q$, le facteur $n$ est multiple de $3$.
  - Si $n = 3q + 1$, alors $n + 2 = 3q + 3 = 3(q + 1)$ est multiple de $3$.
  - Si $n = 3q + 2$, alors $n + 1 = 3(q + 1)$ est multiple de $3$.

  Dans tous les cas, un des facteurs est divisible par $3$, donc le produit aussi.

  > **2. Démarche.** On sépare pairs et impairs, puis on développe le carré.

  - Si $n = 2m$, $n^2 = 4m^2$, de la forme $4k$.
  - Si $n = 2m + 1$, $n^2 = 4m^2 + 4m + 1 = 4\left(m^2 + m\right) + 1$, de la forme $4k + 1$.

  > **3. Démarche.** D’après la question 2, chaque carré a pour reste $0$ ou $1$ modulo $4$ : on liste les sommes possibles.

  Si $a^2$ et $b^2$ ont pour restes $0$ ou $1$, alors $a^2 + b^2$ a pour reste $0 + 0 = 0$, $0 + 1 = 1$ ou $1 + 1 = 2$ dans la division par $4$, jamais $3$. Un entier de la forme $4k + 3$ n’est donc jamais la somme de deux carrés.

  Exemple : $7$, $11$, $15$, $19$… ne sont pas des sommes de deux carrés.

  Conclusion : $n(n + 1)(n + 2)$ est toujours multiple de $3$, un carré est de la forme $4k$ ou $4k + 1$, et un entier de la forme $4k + 3$ n’est jamais somme de deux carrés.

  **À retenir.** Quand une propriété dépend du reste de $n$ dans la division par $p$, on fait une disjonction de cas : $n = pq$, $pq + 1$, …, $pq + (p - 1)$. Les cas couvrent tous les entiers.
---
