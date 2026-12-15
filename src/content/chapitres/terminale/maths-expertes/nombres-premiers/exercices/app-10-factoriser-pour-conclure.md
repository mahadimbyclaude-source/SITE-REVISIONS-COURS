---
titre: Factoriser pour montrer qu’un nombre n’est pas premier
type: application
notion: Nombres premiers et factorisation
difficulte: Moyen
ordre: 10

enonce: |
  Soit $n$ un entier naturel non nul.

  1. Factoriser $n^2 + 2n - 3$. Pour quelles valeurs de $n$ ce nombre est-il premier ?
  2. Vérifier que $n^4 + 4 = \left(n^2 + 2n + 2\right)\left(n^2 - 2n + 2\right)$.
  3. En déduire que $n^4 + 4$ est premier si et seulement si $n = 1$.
  4. Le nombre $2026^4 + 4$ est-il premier ?

indices:
  - |
    $1$ est racine de $x^2 + 2x - 3$. Un produit de deux entiers naturels est premier seulement si l’un des facteurs vaut $1$ et l’autre est premier.
  - |
    Pour la question 3, $n^2 - 2n + 2 = (n - 1)^2 + 1$ : il vaut $1$ si et seulement si $n = 1$, et l’autre facteur est toujours plus grand.

correction: |
  > **1. Démarche.** On factorise, puis on cherche quand l’un des facteurs vaut $1$.

  $n^2 + 2n - 3 = (n - 1)(n + 3)$. Pour $n = 1$, ce nombre vaut $0$, qui n’est pas premier. Pour $n \geq 2$, les deux facteurs sont des entiers naturels et $n + 3 \geq 5 > 1$ ; le produit est premier si et seulement si $n - 1 = 1$ et $n + 3$ est premier. Pour $n = 2$, on obtient $1 \times 5 = 5$, premier.

  Donc $n^2 + 2n - 3$ est premier si et seulement si $n = 2$.

  > **2. Démarche.** On développe en reconnaissant une identité remarquable.

  $$
  \left(n^2 + 2 + 2n\right)\left(n^2 + 2 - 2n\right) = \left(n^2 + 2\right)^2 - (2n)^2 = n^4 + 4n^2 + 4 - 4n^2 = n^4 + 4.
  $$

  > **3. Démarche.** On compare les deux facteurs à $1$.

  On a $n^2 - 2n + 2 = (n - 1)^2 + 1 \geq 1$, avec égalité si et seulement si $n = 1$. Et $n^2 + 2n + 2 \geq 5 > 1$.

  - Si $n = 1$ : $n^4 + 4 = 5$, qui est premier.
  - Si $n \geq 2$ : les deux facteurs sont strictement supérieurs à $1$, donc $n^4 + 4$ a un diviseur strictement compris entre $1$ et lui-même : il n’est pas premier. Par exemple, $3^4 + 4 = 85 = 17 \times 5$.

  > **4. Démarche.** On applique la question 3.

  $2026 \neq 1$, donc $2026^4 + 4$ n’est pas premier : il est divisible par $2026^2 - 2 \times 2026 + 2 = 2025^2 + 1$. (Plus simplement, il est pair.)

  Conclusion : $n^2 + 2n - 3$ n’est premier que pour $n = 2$, et $n^4 + 4$ n’est premier que pour $n = 1$.

  **À retenir.** Pour prouver qu’une expression $N(n)$ n’est pas première, on cherche à la factoriser en deux facteurs tous deux strictement supérieurs à $1$.
---
