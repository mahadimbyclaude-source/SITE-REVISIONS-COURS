---
titre: Limite en une valeur interdite
type: application
notion: Limite en un réel
difficulte: Moyen
ordre: 4

enonce: |
  1. Soit $f(x) = \dfrac{1 - 3x}{x + 2}$ sur $\R \setminus \{-2\}$. Déterminer les limites de $f$ en $-2$ (à gauche et à droite), en $-\infty$ et en $+\infty$. En déduire les asymptotes de sa courbe.
  2. Soit $g(x) = \dfrac{x + 1}{(x - 1)^2}$ sur $\R \setminus \{1\}$. Déterminer la limite de $g$ en $1$.
  3. Soit $h(x) = \dfrac{x}{x^2 - 4}$. Déterminer les limites de $h$ en $2$, à gauche et à droite.

indices:
  - |
    Calcule d’abord la limite du numérateur : si elle est non nulle et que le dénominateur tend vers $0$, la limite est infinie. Son signe dépend du signe du dénominateur.
  - |
    $(x - 1)^2$ est strictement positif des deux côtés de $1$. Pour $h$, factorise $x^2 - 4 = (x - 2)(x + 2)$ : près de $2$, le facteur $x + 2$ est positif.

correction: |
  **1.** En $-2$, le numérateur tend vers $1 - 3 \times (-2) = 7 > 0$ et le dénominateur $x + 2$ tend vers $0$.

  - Si $x > -2$, alors $x + 2 > 0$ : $\lim\limits_{x \to -2^+} f(x) = +\infty$.
  - Si $x < -2$, alors $x + 2 < 0$ : $\lim\limits_{x \to -2^-} f(x) = -\infty$.

  En $\pm\infty$, $f(x)$ a la même limite que $\dfrac{-3x}{x} = -3$ : $\lim\limits_{x \to -\infty} f(x) = \lim\limits_{x \to +\infty} f(x) = -3$.

  La courbe de $f$ admet une asymptote verticale d’équation $x = -2$ et une asymptote horizontale d’équation $y = -3$ (en $-\infty$ et en $+\infty$).

  **2.** En $1$, le numérateur tend vers $2 > 0$ et le dénominateur $(x - 1)^2$ tend vers $0$ en restant strictement positif, des deux côtés. Donc $\lim\limits_{x \to 1} g(x) = +\infty$ : la droite d’équation $x = 1$ est asymptote verticale.

  **3.** La fonction $h$ est définie sur $\R \setminus \{-2\,;\,2\}$, et $x^2 - 4 = (x - 2)(x + 2)$. En $2$, le numérateur tend vers $2 > 0$ et le dénominateur tend vers $0$. Près de $2$, $x + 2 > 0$, donc le dénominateur a le signe de $x - 2$ :

  - si $x > 2$, le dénominateur est positif : $\lim\limits_{x \to 2^+} h(x) = +\infty$ ;
  - si $x < 2$ (et proche de $2$), il est négatif : $\lim\limits_{x \to 2^-} h(x) = -\infty$.
---
