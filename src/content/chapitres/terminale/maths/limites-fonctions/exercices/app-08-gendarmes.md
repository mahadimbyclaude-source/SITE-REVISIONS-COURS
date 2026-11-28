---
titre: Limite finie par encadrement
type: application
notion: Comparaison et encadrement
difficulte: Moyen
ordre: 8

enonce: |
  Déterminer la limite en $+\infty$ de chacune des fonctions suivantes.

  1. $f(x) = \dfrac{3 + \sin x}{x}$
  2. $g(x) = \dfrac{x + \cos x}{x + 1}$
  3. $h(x) = \dfrac{2x - \sin x}{x}$

indices:
  - |
    Encadre d’abord $\sin x$ ou $\cos x$ entre $-1$ et $1$, puis divise par le dénominateur, qui est strictement positif pour $x > 0$.
  - |
    Pour $g$ : $\dfrac{x - 1}{x + 1} \leq g(x) \leq \dfrac{x + 1}{x + 1} = 1$. Pour $h$, sépare la fraction : $h(x) = 2 - \dfrac{\sin x}{x}$.

correction: |
  **1.** Pour tout réel $x$, $-1 \leq \sin x \leq 1$, donc $2 \leq 3 + \sin x \leq 4$. Pour $x > 0$, en divisant par $x$ :

  $$
  \frac{2}{x} \leq f(x) \leq \frac{4}{x}.
  $$

  Les deux fonctions qui encadrent $f$ tendent vers $0$ en $+\infty$. D’après le théorème des gendarmes, $\lim\limits_{x \to +\infty} f(x) = 0$.

  **2.** Pour tout réel $x$, $-1 \leq \cos x \leq 1$, donc $x - 1 \leq x + \cos x \leq x + 1$. Pour $x > 0$, on divise par $x + 1 > 0$ :

  $$
  \frac{x - 1}{x + 1} \leq g(x) \leq 1.
  $$

  En $+\infty$, $\dfrac{x - 1}{x + 1}$ a la même limite que $\dfrac{x}{x} = 1$. D’après le théorème des gendarmes, $\lim\limits_{x \to +\infty} g(x) = 1$.

  **3.** Pour $x > 0$, $h(x) = \dfrac{2x}{x} - \dfrac{\sin x}{x} = 2 - \dfrac{\sin x}{x}$. Comme $-\dfrac{1}{x} \leq \dfrac{\sin x}{x} \leq \dfrac{1}{x}$, le théorème des gendarmes donne $\lim\limits_{x \to +\infty} \dfrac{\sin x}{x} = 0$. Par somme, $\lim\limits_{x \to +\infty} h(x) = 2$.
---
