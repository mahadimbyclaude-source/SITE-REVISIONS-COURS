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
  > **1. Démarche.** On dérive $f$, on étudie le signe de $f'$, puis on cherche les limites terme par terme.

  **Étape 1 : dérivée.** $f$ est une somme de fonctions dérivables sur $\R$, et

  $$
  f'(x) = \mathrm{e}^x + 1.
  $$

  Comme $\mathrm{e}^x > 0$, on a $f'(x) > 1 > 0$.

  **Étape 2 : limites.**

  - En $-\infty$ : $\mathrm{e}^x$ tend vers $0$ et $x - 2$ tend vers $-\infty$. Par somme, $f(x)$ tend vers $-\infty$.
  - En $+\infty$ : $\mathrm{e}^x$ et $x - 2$ tendent vers $+\infty$. Par somme, $f(x)$ tend vers $+\infty$.

  **Conclusion.** $f$ est strictement croissante sur $\R$, de $-\infty$ à $+\infty$.

  > **2. Démarche.** On ramène l’équation à $f(x) = 0$, puis on applique le corollaire du théorème des valeurs intermédiaires.

  **Étape 1 : transformation.** $\mathrm{e}^x = 2 - x \iff \mathrm{e}^x + x - 2 = 0 \iff f(x) = 0$.

  **Étape 2 : hypothèses.** $f$ est continue sur $\R$ (car dérivable), strictement croissante, et $0$ est compris entre ses limites $-\infty$ et $+\infty$.

  **Conclusion.** L’équation $\mathrm{e}^x = 2 - x$ admet une unique solution $\alpha$ dans $\R$.

  > **3. Démarche.** On cherche un changement de signe de $f$, d’abord entre $0$ et $1$, puis avec un pas de $0{,}1$.

  **Étape 1 : entre $0$ et $1$.**

  $$
  \begin{aligned}
  f(0) &= 1 + 0 - 2 = -1 < 0 \\
  f(1) &= \mathrm{e} + 1 - 2 = \mathrm{e} - 1 \approx 1{,}72 > 0
  \end{aligned}
  $$

  Donc $0 < \alpha < 1$.

  **Étape 2 : à $10^{-1}$ près.** À la calculatrice :

  $$
  \begin{aligned}
  f(0{,}4) &\approx -0{,}108 < 0 \\
  f(0{,}5) &\approx 0{,}149 > 0
  \end{aligned}
  $$

  **Conclusion.** $0{,}4 < \alpha < 0{,}5$.

  > **4. Démarche.** Le signe de $f$ se déduit de ses variations. Pour la position des courbes, on étudie le signe de la différence $\mathrm{e}^x - (2 - x)$ : c’est justement $f(x)$.

  **Étape 1 : signe de $f$.** $f$ est strictement croissante et $f(\alpha) = 0$. Donc $f(x) < 0$ si $x < \alpha$, et $f(x) > 0$ si $x > \alpha$.

  **Étape 2 : position.** Pour tout réel $x$, $\mathrm{e}^x - (2 - x) = \mathrm{e}^x + x - 2 = f(x)$.

  **Conclusion.**

  - Sur $\interoo{-\infty}{\alpha}$, la courbe de l’exponentielle est **en dessous** de $\mathcal{D}$.
  - Sur $\interoo{\alpha}{+\infty}$, elle est **au-dessus** de $\mathcal{D}$.
  - Les deux se coupent en un seul point, d’abscisse $\alpha$.

  **À retenir.** Pour une équation $A(x) = B(x)$ que l’on ne sait pas résoudre, on étudie la fonction $x \mapsto A(x) - B(x)$. Elle donne en même temps le nombre de solutions et la position relative des courbes.
---
