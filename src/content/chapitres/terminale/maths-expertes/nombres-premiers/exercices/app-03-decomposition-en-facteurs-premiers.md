---
titre: Décomposer en produit de facteurs premiers
type: application
notion: Décomposition en facteurs premiers
difficulte: Facile
ordre: 3

enonce: |
  1. Décomposer en produit de facteurs premiers les entiers $540$, $1386$ et $4725$.
  2. En déduire $\operatorname{PGCD}(1386\,;\,4725)$, puis écrire la fraction $\dfrac{1386}{4725}$ sous forme irréductible.
  3. Les entiers $1386$ et $4725$ sont-ils des carrés parfaits ?

indices:
  - |
    Divise d’abord par $2$ autant que possible, puis par $3$, $5$, $7$, $11$… Le critère de divisibilité par $3$ (somme des chiffres) aide beaucoup.
  - |
    Le PGCD est le produit des facteurs premiers communs, avec le plus petit exposant. Un carré parfait a tous ses exposants pairs.

correction: |
  > **1. Démarche.** Divisions successives par les plus petits nombres premiers possibles.

  On divise par $2$ tant que c’est possible, puis par $3$, par $5$, etc.

  $$
  \begin{aligned}
  540 &= 2 \times 270 \\
  &= 2^2 \times 135 \\
  &= 2^2 \times 3 \times 45 \\
  &= 2^2 \times 3^3 \times 5
  \end{aligned}
  $$

  $$
  \begin{aligned}
  1\,386 &= 2 \times 693 \\
  &= 2 \times 3 \times 231 \\
  &= 2 \times 3^2 \times 77 \\
  &= 2 \times 3^2 \times 7 \times 11
  \end{aligned}
  $$

  $$
  \begin{aligned}
  4\,725 &= 3 \times 1\,575 \\
  &= 3^2 \times 525 \\
  &= 3^3 \times 175 \\
  &= 3^3 \times 5^2 \times 7
  \end{aligned}
  $$

  > **2. Démarche.** On garde les facteurs premiers communs avec le plus petit exposant, puis on simplifie par le PGCD.

  **Étape 1 : PGCD.** Les facteurs premiers communs sont $3$ et $7$. On les prend avec le plus petit exposant :

  | Facteur | Exposant dans $1\,386$ | Exposant dans $4\,725$ | Plus petit |
  | --- | --- | --- | --- |
  | $3$ | $2$ | $3$ | $2$ |
  | $7$ | $1$ | $1$ | $1$ |

  Donc $\operatorname{PGCD}(1\,386\,;\,4\,725) = 3^2 \times 7 = 63$.

  **Étape 2 : simplification.** $1\,386 = 63 \times 22$ et $4\,725 = 63 \times 75$ :

  $$
  \frac{1\,386}{4\,725} = \frac{63 \times 22}{63 \times 75} = \frac{22}{75}.
  $$

  **Conclusion.** La forme irréductible est $\dfrac{22}{75}$. En effet, $22 = 2 \times 11$ et $75 = 3 \times 5^2$ n’ont aucun facteur premier commun.

  > **3. Démarche.** Un entier est un carré parfait si et seulement si tous ses exposants sont pairs.

  **Étape 1 : critère.** Un entier est un carré parfait si et seulement si tous les exposants de sa décomposition sont pairs.

  **Étape 2 : application.**

  - $1\,386 = 2^1 \times 3^2 \times 7^1 \times 11^1$ : l’exposant de $2$ est impair.
  - $4\,725 = 3^3 \times 5^2 \times 7^1$ : l’exposant de $3$ est impair.

  **Conclusion.** Ni $1\,386$ ni $4\,725$ ne sont des carrés parfaits.

  **À retenir.** La décomposition en facteurs premiers donne d’un coup le PGCD, la forme irréductible d’une fraction et le caractère « carré parfait » d’un entier.
---
