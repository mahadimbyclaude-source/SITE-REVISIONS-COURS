---
titre: Une équation de degré 3 à trois solutions
type: application
notion: Unique solution d’une équation
difficulte: Moyen
ordre: 8

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 3x + 1$.

  1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
  2. Calculer $f'(x)$ et dresser le tableau de variations complet de $f$.
  3. Montrer que l’équation $f(x) = 0$ admet exactement trois solutions $\alpha < \beta < \gamma$.
  4. Donner, pour chacune, un intervalle d’amplitude $1$ qui la contient, puis encadrer $\beta$ à $10^{-1}$ près.

indices:
  - |
    $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. Calcule $f(-1)$ et $f(1)$ pour compléter le tableau.
  - |
    Question 3 : applique le corollaire du théorème des valeurs intermédiaires sur chacun des trois intervalles $\interof{-\infty}{-1}$, $\interff{-1}{1}$ et $\interfo{1}{+\infty}$.

correction: |
  **1.** Un polynôme a la même limite que son terme de plus haut degré : $\lim\limits_{x \to -\infty} f(x) = \lim\limits_{x \to -\infty} x^3 = -\infty$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **2.** $f$ est dérivable sur $\R$ et $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. C’est un trinôme de racines $-1$ et $1$, positif à l’extérieur des racines. De plus $f(-1) = -1 + 3 + 1 = 3$ et $f(1) = 1 - 3 + 1 = -1$.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 3 & & & & +\infty \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & -\infty & & & & -1 & & \\
  \hline
  \end{array}
  $$

  **3.** La fonction $f$ est continue sur $\R$ (polynôme).

  - Sur $\interof{-\infty}{-1}$, $f$ est strictement croissante, de $-\infty$ à $3$. Comme $0 \in \interoo{-\infty}{3}$, l’équation $f(x) = 0$ y a une unique solution $\alpha$.
  - Sur $\interff{-1}{1}$, $f$ est strictement décroissante, de $3$ à $-1$. Comme $0 \in \interff{-1}{3}$, une unique solution $\beta$.
  - Sur $\interfo{1}{+\infty}$, $f$ est strictement croissante, de $-1$ à $+\infty$ : une unique solution $\gamma$.

  Les bornes $-1$ et $1$ ne sont pas solutions ($f(-1) = 3$, $f(1) = -1$), donc ces trois solutions sont distinctes, et il n’y en a pas d’autre : l’équation $f(x) = 0$ a exactement trois solutions.

  **4.** $f(-2) = -8 + 6 + 1 = -1 < 0$ et $f(-1) = 3 > 0$, donc $-2 < \alpha < -1$. $f(0) = 1 > 0$ et $f(1) = -1 < 0$, donc $0 < \beta < 1$. $f(1) = -1 < 0$ et $f(2) = 8 - 6 + 1 = 3 > 0$, donc $1 < \gamma < 2$.

  Pour $\beta$, avec un pas de $0,1$ : $f(0,3) = 0,027 - 0,9 + 1 = 0,127 > 0$ et $f(0,4) = 0,064 - 1,2 + 1 = -0,136 < 0$. Donc $0,3 < \beta < 0,4$.
---
