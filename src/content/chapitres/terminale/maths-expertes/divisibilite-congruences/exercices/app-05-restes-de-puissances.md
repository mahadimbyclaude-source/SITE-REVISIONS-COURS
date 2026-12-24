---
titre: Restes de puissances
type: application
notion: Congruences
difficulte: Facile
ordre: 5

enonce: |
  Déterminer le reste de la division euclidienne :

  1. de $2^{100}$ par $7$ ;
  2. de $3^{2026}$ par $8$ ;
  3. de $5^{43}$ par $6$ ;
  4. de $4^{2027}$ par $5$.

indices:
  - |
    Cherche une petite puissance congrue à $1$ (ou à $-1$) : par exemple $2^3 = 8 \equiv 1\;[7]$ et $3^2 = 9 \equiv 1\;[8]$.
  - |
    $5 \equiv -1\;[6]$ et $4 \equiv -1\;[5]$ : une puissance de $-1$ vaut $1$ ou $-1$ selon la parité de l’exposant. Attention, un reste doit être positif.

correction: |
  > **1. Démarche.** On cherche une puissance de $2$ congrue à $1$ modulo $7$, puis on divise l’exposant.

  **Étape 1 : puissance congrue à $1$.** $2^3 = 8 \equiv 1\;[7]$.

  **Étape 2 : division de l’exposant.** $100 = 3 \times 33 + 1$ :

  $$
  \begin{aligned}
  2^{100} &= \left(2^3\right)^{33} \times 2 \\
  &\equiv 1^{33} \times 2\;[7] \\
  &\equiv 2\;[7].
  \end{aligned}
  $$

  **Conclusion.** Comme $0 \leq 2 < 7$, le reste est $2$.

  > **2. Démarche.** $3^2 = 9 \equiv 1\;[8]$ : seules les puissances paires sont faciles.

  **Étape 1 : puissance congrue à $1$.** $3^2 = 9 \equiv 1\;[8]$.

  **Étape 2 : division de l’exposant.** $2026 = 2 \times 1013$ :

  $$
  \begin{aligned}
  3^{2026} &= \left(3^2\right)^{1013} \\
  &\equiv 1^{1013}\;[8] \\
  &\equiv 1\;[8].
  \end{aligned}
  $$

  **Conclusion.** Le reste est $1$.

  > **3. Démarche.** On remplace $5$ par un entier plus simple qui lui est congru : $5 \equiv -1\;[6]$.

  **Étape 1 : nombre plus simple.** $5 - (-1) = 6$, donc $5 \equiv -1\;[6]$.

  **Étape 2 : puissance.** $43$ est impair :

  $$
  5^{43} \equiv (-1)^{43} \equiv -1 \equiv 5\;[6].
  $$

  **Conclusion.** Comme $0 \leq 5 < 6$, le reste est $5$.

  > **4. Démarche.** Même idée : $4 \equiv -1\;[5]$.

  **Étape 1 : nombre plus simple.** $4 - (-1) = 5$, donc $4 \equiv -1\;[5]$.

  **Étape 2 : puissance.** $2027$ est impair :

  $$
  4^{2027} \equiv (-1)^{2027} \equiv -1 \equiv 4\;[5].
  $$

  **Conclusion.** Comme $0 \leq 4 < 5$, le reste est $4$.

  **À retenir.** Les congruences permettent de remplacer un nombre par un nombre plus simple qui lui est congru ($-1$ est souvent le meilleur choix). À la fin, on donne un reste entre $0$ et $n - 1$ : $-1$ se transforme en $n - 1$.
---
