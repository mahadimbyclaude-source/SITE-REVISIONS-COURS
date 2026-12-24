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

  **Étape 1 : factorisation.** $1$ est une racine évidente, et $n^2 + 2n - 3 = (n - 1)(n + 3)$.

  *Vérification :* $n^2 + 3n - n - 3 = n^2 + 2n - 3$.

  **Étape 2 : cas $n = 1$.** Le nombre est égal à $0$, qui n’est pas premier.

  **Étape 3 : cas $n \geq 2$.** Les deux facteurs sont des entiers naturels non nuls, et $n + 3 \geq 5 > 1$. Le produit ne peut être premier que si l’autre facteur est égal à $1$ : $n - 1 = 1$, donc $n = 2$. On obtient alors $1 \times 5 = 5$, qui est premier.

  **Conclusion.** $n^2 + 2n - 3$ est premier si et seulement si $n = 2$.

  > **2. Démarche.** On développe en reconnaissant une identité remarquable.

  On regroupe $n^2 + 2$ pour reconnaître $(A + B)(A - B) = A^2 - B^2$, avec $A = n^2 + 2$ et $B = 2n$ :

  $$
  \begin{aligned}
  &\ \left(n^2 + 2 + 2n\right)\left(n^2 + 2 - 2n\right) \\
  =&\ \left(n^2 + 2\right)^2 - (2n)^2 \\
  =&\ n^4 + 4n^2 + 4 - 4n^2 \\
  =&\ n^4 + 4.
  \end{aligned}
  $$

  > **3. Démarche.** On compare les deux facteurs à $1$.

  **Étape 1 : comparer les facteurs à $1$.**

  - $n^2 - 2n + 2 = (n - 1)^2 + 1 \geq 1$, avec égalité si et seulement si $n = 1$.
  - $n^2 + 2n + 2 \geq 5 > 1$.

  **Étape 2 : cas $n = 1$.** $1^4 + 4 = 5$ est premier.

  **Étape 3 : cas $n \geq 2$.** Les deux facteurs sont strictement supérieurs à $1$ : $n^4 + 4$ n’est pas premier.

  **Conclusion.** $n^4 + 4$ est premier si et seulement si $n = 1$.

  *Exemple :* $3^4 + 4 = 85 = 17 \times 5$.

  > **4. Démarche.** On applique la question 3.

  $2026 \geq 2$. D’après la question 3, $2026^4 + 4$ n’est pas premier.

  **Conclusion.** Non. Il est par exemple divisible par $2026^2 - 2 \times 2026 + 2 = 2025^2 + 1$.

  *Autre méthode :* $2026^4 + 4$ est pair et strictement supérieur à $2$, donc il n’est pas premier.

  **À retenir.** Pour prouver qu’une expression $N(n)$ n’est pas première, on cherche à la factoriser en deux facteurs tous deux strictement supérieurs à $1$.
---
