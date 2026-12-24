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

  **Étape 1 : combinaison linéaire.**

  $$
  (n + 2) \times 1 + (n + 1) \times (-1) = 1.
  $$

  **Conclusion.** D’après le théorème de Bézout, $n + 1$ et $n + 2$ sont premiers entre eux.

  > **2. Démarche.** On élimine $n$ en multipliant $2n + 1$ par $3$ et $3n + 1$ par $2$.

  **Étape 1 : éliminer $n$.** $3 \times 2n = 6n$ et $2 \times 3n = 6n$, donc on multiplie $2n + 1$ par $3$ et $3n + 1$ par $2$ :

  $$
  \begin{aligned}
  3(2n + 1) - 2(3n + 1) &= 6n + 3 - 6n - 2 \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** D’après le théorème de Bézout, $2n + 1$ et $3n + 1$ sont premiers entre eux.

  > **3. Démarche.** On élimine $n$ avec les coefficients $7$ et $-5$.

  **Étape 1 : éliminer $n$.** $7 \times 5n = 35n$ et $5 \times 7n = 35n$ :

  $$
  \begin{aligned}
  & 7(5n + 3) - 5(7n + 4) \\
  =\ & 35n + 21 - 35n - 20 \\
  =\ & 1.
  \end{aligned}
  $$

  **Conclusion.** D’après le théorème de Bézout, $5n + 3$ et $7n + 4$ sont premiers entre eux.

  > **4. Démarche.** On cherche à la main des multiples de $14$ et $45$ qui diffèrent de $1$.

  **Étape 1 : multiples voisins.** $45 \times 5 = 225$ et $14 \times 16 = 224$ : ils diffèrent de $1$.

  **Étape 2 : relation de Bézout.**

  $$
  \begin{aligned}
  14 \times (-16) + 45 \times 5 &= -224 + 225 \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** Les coefficients $u = -16$ et $v = 5$ conviennent : $14$ et $45$ sont premiers entre eux.

  **À retenir.** Pour prouver que $\operatorname{PGCD}(a\,;\,b) = 1$, trouver $u$ et $v$ tels que $au + bv = 1$ suffit. Avec des expressions en $n$, on choisit les coefficients qui annulent les termes en $n$.
---
