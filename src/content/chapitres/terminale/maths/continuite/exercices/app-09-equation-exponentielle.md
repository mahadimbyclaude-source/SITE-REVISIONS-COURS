---
titre: Une équation avec l’exponentielle
type: application
notion: Unique solution d’une équation
difficulte: Moyen
ordre: 9

enonce: |
  On veut étudier l’équation $\mathrm{e}^x = 2 - x$. On pose, pour tout réel $x$, $f(x) = \mathrm{e}^x + x - 2$.

  1. Étudier les variations de $f$ et ses limites en $-\infty$ et en $+\infty$.
  2. Montrer que l’équation $\mathrm{e}^x = 2 - x$ admet une unique solution $\alpha$ dans $\R$.
  3. Montrer que $0 < \alpha < 1$, puis encadrer $\alpha$ à $10^{-1}$ près.
  4. En déduire le signe de $f(x)$ selon les valeurs de $x$, puis la position de la courbe de l’exponentielle par rapport à la droite $\mathcal{D}$ d’équation $y = 2 - x$.

indices:
  - |
    $\mathrm{e}^x = 2 - x$ équivaut à $f(x) = 0$. Pour la limite en $-\infty$, il n’y a pas de forme indéterminée : $\mathrm{e}^x$ tend vers $0$ et $x - 2$ vers $-\infty$.
  - |
    Question 4 : la courbe est au-dessus de $\mathcal{D}$ quand $\mathrm{e}^x - (2 - x) > 0$, c’est-à-dire quand $f(x) > 0$.

correction: |
  **1.** $f$ est dérivable sur $\R$ et $f'(x) = \mathrm{e}^x + 1 > 0$ : $f$ est strictement croissante sur $\R$.

  En $-\infty$ : $\mathrm{e}^x$ tend vers $0$ et $x - 2$ tend vers $-\infty$, donc par somme $\lim\limits_{x \to -\infty} f(x) = -\infty$. En $+\infty$ : $\mathrm{e}^x$ et $x - 2$ tendent vers $+\infty$, donc $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **2.** L’équation $\mathrm{e}^x = 2 - x$ équivaut à $f(x) = 0$. La fonction $f$ est continue et strictement croissante sur $\R$, de $-\infty$ à $+\infty$. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\R$.

  **3.** $f(0) = 1 + 0 - 2 = -1 < 0$ et $f(1) = \mathrm{e} - 1 \approx 1,72 > 0$, donc $0 < \alpha < 1$.

  Avec un pas de $0,1$ : $f(0,4) \approx -0,108 < 0$ et $f(0,5) \approx 0,149 > 0$. Donc $0,4 < \alpha < 0,5$.

  **4.** Comme $f$ est strictement croissante et $f(\alpha) = 0$ : $f(x) < 0$ si $x < \alpha$, et $f(x) > 0$ si $x > \alpha$.

  Or $\mathrm{e}^x - (2 - x) = f(x)$. Donc la courbe de l’exponentielle est **en dessous** de $\mathcal{D}$ sur $\interoo{-\infty}{\alpha}$, **au-dessus** sur $\interoo{\alpha}{+\infty}$, et les deux se coupent au point d’abscisse $\alpha$.
---
