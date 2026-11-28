---
titre: Démontrer une égalité par récurrence
type: application
notion: Raisonnement par récurrence
difficulte: Facile
ordre: 1

enonce: |
  Montrer par récurrence que, pour tout entier $n \geq 1$ :

  $$
  1 + 2 + 2^2 + \cdots + 2^{n-1} = 2^n - 1.
  $$

indices:
  - |
    Pour l’hérédité, écris la somme au rang $n + 1$ : c’est la somme au rang $n$, à laquelle on ajoute le terme $2^n$.
  - |
    Avec l’hypothèse de récurrence, la somme au rang $n + 1$ vaut $(2^n - 1) + 2^n$. Regroupe les deux $2^n$.

correction: |
  Pour tout entier $n \geq 1$, on note $P(n)$ : $1 + 2 + \cdots + 2^{n-1} = 2^n - 1$.

  **Initialisation.** Pour $n = 1$, la somme ne contient que le terme $2^0 = 1$, et $2^1 - 1 = 1$. Donc $P(1)$ est vraie.

  **Hérédité.** Soit $n \geq 1$ un entier tel que $P(n)$ est vraie. La somme au rang $n + 1$ s’arrête au terme $2^{(n+1)-1} = 2^n$. En utilisant l’hypothèse de récurrence :

  $$
  1 + 2 + \cdots + 2^{n-1} + 2^n = (2^n - 1) + 2^n = 2 \times 2^n - 1 = 2^{n+1} - 1.
  $$

  Donc $P(n+1)$ est vraie.

  **Conclusion.** La propriété est initialisée au rang $1$ et héréditaire. Pour tout entier $n \geq 1$, on a donc $1 + 2 + \cdots + 2^{n-1} = 2^n - 1$.
---
