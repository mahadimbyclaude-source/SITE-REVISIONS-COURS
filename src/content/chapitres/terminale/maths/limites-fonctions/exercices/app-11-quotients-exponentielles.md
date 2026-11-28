---
titre: Quotients et différences d’exponentielles
type: application
notion: Exponentielle et croissances comparées
difficulte: Moyen
ordre: 11

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \dfrac{\mathrm{e}^x + 1}{\mathrm{e}^x + 2}$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = \mathrm{e}^{2x} - 3\,\mathrm{e}^x$, en $+\infty$.
  3. $h(x) = \dfrac{\mathrm{e}^{2x} - 1}{\mathrm{e}^{2x} + \mathrm{e}^x}$, en $+\infty$ puis en $-\infty$.

indices:
  - |
    En $+\infty$, factorise par l’exponentielle qui « domine » ($\mathrm{e}^x$ ou $\mathrm{e}^{2x}$). En $-\infty$, les exponentielles tendent vers $0$ : il n’y a souvent plus d’indétermination.
  - |
    Pour $g$ : $\mathrm{e}^{2x} - 3\,\mathrm{e}^x = \mathrm{e}^x\left(\mathrm{e}^x - 3\right)$. Pour $h$ en $+\infty$, divise le numérateur et le dénominateur par $\mathrm{e}^{2x}$.

correction: |
  **1.** En $+\infty$, on a une forme « $\dfrac{\infty}{\infty}$ ». On factorise en haut et en bas par $\mathrm{e}^x > 0$ :

  $$
  f(x) = \frac{\mathrm{e}^x\left(1 + \mathrm{e}^{-x}\right)}{\mathrm{e}^x\left(1 + 2\,\mathrm{e}^{-x}\right)} = \frac{1 + \mathrm{e}^{-x}}{1 + 2\,\mathrm{e}^{-x}}.
  $$

  Comme $\mathrm{e}^{-x}$ tend vers $0$, $\lim\limits_{x \to +\infty} f(x) = 1$.

  En $-\infty$, $\mathrm{e}^x$ tend vers $0$ : pas d’indétermination, et $\lim\limits_{x \to -\infty} f(x) = \dfrac{0 + 1}{0 + 2} = \dfrac{1}{2}$.

  **2.** On a une forme « $\infty - \infty$ ». Comme $\mathrm{e}^{2x} = \left(\mathrm{e}^x\right)^2$, on factorise : $g(x) = \mathrm{e}^x\left(\mathrm{e}^x - 3\right)$. Les deux facteurs tendent vers $+\infty$, donc par produit $\lim\limits_{x \to +\infty} g(x) = +\infty$.

  **3.** En $+\infty$, on a une forme « $\dfrac{\infty}{\infty}$ ». On divise le numérateur et le dénominateur par $\mathrm{e}^{2x} > 0$, en utilisant $\dfrac{\mathrm{e}^x}{\mathrm{e}^{2x}} = \mathrm{e}^{-x}$ :

  $$
  h(x) = \frac{1 - \mathrm{e}^{-2x}}{1 + \mathrm{e}^{-x}}.
  $$

  Par composition, $\mathrm{e}^{-2x}$ et $\mathrm{e}^{-x}$ tendent vers $0$, donc $\lim\limits_{x \to +\infty} h(x) = 1$.

  En $-\infty$, $\mathrm{e}^{2x}$ et $\mathrm{e}^x$ tendent vers $0$ : le numérateur tend vers $-1$ et le dénominateur vers $0$ en restant strictement positif. Par quotient, $\lim\limits_{x \to -\infty} h(x) = -\infty$.
---
