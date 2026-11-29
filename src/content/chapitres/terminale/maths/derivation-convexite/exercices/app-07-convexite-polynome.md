---
titre: Convexité et point d’inflexion d’un polynôme
type: application
notion: Convexité
difficulte: Facile
ordre: 7

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 6x^2 + 9x + 1$, et $\mathcal{C}$ sa courbe.

  1. Calculer $f'(x)$ et $f''(x)$.
  2. Étudier la convexité de $f$.
  3. Montrer que $\mathcal{C}$ admet un point d’inflexion $I$, dont on donnera les coordonnées.
  4. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ en $I$.
  5. Vérifier que $f(x) - (-3x + 9) = (x - 2)^3$ pour tout réel $x$. Retrouver ainsi la position de $\mathcal{C}$ par rapport à $T$.
  6. Même étude de la convexité et des points d’inflexion pour la fonction $g$ définie sur $\R$ par $g(x) = x^4 - 6x^2$.

indices:
  - |
    $f$ est convexe là où $f''(x) \geq 0$ et concave là où $f''(x) \leq 0$. Un point d’inflexion se trouve là où $f''$ s’annule **en changeant de signe**.
  - |
    Question 6 : $g''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$. Fais un tableau de signes.

correction: |
  **1.** $f'(x) = 3x^2 - 12x + 9$ et $f''(x) = 6x - 12 = 6(x - 2)$.

  **2.** $f''(x) \leq 0$ pour $x \leq 2$ et $f''(x) \geq 0$ pour $x \geq 2$. Donc $f$ est **concave** sur $\interof{-\infty}{2}$ et **convexe** sur $\interfo{2}{+\infty}$.

  **3.** $f''$ s’annule en changeant de signe en $2$, et $f(2) = 8 - 24 + 18 + 1 = 3$. Le point $I(2\,;\,3)$ est un point d’inflexion de $\mathcal{C}$.

  **4.** $f'(2) = 12 - 24 + 9 = -3$. La tangente $T$ a pour équation $y = -3(x - 2) + 3$, soit $y = -3x + 9$.

  **5.** D’une part, $f(x) - (-3x + 9) = x^3 - 6x^2 + 12x - 8$. D’autre part, $(x - 2)^3 = (x^2 - 4x + 4)(x - 2) = x^3 - 6x^2 + 12x - 8$. Les deux expressions sont égales.

  Pour $x \leq 2$, $(x - 2)^3 \leq 0$ : $\mathcal{C}$ est en dessous de $T$, ce qui est cohérent avec la concavité. Pour $x \geq 2$, $(x - 2)^3 \geq 0$ : $\mathcal{C}$ est au-dessus de $T$, ce qui est cohérent avec la convexité. La courbe traverse bien sa tangente en $I$.

  **6.** $g'(x) = 4x^3 - 12x$ et $g''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$, positif à l’extérieur des racines $-1$ et $1$.

  | $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $g''(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

  $g$ est convexe sur $\interof{-\infty}{-1}$ et sur $\interfo{1}{+\infty}$, concave sur $\interff{-1}{1}$. Comme $g''$ change de signe en $-1$ et en $1$, et que $g(-1) = g(1) = 1 - 6 = -5$, la courbe de $g$ a deux points d’inflexion : $(-1\,;\,-5)$ et $(1\,;\,-5)$.
---
