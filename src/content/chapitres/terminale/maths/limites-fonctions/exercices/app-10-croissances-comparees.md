---
titre: Utiliser les croissances comparées
type: application
notion: Exponentielle et croissances comparées
difficulte: Moyen
ordre: 10

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = x\,\mathrm{e}^{-x} + 1$, en $+\infty$.
  2. $g(x) = \mathrm{e}^x - x^3$, en $+\infty$.
  3. $h(x) = (x^2 + x)\,\mathrm{e}^x$, en $-\infty$.
  4. $k(x) = \dfrac{\mathrm{e}^{2x}}{x}$, en $+\infty$.

indices:
  - |
    Chaque fonction contient une forme indéterminée qui mélange une exponentielle et une puissance de $x$ : utilise les croissances comparées, après avoir factorisé ou développé si besoin.
  - |
    Pour $g$, factorise par $x^3$ : $g(x) = x^3\left(\dfrac{\mathrm{e}^x}{x^3} - 1\right)$. Pour $k$, pose $X = 2x$ : $\dfrac{\mathrm{e}^{2x}}{x} = 2 \times \dfrac{\mathrm{e}^X}{X}$.

correction: |
  **1.** Par croissances comparées, $\lim\limits_{x \to +\infty} x\,\mathrm{e}^{-x} = 0$. Par somme, $\lim\limits_{x \to +\infty} f(x) = 1$ : la droite d’équation $y = 1$ est asymptote horizontale en $+\infty$.

  **2.** On a une forme « $\infty - \infty$ ». Pour $x > 0$ :

  $$
  g(x) = x^3\left(\frac{\mathrm{e}^x}{x^3} - 1\right).
  $$

  Par croissances comparées, $\dfrac{\mathrm{e}^x}{x^3}$ tend vers $+\infty$, donc la parenthèse aussi. Par produit, $\lim\limits_{x \to +\infty} g(x) = +\infty$.

  **3.** On développe : $h(x) = x^2\,\mathrm{e}^x + x\,\mathrm{e}^x$. Par croissances comparées, $\lim\limits_{x \to -\infty} x^2\,\mathrm{e}^x = 0$ et $\lim\limits_{x \to -\infty} x\,\mathrm{e}^x = 0$. Par somme, $\lim\limits_{x \to -\infty} h(x) = 0$.

  **4.** Pour $x > 0$, on pose $X = 2x$, de sorte que $x = \dfrac{X}{2}$ :

  $$
  k(x) = \frac{\mathrm{e}^X}{\frac{X}{2}} = 2 \times \frac{\mathrm{e}^X}{X}.
  $$

  Quand $x$ tend vers $+\infty$, $X$ tend vers $+\infty$, et $\dfrac{\mathrm{e}^X}{X}$ tend vers $+\infty$ par croissances comparées. Donc $\lim\limits_{x \to +\infty} k(x) = +\infty$.
---
