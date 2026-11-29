---
titre: Convexité de la courbe en cloche
type: application
notion: Convexité
difficulte: Moyen
ordre: 11

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \mathrm{e}^{-x^2}$. Sa courbe, en forme de cloche, joue un grand rôle en probabilités.

  1. Calculer $f'(x)$ et dresser le tableau de variations de $f$ (sans les limites).
  2. Montrer que $f''(x) = (4x^2 - 2)\,\mathrm{e}^{-x^2}$.
  3. Étudier la convexité de $f$.
  4. Montrer que la courbe de $f$ a deux points d’inflexion, dont on donnera les coordonnées exactes.
  5. Déterminer une équation de la tangente à la courbe au point d’inflexion d’abscisse positive, et montrer qu’elle coupe l’axe des abscisses au point d’abscisse $\sqrt{2}$.

indices:
  - |
    Question 2 : $f'(x) = -2x\,\mathrm{e}^{-x^2}$ est un produit ; dérive-le avec $(uv)' = u'v + uv'$.
  - |
    Question 3 : $4x^2 - 2 = 2(2x^2 - 1)$, qui s’annule pour $x^2 = \dfrac{1}{2}$, c’est-à-dire $x = \pm\dfrac{\sqrt{2}}{2}$.

correction: |
  **1.** $f'(x) = -2x\,\mathrm{e}^{-x^2}$, qui a le signe de $-2x$ car l’exponentielle est strictement positive. $f$ est croissante sur $\interof{-\infty}{0}$ et décroissante sur $\interfo{0}{+\infty}$, avec un maximum $f(0) = 1$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & 1 & & \\
  f & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  **2.** Avec $u(x) = -2x$ et $v(x) = \mathrm{e}^{-x^2}$, on a $u'(x) = -2$ et $v'(x) = -2x\,\mathrm{e}^{-x^2}$, donc :

  $$
  f''(x) = -2\,\mathrm{e}^{-x^2} + (-2x)\left(-2x\,\mathrm{e}^{-x^2}\right) = (4x^2 - 2)\,\mathrm{e}^{-x^2}.
  $$

  **3.** $f''(x)$ a le signe de $4x^2 - 2$, polynôme du second degré de racines $-\dfrac{\sqrt{2}}{2}$ et $\dfrac{\sqrt{2}}{2}$, positif à l’extérieur des racines.

  - $f$ est convexe sur $\interof{-\infty}{-\frac{\sqrt{2}}{2}}$ et sur $\interfo{\frac{\sqrt{2}}{2}}{+\infty}$.
  - $f$ est concave sur $\interff{-\frac{\sqrt{2}}{2}}{\frac{\sqrt{2}}{2}}$.

  **4.** $f''$ s’annule en changeant de signe en $-\dfrac{\sqrt{2}}{2}$ et en $\dfrac{\sqrt{2}}{2}$. Comme $\left(\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{1}{2}$, on a $f\left(\pm\dfrac{\sqrt{2}}{2}\right) = \mathrm{e}^{-\frac{1}{2}}$. Les deux points d’inflexion sont $\left(-\dfrac{\sqrt{2}}{2}\,;\,\mathrm{e}^{-\frac{1}{2}}\right)$ et $\left(\dfrac{\sqrt{2}}{2}\,;\,\mathrm{e}^{-\frac{1}{2}}\right)$.

  **5.** $f'\left(\dfrac{\sqrt{2}}{2}\right) = -2 \times \dfrac{\sqrt{2}}{2}\,\mathrm{e}^{-\frac{1}{2}} = -\sqrt{2}\,\mathrm{e}^{-\frac{1}{2}}$. La tangente a pour équation :

  $$
  y = -\sqrt{2}\,\mathrm{e}^{-\frac{1}{2}}\left(x - \frac{\sqrt{2}}{2}\right) + \mathrm{e}^{-\frac{1}{2}} = \mathrm{e}^{-\frac{1}{2}}\left(-\sqrt{2}\,x + 1 + 1\right) = \mathrm{e}^{-\frac{1}{2}}\left(2 - \sqrt{2}\,x\right).
  $$

  Pour $y = 0$ : $2 - \sqrt{2}\,x = 0$, soit $x = \dfrac{2}{\sqrt{2}} = \sqrt{2}$. La tangente coupe l’axe des abscisses au point $\left(\sqrt{2}\,;\,0\right)$.
---
