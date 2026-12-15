---
titre: Montrer que deux entiers sont premiers entre eux
type: application
notion: Théorème de Bézout
difficulte: Facile
ordre: 2

enonce: |
  Soit $n$ un entier naturel. Montrer que les entiers suivants sont premiers entre eux.

  1. $n + 1$ et $n + 2$
  2. $2n + 1$ et $3n + 1$
  3. $5n + 3$ et $7n + 4$
  4. $14$ et $45$ (en donnant des coefficients de Bézout)

indices:
  - |
    D’après le théorème de Bézout, il suffit de trouver des entiers $u$ et $v$ tels que $au + bv = 1$.
  - |
    Choisis $u$ et $v$ pour que les termes en $n$ s’éliminent : par exemple, pour $2n + 1$ et $3n + 1$, multiplie par $3$ et par $2$.

correction: |
  > **1. Démarche.** On cherche une combinaison linéaire égale à $1$.

  $(n + 2) - (n + 1) = 1$, soit $(n + 1) \times (-1) + (n + 2) \times 1 = 1$. D’après le théorème de Bézout, $n + 1$ et $n + 2$ sont premiers entre eux.

  > **2. Démarche.** On élimine $n$ en multipliant $2n + 1$ par $3$ et $3n + 1$ par $2$.

  $3(2n + 1) - 2(3n + 1) = 6n + 3 - 6n - 2 = 1$. Donc $2n + 1$ et $3n + 1$ sont premiers entre eux.

  > **3. Démarche.** On élimine $n$ avec les coefficients $7$ et $-5$.

  $7(5n + 3) - 5(7n + 4) = 35n + 21 - 35n - 20 = 1$. Donc $5n + 3$ et $7n + 4$ sont premiers entre eux.

  > **4. Démarche.** On cherche à la main des multiples de $14$ et $45$ qui diffèrent de $1$.

  $14 \times 16 = 224$ et $45 \times 5 = 225$ : $45 \times 5 + 14 \times (-16) = 1$. Les coefficients $u = -16$ (pour $14$) et $v = 5$ (pour $45$) conviennent, et $14$ et $45$ sont premiers entre eux.

  Conclusion : dans les quatre cas, une combinaison linéaire à coefficients entiers vaut $1$, donc les deux entiers sont premiers entre eux.

  **À retenir.** Pour prouver que $\operatorname{PGCD}(a\,;\,b) = 1$, trouver $u$ et $v$ tels que $au + bv = 1$ suffit. Avec des expressions en $n$, on choisit les coefficients qui annulent les termes en $n$.
---
