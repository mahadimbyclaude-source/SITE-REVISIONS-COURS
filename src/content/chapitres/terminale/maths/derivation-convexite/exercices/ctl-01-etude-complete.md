---
titre: Étude complète d’une fonction avec exponentielle
type: controle
difficulte: Moyen
duree_estimee: 45
chapitres_mobilises:
  - derivation-convexite
  - limites-fonctions
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = (x + 1)\,\mathrm{e}^{-x}$, et $\mathcal{C}$ sa courbe représentative.

  1. Déterminer la limite de $f$ en $-\infty$, puis en $+\infty$. Interpréter graphiquement la limite en $+\infty$.
  2. Montrer que $f'(x) = -x\,\mathrm{e}^{-x}$ pour tout réel $x$, puis dresser le tableau de variations de $f$.
  3. En déduire que, pour tout réel $x$, $x + 1 \leq \mathrm{e}^x$.
  4. Montrer que $f''(x) = (x - 1)\,\mathrm{e}^{-x}$. Étudier la convexité de $f$ et montrer que $\mathcal{C}$ admet un point d’inflexion $I$, dont on donnera les coordonnées.
  5. Montrer que la tangente $T$ à $\mathcal{C}$ en $I$ a pour équation $y = \dfrac{3 - x}{\mathrm{e}}$.
  6. Préciser la position de $\mathcal{C}$ par rapport à $T$. En déduire que, pour tout $x \geq 1$, $(x + 1)\,\mathrm{e}^{-x} \geq \dfrac{3 - x}{\mathrm{e}}$.

indices:
  - |
    Question 1 : en $+\infty$, développe $f(x) = x\,\mathrm{e}^{-x} + \mathrm{e}^{-x}$ et utilise les croissances comparées : $\lim\limits_{x \to +\infty} x\,\mathrm{e}^{-x} = 0$.
  - |
    Question 2 : la dérivée de $\mathrm{e}^{-x}$ est $-\mathrm{e}^{-x}$. Factorise par $\mathrm{e}^{-x}$. Question 3 : quel est le maximum de $f$ ?
  - |
    Question 6 : sur un intervalle où $f$ est convexe, la courbe est au-dessus de ses tangentes ; là où elle est concave, en dessous.

correction: |
  **1.** En $-\infty$ : $x + 1$ tend vers $-\infty$ et $-x$ vers $+\infty$, donc $\mathrm{e}^{-x}$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to -\infty} f(x) = -\infty$.

  En $+\infty$ : $f(x) = x\,\mathrm{e}^{-x} + \mathrm{e}^{-x}$. Par croissances comparées, $\lim\limits_{x \to +\infty} x\,\mathrm{e}^{-x} = 0$, et $\lim\limits_{x \to +\infty} \mathrm{e}^{-x} = 0$. Par somme, $\lim\limits_{x \to +\infty} f(x) = 0$ : l’axe des abscisses, d’équation $y = 0$, est **asymptote horizontale** à $\mathcal{C}$ en $+\infty$.

  **2.** Par produit, avec $u(x) = x + 1$ et $v(x) = \mathrm{e}^{-x}$ :

  $$
  f'(x) = 1 \times \mathrm{e}^{-x} + (x + 1) \times \left(-\mathrm{e}^{-x}\right) = \mathrm{e}^{-x}(1 - x - 1) = -x\,\mathrm{e}^{-x}.
  $$

  Comme $\mathrm{e}^{-x} > 0$, $f'(x)$ a le signe de $-x$. De plus $f(0) = 1$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & 1 & & \\
  f & & \nearrow & & \searrow & \\
   & -\infty & & & & 0 \\
  \hline
  \end{array}
  $$

  **3.** D’après le tableau, le maximum de $f$ sur $\R$ est $f(0) = 1$. Donc, pour tout réel $x$, $(x + 1)\,\mathrm{e}^{-x} \leq 1$. En multipliant par $\mathrm{e}^x > 0$, on obtient $x + 1 \leq \mathrm{e}^x$.

  **4.** On dérive $f'(x) = -x\,\mathrm{e}^{-x}$ comme un produit :

  $$
  f''(x) = -1 \times \mathrm{e}^{-x} + (-x) \times \left(-\mathrm{e}^{-x}\right) = (x - 1)\,\mathrm{e}^{-x}.
  $$

  $f''(x)$ a le signe de $x - 1$ : $f$ est **concave** sur $\interof{-\infty}{1}$ et **convexe** sur $\interfo{1}{+\infty}$. Comme $f''$ s’annule en changeant de signe en $1$ et que $f(1) = 2\,\mathrm{e}^{-1} = \dfrac{2}{\mathrm{e}}$, le point $I\left(1\,;\,\dfrac{2}{\mathrm{e}}\right)$ est un point d’inflexion de $\mathcal{C}$.

  **5.** $f'(1) = -\mathrm{e}^{-1} = -\dfrac{1}{\mathrm{e}}$. La tangente en $I$ a pour équation :

  $$
  y = -\frac{1}{\mathrm{e}}(x - 1) + \frac{2}{\mathrm{e}} = \frac{-x + 1 + 2}{\mathrm{e}} = \frac{3 - x}{\mathrm{e}}.
  $$

  **6.** Sur $\interof{-\infty}{1}$, $f$ est concave : $\mathcal{C}$ est en dessous de $T$. Sur $\interfo{1}{+\infty}$, $f$ est convexe : $\mathcal{C}$ est au-dessus de $T$. En particulier, pour tout $x \geq 1$, $f(x) \geq \dfrac{3 - x}{\mathrm{e}}$, c’est-à-dire $(x + 1)\,\mathrm{e}^{-x} \geq \dfrac{3 - x}{\mathrm{e}}$.
---
