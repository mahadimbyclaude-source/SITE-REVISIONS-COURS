---
titre: Dériver l’exponentielle d’une fonction
type: application
notion: Dérivée d’une composée
difficulte: Facile
ordre: 4

enonce: |
  1. Calculer la dérivée de chacune des fonctions suivantes, sur l’intervalle indiqué.
     1. $f(x) = \mathrm{e}^{x^2 + x}$ sur $\R$.
     2. $g(x) = \mathrm{e}^{\frac{1}{x}}$ sur $\interoo{0}{+\infty}$.
     3. $h(x) = x\,\mathrm{e}^{-2x}$ sur $\R$.
     4. $k(x) = \mathrm{e}^{\sqrt{x}}$ sur $\interoo{0}{+\infty}$.
  2. Soit $F$ la fonction définie sur $\R$ par $F(x) = \mathrm{e}^{x^2 - 4x}$.
     1. Calculer $F'(x)$, puis dresser le tableau de variations de $F$ (sans les limites).
     2. Déterminer une équation de la tangente à la courbe de $F$ au point d’abscisse $0$.

indices:
  - |
    Formule : $\left(\mathrm{e}^u\right)' = u'\,\mathrm{e}^u$. Pour $k$, $u(x) = \sqrt{x}$ et $u'(x) = \dfrac{1}{2\sqrt{x}}$.
  - |
    Pour $h$, c’est un produit : $x$ fois $\mathrm{e}^{-2x}$, dont la dérivée est $-2\,\mathrm{e}^{-2x}$. Pour $F$, comme $\mathrm{e}^{u(x)} > 0$, le signe de $F'(x)$ est celui de $u'(x)$.

correction: |
  **1.**

  1. Avec $u(x) = x^2 + x$ et $u'(x) = 2x + 1$ : $f'(x) = (2x + 1)\,\mathrm{e}^{x^2 + x}$.
  2. Avec $u(x) = \dfrac{1}{x}$ et $u'(x) = -\dfrac{1}{x^2}$ : $g'(x) = -\dfrac{1}{x^2}\,\mathrm{e}^{\frac{1}{x}}$.
  3. Par produit : $h'(x) = 1 \times \mathrm{e}^{-2x} + x \times \left(-2\,\mathrm{e}^{-2x}\right) = (1 - 2x)\,\mathrm{e}^{-2x}$.
  4. Avec $u(x) = \sqrt{x}$ : $k'(x) = \dfrac{1}{2\sqrt{x}}\,\mathrm{e}^{\sqrt{x}} = \dfrac{\mathrm{e}^{\sqrt{x}}}{2\sqrt{x}}$.

  **2.a.** Avec $u(x) = x^2 - 4x$ et $u'(x) = 2x - 4$ : $F'(x) = (2x - 4)\,\mathrm{e}^{x^2 - 4x}$. Comme $\mathrm{e}^{x^2 - 4x} > 0$, $F'(x)$ a le signe de $2x - 4$, négatif pour $x < 2$ et positif pour $x > 2$. Le minimum est $F(2) = \mathrm{e}^{4 - 8} = \mathrm{e}^{-4}$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
  F'(x) & & - & 0 & + & \\
  \hline
   & & & & & \\
  F & & \searrow & & \nearrow & \\
   & & & \mathrm{e}^{-4} & & \\
  \hline
  \end{array}
  $$

  **2.b.** $F(0) = \mathrm{e}^0 = 1$ et $F'(0) = -4 \times \mathrm{e}^0 = -4$. La tangente a pour équation $y = -4(x - 0) + 1$, soit $y = -4x + 1$.
---
