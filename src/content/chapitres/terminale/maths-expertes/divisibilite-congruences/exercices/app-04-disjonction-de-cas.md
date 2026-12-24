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

  | Reste de $n$ | Écriture | Facteur multiple de $3$ |
  | --- | --- | --- |
  | $0$ | $n = 3q$ | $n = 3q$ |
  | $1$ | $n = 3q + 1$ | $n + 2 = 3q + 3 = 3(q + 1)$ |
  | $2$ | $n = 3q + 2$ | $n + 1 = 3q + 3 = 3(q + 1)$ |

  **Conclusion.** Dans les trois cas, l’un des facteurs est divisible par $3$, donc le produit $n(n + 1)(n + 2)$ aussi.

  > **2. Démarche.** On sépare pairs et impairs, puis on développe le carré.

  **Étape 1 : $n$ pair.** $n = 2m$, donc $n^2 = 4m^2$ : c’est de la forme $4k$, avec $k = m^2$.

  **Étape 2 : $n$ impair.** $n = 2m + 1$ :

  $$
  \begin{aligned}
  n^2 &= 4m^2 + 4m + 1 \\
  &= 4\left(m^2 + m\right) + 1.
  \end{aligned}
  $$

  C’est de la forme $4k + 1$, avec $k = m^2 + m$.

  **Conclusion.** Le carré d’un entier est toujours de la forme $4k$ ou $4k + 1$.

  > **3. Démarche.** D’après la question 2, chaque carré a pour reste $0$ ou $1$ modulo $4$ : on liste les sommes possibles.

  **Étape 1 : restes possibles.** D’après la question 2, $a^2$ et $b^2$ ont pour restes $0$ ou $1$ dans la division par $4$. Pour la somme :

  | Reste de $a^2$ | Reste de $b^2$ | Reste de $a^2 + b^2$ |
  | --- | --- | --- |
  | $0$ | $0$ | $0$ |
  | $0$ | $1$ | $1$ |
  | $1$ | $0$ | $1$ |
  | $1$ | $1$ | $2$ |

  **Conclusion.** Le reste $3$ n’apparaît jamais : un entier de la forme $4k + 3$ n’est jamais la somme de deux carrés d’entiers. C’est le cas par exemple de $7$, $11$, $15$ et $19$.

  **À retenir.** Quand une propriété dépend du reste de $n$ dans la division par $p$, on fait une disjonction de cas : $n = pq$, $pq + 1$, …, $pq + (p - 1)$. Les cas couvrent tous les entiers.
---
