---
titre: Limites de suites à l’aide de fonctions
type: application
notion: Limites de fonctions et suites
difficulte: Facile
ordre: 12

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$.

  1. $u_n = \dfrac{3n^2 + 1}{n^2 + n}$
  2. $v_n = n^2\,\mathrm{e}^{-n}$
  3. $w_n = \mathrm{e}^{\frac{n + 1}{n}}$

indices:
  - |
    Si $u_n = f(n)$ et si $f$ a une limite $\ell$ en $+\infty$, alors $(u_n)$ tend aussi vers $\ell$. Introduis la fonction $f$ correspondant à chaque suite.
  - |
    Pour $v_n$, pense aux croissances comparées : $\lim\limits_{x \to +\infty} x^2\,\mathrm{e}^{-x} = 0$. Pour $w_n$, l’exposant $\dfrac{n + 1}{n}$ tend vers $1$.

correction: |
  **1.** On a $u_n = f(n)$ avec $f(x) = \dfrac{3x^2 + 1}{x^2 + x}$. En $+\infty$, $f(x)$ a la même limite que $\dfrac{3x^2}{x^2} = 3$. Donc $\lim\limits_{n \to +\infty} u_n = 3$.

  **2.** On a $v_n = g(n)$ avec $g(x) = x^2\,\mathrm{e}^{-x} = \dfrac{x^2}{\mathrm{e}^x}$. Par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^2} = +\infty$, donc son inverse tend vers $0$ : $\lim\limits_{x \to +\infty} g(x) = 0$. Ainsi $\lim\limits_{n \to +\infty} v_n = 0$.

  **3.** La suite $\left(\dfrac{n + 1}{n}\right) = \left(1 + \dfrac{1}{n}\right)$ tend vers $1$, et $\lim\limits_{x \to 1} \mathrm{e}^x = \mathrm{e}^1 = \mathrm{e}$. Donc $\lim\limits_{n \to +\infty} w_n = \mathrm{e}$.
---
