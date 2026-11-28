---
titre: Limite infinie par comparaison
type: application
notion: Comparaison et encadrement
difficulte: Facile
ordre: 7

enonce: |
  Déterminer la limite en $+\infty$ de chacune des fonctions suivantes.

  1. $f(x) = x^2 + \cos x$
  2. $g(x) = -x + 2\sin x$
  3. $h(x) = x^3(2 + \sin x)$

indices:
  - |
    $\cos x$ et $\sin x$ n’ont pas de limite en $+\infty$, mais ils sont compris entre $-1$ et $1$. Minore ou majore la fonction par une fonction plus simple.
  - |
    Pour $h$ : $2 + \sin x \geq 1$, et pour $x > 0$ on peut multiplier par $x^3 > 0$ sans changer le sens de l’inégalité.

correction: |
  **1.** Pour tout réel $x$, $\cos x \geq -1$, donc $f(x) \geq x^2 - 1$. Comme $\lim\limits_{x \to +\infty} (x^2 - 1) = +\infty$, le théorème de comparaison donne $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **2.** Pour tout réel $x$, $\sin x \leq 1$, donc $2\sin x \leq 2$ et $g(x) \leq -x + 2$. Comme $\lim\limits_{x \to +\infty} (-x + 2) = -\infty$, le théorème de comparaison donne $\lim\limits_{x \to +\infty} g(x) = -\infty$.

  **3.** Pour tout réel $x$, $\sin x \geq -1$, donc $2 + \sin x \geq 1$. Pour $x > 0$, on multiplie par $x^3 > 0$ : $h(x) \geq x^3$. Comme $\lim\limits_{x \to +\infty} x^3 = +\infty$, le théorème de comparaison donne $\lim\limits_{x \to +\infty} h(x) = +\infty$.
---
