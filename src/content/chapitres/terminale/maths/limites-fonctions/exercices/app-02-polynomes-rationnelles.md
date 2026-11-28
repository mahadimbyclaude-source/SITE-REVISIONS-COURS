---
titre: Polynômes et fonctions rationnelles en l’infini
type: application
notion: Opérations et formes indéterminées
difficulte: Facile
ordre: 2

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = -2x^3 + x^2 - 7$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = \dfrac{3x^2 - x + 1}{x^2 + 4}$, en $+\infty$.
  3. $h(x) = \dfrac{x + 5}{2x^2 - 1}$, en $-\infty$.
  4. $k(x) = \dfrac{x^3 - 1}{4 - x}$, en $+\infty$.

indices:
  - |
    En l’infini, un polynôme a la même limite que son terme de plus haut degré ; un quotient de polynômes, la même limite que le quotient de leurs termes de plus haut degré.
  - |
    Par exemple, pour $k$ : $\dfrac{x^3}{-x} = -x^2$. Attention au signe des puissances impaires en $-\infty$.

correction: |
  **1.** En l’infini, $f(x)$ a la même limite que son terme de plus haut degré, $-2x^3$.

  - En $+\infty$ : $x^3$ tend vers $+\infty$, donc $\lim\limits_{x \to +\infty} f(x) = \lim\limits_{x \to +\infty} (-2x^3) = -\infty$.
  - En $-\infty$ : $x^3$ tend vers $-\infty$, donc $\lim\limits_{x \to -\infty} f(x) = \lim\limits_{x \to -\infty} (-2x^3) = +\infty$.

  **2.** $g(x)$ a la même limite en $+\infty$ que $\dfrac{3x^2}{x^2} = 3$. Donc $\lim\limits_{x \to +\infty} g(x) = 3$ : la droite d’équation $y = 3$ est asymptote horizontale en $+\infty$.

  **3.** $h(x)$ a la même limite en $-\infty$ que $\dfrac{x}{2x^2} = \dfrac{1}{2x}$, qui tend vers $0$. Donc $\lim\limits_{x \to -\infty} h(x) = 0$.

  **4.** $k(x)$ a la même limite en $+\infty$ que $\dfrac{x^3}{-x} = -x^2$, qui tend vers $-\infty$. Donc $\lim\limits_{x \to +\infty} k(x) = -\infty$.
---
