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
  > **1. Démarche.** On calcule la dérivée et on étudie son signe pour avoir les variations, puis on cherche les limites aux deux infinis.

  **Étape 1 : dérivée.** $f$ est un polynôme, donc $f$ est dérivable sur $\R$ et

  $$
  f'(x) = 3x^2 + 2.
  $$

  Comme $x^2 \geq 0$, on a $3x^2 + 2 \geq 2 > 0$ pour tout réel $x$.

  **Étape 2 : limites.** Pour $x \neq 0$, on factorise par $x^3$ :

  $$
  f(x) = x^3\left(1 + \frac{2}{x^2} - \frac{5}{x^3}\right).
  $$

  La parenthèse tend vers $1$ en $-\infty$ et en $+\infty$. Donc $f$ a les mêmes limites que $x^3$ :

  $$
  \begin{aligned}
  \lim_{x \to -\infty} f(x) &= -\infty \\
  \lim_{x \to +\infty} f(x) &= +\infty
  \end{aligned}
  $$

  **Conclusion.** $f$ est strictement croissante sur $\R$, de $-\infty$ à $+\infty$.

  $$
  \begin{array}{|c|ccc|}
  \hline
  x & -\infty & & +\infty \\
  \hline
  f'(x) & & + & \\
  \hline
  & & & +\infty \\
  f & & \nearrow & \\
  & -\infty & & \\
  \hline
  \end{array}
  $$

  > **2. Démarche.** « Unique solution » demande deux choses : l’existence (continuité et valeurs de part et d’autre de $0$) et l’unicité (stricte monotonie). C’est le corollaire du théorème des valeurs intermédiaires.

  On vérifie les hypothèses :

  - $f$ est continue sur $\R$, car elle est dérivable ;
  - $f$ est strictement croissante sur $\R$ ;
  - $0$ est compris entre $\lim\limits_{x \to -\infty} f(x) = -\infty$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **Conclusion.** D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\R$.

  > **3. Démarche.** On cherche deux nombres entre lesquels $f$ change de signe, d’abord avec des entiers, puis avec un pas de $0{,}1$.

  **Étape 1 : entre deux entiers.**

  $$
  \begin{aligned}
  f(1) &= 1 + 2 - 5 = -2 < 0 \\
  f(2) &= 8 + 4 - 5 = 7 > 0
  \end{aligned}
  $$

  Donc $1 < \alpha < 2$.

  **Étape 2 : à $10^{-1}$ près.** On teste $1{,}1$, $1{,}2$, $1{,}3$… jusqu’au changement de signe :

  $$
  \begin{aligned}
  f(1{,}3) &= 2{,}197 + 2{,}6 - 5 \\
  &= -0{,}203 < 0 \\
  f(1{,}4) &= 2{,}744 + 2{,}8 - 5 \\
  &= 0{,}544 > 0
  \end{aligned}
  $$

  **Conclusion.** $1{,}3 < \alpha < 1{,}4$.

  > **4. Démarche.** $f$ est strictement croissante et s’annule en $\alpha$ : elle est donc négative avant et positive après.

  - Si $x < \alpha$, alors $f(x) < f(\alpha) = 0$.
  - Si $x > \alpha$, alors $f(x) > f(\alpha) = 0$.

  **Conclusion.** $f(x) < 0$ sur $\interoo{-\infty}{\alpha}$, $f(\alpha) = 0$ et $f(x) > 0$ sur $\interoo{\alpha}{+\infty}$.

  **À retenir.** Rédaction type : « $f$ est **continue** et **strictement monotone** sur l’intervalle, et $k$ est compris entre les valeurs (ou limites) aux bornes, donc $f(x) = k$ a une unique solution ». Oublier un des trois points fait perdre des points.
---
