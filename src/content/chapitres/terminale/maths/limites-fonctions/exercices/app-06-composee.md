---
titre: Limite d’une fonction composée
type: application
notion: Composition
difficulte: Moyen
ordre: 6

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \mathrm{e}^{1 - x}$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = \sqrt{\dfrac{2x + 1}{x + 3}}$, en $+\infty$.
  3. $h(x) = \mathrm{e}^{\frac{1}{x^2}}$, en $0$ puis en $+\infty$.
  4. $k(x) = \dfrac{1}{1 + \mathrm{e}^{-x}}$, en $+\infty$ puis en $-\infty$.

indices:
  - |
    Repère la fonction « intérieure », pose $X$ égal à cette expression et cherche la limite de $X$. Il reste alors une limite de référence en $X$.
  - |
    Par exemple, pour $h$ en $0$ : $X = \dfrac{1}{x^2}$ tend vers $+\infty$, et $\lim\limits_{X \to +\infty} \mathrm{e}^X = +\infty$.

correction: |
  **1.** On pose $X = 1 - x$.

  - Quand $x$ tend vers $+\infty$, $X$ tend vers $-\infty$ et $\lim\limits_{X \to -\infty} \mathrm{e}^X = 0$. Donc $\lim\limits_{x \to +\infty} f(x) = 0$.
  - Quand $x$ tend vers $-\infty$, $X$ tend vers $+\infty$ et $\lim\limits_{X \to +\infty} \mathrm{e}^X = +\infty$. Donc $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  **2.** On pose $X = \dfrac{2x + 1}{x + 3}$. En $+\infty$, $X$ a la même limite que $\dfrac{2x}{x} = 2$. Comme $\lim\limits_{X \to 2} \sqrt{X} = \sqrt{2}$, on obtient $\lim\limits_{x \to +\infty} g(x) = \sqrt{2}$.

  **3.** On pose $X = \dfrac{1}{x^2}$.

  - En $0$ : $x^2$ tend vers $0$ en restant positif, donc $X$ tend vers $+\infty$, et $\lim\limits_{x \to 0} h(x) = +\infty$. La droite d’équation $x = 0$ est asymptote verticale.
  - En $+\infty$ : $X$ tend vers $0$ et $\lim\limits_{X \to 0} \mathrm{e}^X = \mathrm{e}^0 = 1$. Donc $\lim\limits_{x \to +\infty} h(x) = 1$ : la droite d’équation $y = 1$ est asymptote horizontale.

  **4.** Par composition, $\mathrm{e}^{-x}$ tend vers $0$ en $+\infty$ (car $-x \to -\infty$) et vers $+\infty$ en $-\infty$ (car $-x \to +\infty$).

  - En $+\infty$ : le dénominateur tend vers $1$, donc $\lim\limits_{x \to +\infty} k(x) = 1$.
  - En $-\infty$ : le dénominateur tend vers $+\infty$, donc $\lim\limits_{x \to -\infty} k(x) = 0$.
---
