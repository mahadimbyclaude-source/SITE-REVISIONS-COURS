---
titre: Limites avec l’exponentielle sans indétermination
type: application
notion: Exponentielle et croissances comparées
difficulte: Facile
ordre: 9

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \mathrm{e}^x + x^2$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = 3 - 2\,\mathrm{e}^{-x}$, en $+\infty$ puis en $-\infty$.
  3. $h(x) = (x - 1)\,\mathrm{e}^x$, en $+\infty$.
  4. $k(x) = \dfrac{1}{\mathrm{e}^x - 1}$, en $0$, à gauche et à droite.

indices:
  - |
    Rappelle-toi : $\lim\limits_{x \to +\infty} \mathrm{e}^x = +\infty$ et $\lim\limits_{x \to -\infty} \mathrm{e}^x = 0$. Pour $\mathrm{e}^{-x}$, pose $X = -x$.
  - |
    Pour $k$, $\mathrm{e}^x - 1$ tend vers $0$ en $0$. Son signe : $\mathrm{e}^x > 1$ si $x > 0$ et $\mathrm{e}^x < 1$ si $x < 0$.

correction: |
  **1.** En $+\infty$, $\mathrm{e}^x$ et $x^2$ tendent vers $+\infty$ : par somme, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  En $-\infty$, $\mathrm{e}^x$ tend vers $0$ et $x^2$ vers $+\infty$ : par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  **2.** En $+\infty$, $-x$ tend vers $-\infty$, donc $\mathrm{e}^{-x}$ tend vers $0$ (composée) et $\lim\limits_{x \to +\infty} g(x) = 3$. La droite d’équation $y = 3$ est asymptote horizontale en $+\infty$.

  En $-\infty$, $-x$ tend vers $+\infty$, donc $\mathrm{e}^{-x}$ tend vers $+\infty$ et $\lim\limits_{x \to -\infty} g(x) = -\infty$.

  **3.** En $+\infty$, $x - 1$ et $\mathrm{e}^x$ tendent vers $+\infty$ : par produit, $\lim\limits_{x \to +\infty} h(x) = +\infty$.

  **4.** En $0$, $\mathrm{e}^x - 1$ tend vers $\mathrm{e}^0 - 1 = 0$. L’exponentielle est strictement croissante et $\mathrm{e}^0 = 1$, donc :

  - si $x > 0$, $\mathrm{e}^x - 1 > 0$ : $\lim\limits_{x \to 0^+} k(x) = +\infty$ ;
  - si $x < 0$, $\mathrm{e}^x - 1 < 0$ : $\lim\limits_{x \to 0^-} k(x) = -\infty$.

  La droite d’équation $x = 0$ est asymptote verticale à la courbe de $k$.
---
