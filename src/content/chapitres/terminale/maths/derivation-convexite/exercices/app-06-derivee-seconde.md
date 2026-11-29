---
titre: Calculer des dérivées secondes
type: application
notion: Dérivée seconde
difficulte: Facile
ordre: 6

enonce: |
  1. Pour chacune des fonctions suivantes, calculer $f'(x)$ puis $f''(x)$.
     1. $f(x) = x^4 - 2x^3 + 5x - 1$ sur $\R$.
     2. $g(x) = \mathrm{e}^{3x}$ sur $\R$.
     3. $h(x) = x\,\mathrm{e}^x$ sur $\R$.
     4. $k(x) = \dfrac{1}{x}$ sur $\interoo{0}{+\infty}$.
     5. $m(x) = (2x - 1)^5$ sur $\R$.
  2. Un objet se déplace sur un axe. Sa position à l’instant $t$ (en secondes), pour $t \in \interff{0}{5}$, est $x(t) = t^3 - 6t^2 + 9t$ (en mètres). Sa vitesse est $x'(t)$ et son accélération est $x''(t)$.
     1. Calculer la vitesse et l’accélération à l’instant $t$.
     2. À quels instants la vitesse est-elle nulle ?
     3. À quel instant l’accélération est-elle nulle ? Montrer que la vitesse est minimale à cet instant, et donner cette vitesse minimale.

indices:
  - |
    $f''$ est la dérivée de $f'$ : on dérive deux fois de suite. Pour $h$, dérive le produit, puis dérive à nouveau le résultat, qui est encore un produit.
  - |
    Question 2.c : l’accélération $x''(t)$ est la dérivée de la vitesse $x'(t)$. Son signe donne les variations de la vitesse.

correction: |
  **1.**

  1. $f'(x) = 4x^3 - 6x^2 + 5$ et $f''(x) = 12x^2 - 12x$.
  2. $g'(x) = 3\,\mathrm{e}^{3x}$ et $g''(x) = 9\,\mathrm{e}^{3x}$.
  3. $h'(x) = \mathrm{e}^x + x\,\mathrm{e}^x = (x + 1)\,\mathrm{e}^x$, puis $h''(x) = \mathrm{e}^x + (x + 1)\,\mathrm{e}^x = (x + 2)\,\mathrm{e}^x$.
  4. $k'(x) = -\dfrac{1}{x^2} = -x^{-2}$ et $k''(x) = 2x^{-3} = \dfrac{2}{x^3}$.
  5. $m'(x) = 5 \times 2 \times (2x - 1)^4 = 10(2x - 1)^4$ et $m''(x) = 10 \times 4 \times 2 \times (2x - 1)^3 = 80(2x - 1)^3$.

  **2.a.** La vitesse est $x'(t) = 3t^2 - 12t + 9$ et l’accélération est $x''(t) = 6t - 12$.

  **2.b.** $3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t - 1)(t - 3)$. La vitesse est nulle aux instants $t = 1$ et $t = 3$.

  **2.c.** $x''(t) = 0 \iff t = 2$. Pour $t < 2$, $x''(t) < 0$, donc la vitesse diminue ; pour $t > 2$, $x''(t) > 0$, donc elle augmente. La vitesse est minimale à l’instant $t = 2$, et vaut $x'(2) = 12 - 24 + 9 = -3$ mètres par seconde. Le signe négatif signifie qu’à cet instant l’objet recule.
---
