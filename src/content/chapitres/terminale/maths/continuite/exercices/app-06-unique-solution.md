---
titre: Unique solution et encadrement
type: application
notion: Unique solution d’une équation
difficulte: Facile
ordre: 6

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 + 2x - 5$.

  1. Étudier les variations de $f$ et ses limites en $-\infty$ et en $+\infty$.
  2. Montrer que l’équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\R$.
  3. Encadrer $\alpha$ entre deux entiers consécutifs, puis à $10^{-1}$ près.
  4. En déduire le signe de $f(x)$ selon les valeurs de $x$.

indices:
  - |
    $f'(x) = 3x^2 + 2$ : quel est son signe ? Pour les limites, regarde le terme de plus haut degré.
  - |
    Question 3 : calcule $f(1)$ et $f(2)$, puis $f(1,1)$, $f(1,2)$… jusqu’à trouver un changement de signe.

correction: |
  **1.** La fonction $f$ est dérivable sur $\R$ et $f'(x) = 3x^2 + 2 > 0$ : $f$ est strictement croissante sur $\R$. Un polynôme a la même limite que son terme de plus haut degré : $\lim\limits_{x \to -\infty} f(x) = \lim\limits_{x \to -\infty} x^3 = -\infty$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **2.** La fonction $f$ est continue (car dérivable) et strictement croissante sur $\R$, avec des limites $-\infty$ et $+\infty$ aux bornes. Comme $0$ est compris entre $-\infty$ et $+\infty$, d’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\R$.

  **3.** $f(1) = 1 + 2 - 5 = -2 < 0$ et $f(2) = 8 + 4 - 5 = 7 > 0$, donc $1 < \alpha < 2$.

  Avec un pas de $0,1$ : $f(1,3) = 2,197 + 2,6 - 5 = -0,203 < 0$ et $f(1,4) = 2,744 + 2,8 - 5 = 0,544 > 0$. Comme $f$ est croissante, $1,3 < \alpha < 1,4$.

  **4.** La fonction $f$ est strictement croissante et $f(\alpha) = 0$ :

  - si $x < \alpha$, alors $f(x) < f(\alpha) = 0$ ;
  - si $x > \alpha$, alors $f(x) > 0$.
---
