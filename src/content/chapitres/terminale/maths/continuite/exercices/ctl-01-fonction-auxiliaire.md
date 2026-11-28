---
titre: Fonction auxiliaire et minimum d’une fonction
type: controle
difficulte: Moyen
duree_estimee: 45
chapitres_mobilises:
  - continuite
  - limites-fonctions
  - Dérivation (Première)
ordre: 1

enonce: |
  **Partie A.** Soit $g$ la fonction définie sur $\interfo{0}{+\infty}$ par $g(x) = x\,\mathrm{e}^x - 1$.

  1. Calculer $g'(x)$ et étudier les variations de $g$. Déterminer la limite de $g$ en $+\infty$.
  2. Montrer que l’équation $g(x) = 0$ admet une unique solution $\alpha$ dans $\interfo{0}{+\infty}$, et que $0,56 < \alpha < 0,57$.
  3. En déduire le signe de $g(x)$ selon les valeurs de $x$.

  **Partie B.** Soit $f$ la fonction définie sur $\interfo{0}{+\infty}$ par $f(x) = (x - 1)\,\mathrm{e}^x - x$.

  1. Montrer que, pour tout $x \geq 0$, $f'(x) = g(x)$.
  2. Déterminer la limite de $f$ en $+\infty$, puis dresser le tableau de variations de $f$.
  3. Montrer que $f(\alpha) = 1 - \alpha - \dfrac{1}{\alpha}$.
  4. Étudier les variations de $h : x \mapsto x + \dfrac{1}{x}$ sur $\interof{0}{1}$, puis en déduire un encadrement de $f(\alpha)$ d’amplitude $0,03$.
  5. Montrer que l’équation $f(x) = 0$ admet une unique solution $\beta$ dans $\interfo{0}{+\infty}$, et donner un encadrement de $\beta$ à $10^{-1}$ près.

indices:
  - |
    Partie A : $g'(x) = (x + 1)\,\mathrm{e}^x$ est strictement positif. Calcule $g(0)$, puis $g(0,56)$ et $g(0,57)$ à la calculatrice. Partie B, question 1 : dérive le produit $(x - 1)\,\mathrm{e}^x$.
  - |
    Partie B, question 3 : $g(\alpha) = 0$ donne $\alpha\,\mathrm{e}^{\alpha} = 1$, donc $\mathrm{e}^{\alpha} = \dfrac{1}{\alpha}$. Remplace dans $f(\alpha)$.
  - |
    Partie B, question 4 : $h$ est décroissante sur $\interof{0}{1}$, donc elle renverse l’ordre. Question 5 : sur $\interff{0}{\alpha}$, $f$ reste négative ; travaille sur $\interfo{\alpha}{+\infty}$.

correction: |
  **Partie A.**

  **1.** $g$ est dérivable sur $\interfo{0}{+\infty}$ et $g'(x) = 1 \times \mathrm{e}^x + x\,\mathrm{e}^x = (x + 1)\,\mathrm{e}^x$. Pour $x \geq 0$, $x + 1 > 0$ et $\mathrm{e}^x > 0$, donc $g'(x) > 0$ : $g$ est strictement croissante sur $\interfo{0}{+\infty}$.

  En $+\infty$, $x\,\mathrm{e}^x$ tend vers $+\infty$ par produit, donc $\lim\limits_{x \to +\infty} g(x) = +\infty$.

  **2.** $g$ est continue (car dérivable) et strictement croissante sur $\interfo{0}{+\infty}$, avec $g(0) = -1$ et une limite $+\infty$ en $+\infty$. Comme $0 \in \interfo{-1}{+\infty}$, d’après le corollaire du théorème des valeurs intermédiaires, l’équation $g(x) = 0$ admet une unique solution $\alpha$ dans $\interfo{0}{+\infty}$.

  À la calculatrice, $g(0,56) \approx -0,020 < 0$ et $g(0,57) \approx 0,008 > 0$. Comme $g$ est croissante, $0,56 < \alpha < 0,57$.

  **3.** $g$ est strictement croissante et $g(\alpha) = 0$ : $g(x) < 0$ sur $\interfo{0}{\alpha}$ et $g(x) > 0$ sur $\interoo{\alpha}{+\infty}$.

  **Partie B.**

  **1.** $f$ est dérivable sur $\interfo{0}{+\infty}$ et :

  $$
  f'(x) = 1 \times \mathrm{e}^x + (x - 1)\,\mathrm{e}^x - 1 = x\,\mathrm{e}^x - 1 = g(x).
  $$

  **2.** En $+\infty$, on a une forme « $\infty - \infty$ ». Pour $x > 0$, on factorise par $\mathrm{e}^x$ :

  $$
  f(x) = \mathrm{e}^x\left(x - 1 - x\,\mathrm{e}^{-x}\right).
  $$

  Par croissances comparées, $x\,\mathrm{e}^{-x}$ tend vers $0$, donc la parenthèse tend vers $+\infty$. Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  D’après la partie A, $f'(x) = g(x)$ est négatif sur $\interfo{0}{\alpha}$ et positif sur $\interoo{\alpha}{+\infty}$. De plus $f(0) = -1 \times 1 - 0 = -1$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \alpha & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & -1 & & & & +\infty \\
  f & & \searrow & & \nearrow & \\
   & & & f(\alpha) & & \\
  \hline
  \end{array}
  $$

  **3.** Comme $g(\alpha) = 0$, on a $\alpha\,\mathrm{e}^{\alpha} = 1$, donc $\mathrm{e}^{\alpha} = \dfrac{1}{\alpha}$ (car $\alpha \neq 0$). Ainsi :

  $$
  f(\alpha) = (\alpha - 1) \times \frac{1}{\alpha} - \alpha = 1 - \frac{1}{\alpha} - \alpha.
  $$

  **4.** $h$ est dérivable sur $\interof{0}{1}$ et $h'(x) = 1 - \dfrac{1}{x^2} = \dfrac{x^2 - 1}{x^2}$. Pour $0 < x < 1$, $x^2 - 1 < 0$, donc $h'(x) < 0$ : $h$ est strictement décroissante sur $\interof{0}{1}$.

  Comme $0,56 < \alpha < 0,57$ et que $h$ est décroissante, $h(0,57) < h(\alpha) < h(0,56)$. Or $h(0,57) \approx 2,3244$ et $h(0,56) \approx 2,3457$, donc $2,32 < h(\alpha) < 2,35$. Comme $f(\alpha) = 1 - h(\alpha)$ :

  $$
  -1,35 < f(\alpha) < -1,32.
  $$

  **5.** Sur $\interff{0}{\alpha}$, $f$ est décroissante, donc $f(x) \leq f(0) = -1 < 0$ : pas de solution.

  Sur $\interfo{\alpha}{+\infty}$, $f$ est continue et strictement croissante, de $f(\alpha) < 0$ à $+\infty$. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ y admet une unique solution $\beta$. Au total, $\beta$ est l’unique solution sur $\interfo{0}{+\infty}$.

  On a $f(1) = -1 < 0$ et $f(2) = \mathrm{e}^2 - 2 \approx 5,39 > 0$, donc $1 < \beta < 2$. Puis $f(1,3) \approx -0,199 < 0$ et $f(1,4) \approx 0,222 > 0$, donc $1,3 < \beta < 1,4$.
---
