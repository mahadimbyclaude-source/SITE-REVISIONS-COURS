---
titre: Étudier une primitive sans la connaître
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - primitives-equations-differentielles
  - derivation-convexite
  - suites
ordre: 5

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \mathrm{e}^{-x^2}$. On ne sait pas exprimer ses primitives avec les fonctions usuelles. On note $F$ la primitive de $f$ sur $\R$ telle que $F(0) = 0$.

  1. Justifier l’existence et l’unicité de $F$. Déterminer le sens de variation de $F$.
  2. Soit $G$ la fonction définie sur $\R$ par $G(x) = F(x) + F(-x)$. Calculer $G'(x)$, puis en déduire que $F$ est impaire.
  3. Calculer $F''(x)$ et étudier la convexité de $F$. Montrer que l’origine est un point d’inflexion de la courbe de $F$, et en déduire que $F(x) \leq x$ pour tout $x \geq 0$.
  4. Montrer que, pour tout réel $x$, $x^2 \geq 2x - 1$. En déduire que, pour tout réel $x$, $\mathrm{e}^{-x^2} \leq \mathrm{e}^{1 - 2x}$.
  5. Soit $H$ la fonction définie sur $\interfo{0}{+\infty}$ par $H(x) = F(x) + \dfrac{1}{2}\mathrm{e}^{1 - 2x}$. Étudier le sens de variation de $H$, et en déduire que $F(x) < \dfrac{\mathrm{e}}{2}$ pour tout $x \geq 0$.
  6. Pour tout $n \in \N$, on pose $u_n = F(n)$. Montrer que la suite $(u_n)$ converge vers un réel $\ell$ tel que $\ell \leq \dfrac{\mathrm{e}}{2}$.
  7. En appliquant le raisonnement de la question 5 sur $\interfo{1}{+\infty}$, montrer que $\ell \leq 1 + \dfrac{1}{2\mathrm{e}}$, et donner une valeur approchée de ce majorant.

indices:
  - |
    Question 1 : $f$ est continue sur $\R$. Question 2 : la dérivée de $x \mapsto F(-x)$ est $x \mapsto -F'(-x) = -f(-x)$ ; une fonction de dérivée nulle sur $\R$ est constante.
  - |
    Question 3 : $F'' = f'$, et la courbe d’une fonction concave est en dessous de ses tangentes. Question 4 : pense à $(x - 1)^2 \geq 0$, puis à la croissance de l’exponentielle.
  - |
    Question 5 : $H'(x) = f(x) - \mathrm{e}^{1 - 2x}$. Question 6 : une suite croissante et majorée converge. Question 7 : compare $H(x)$ et $H(1)$ pour $x \geq 1$, en utilisant $F(1) \leq 1$.

correction: |
  > **1. Démarche.** L’existence vient du théorème du cours (toute fonction continue a des primitives), l’unicité de la condition $F(0) = 0$. Les variations se lisent sur le signe de $F' = f$.

  **Étape 1 : existence.** $f$ est continue sur $\R$ (composée de fonctions continues), donc elle admet des primitives sur $\R$.

  **Étape 2 : unicité.** Deux primitives de $f$ diffèrent d’une constante. Une seule d’entre elles s’annule en $0$.

  **Étape 3 : variations.** Pour tout réel $x$, $F'(x) = f(x) = \mathrm{e}^{-x^2} > 0$.

  **Conclusion.** $F$ existe, elle est unique, et elle est strictement croissante sur $\R$.

  > **2. Démarche.** On ne connaît pas $F$, mais on connaît sa dérivée : on dérive $G$ pour montrer qu’elle est constante, puis on calcule cette constante en $0$.

  **Étape 1 : dérivée de $G$.** La dérivée de $x \mapsto F(-x)$ est $-F'(-x)$ :

  $$
  \begin{aligned}
  G'(x) &= F'(x) - F'(-x) \\
  &= \mathrm{e}^{-x^2} - \mathrm{e}^{-(-x)^2} \\
  &= 0,
  \end{aligned}
  $$

  car $(-x)^2 = x^2$.

  **Étape 2 : valeur de $G$.** $G$ est constante sur $\R$, égale à $G(0) = F(0) + F(0) = 0$.

  **Conclusion.** Pour tout réel $x$, $F(x) + F(-x) = 0$, c’est-à-dire $F(-x) = -F(x)$ : $F$ est impaire.

  > **3. Démarche.** La dérivée seconde de $F$ est la dérivée de $f$. Son signe donne la convexité ; un changement de signe donne un point d’inflexion. Sur l’intervalle où $F$ est concave, la courbe est sous sa tangente en $0$.

  **Étape 1 : dérivée seconde.** $F''(x) = f'(x) = -2x\,\mathrm{e}^{-x^2}$. Comme $\mathrm{e}^{-x^2} > 0$, elle a le signe de $-x$.

  **Étape 2 : convexité.** $F''(x) \geq 0$ si $x \leq 0$ et $F''(x) \leq 0$ si $x \geq 0$ : $F$ est convexe sur $\interof{-\infty}{0}$ et concave sur $\interfo{0}{+\infty}$. $F''$ s’annule en $0$ en changeant de signe, et $F(0) = 0$ : l’origine est un point d’inflexion.

  **Étape 3 : tangente à l’origine.** $F'(0) = \mathrm{e}^0 = 1$ et $F(0) = 0$ : elle a pour équation $y = x$.

  **Conclusion.** Sur $\interfo{0}{+\infty}$, $F$ est concave, donc sa courbe est en dessous de cette tangente : $F(x) \leq x$ pour tout $x \geq 0$.

  > **4. Démarche.** On fait apparaître un carré, toujours positif. On compose ensuite par l’exponentielle, qui est croissante.

  **Étape 1 : premier point.** $x^2 - (2x - 1) = x^2 - 2x + 1 = (x - 1)^2 \geq 0$, donc $x^2 \geq 2x - 1$.

  **Étape 2 : passage à l’opposé.** On multiplie par $-1$ : $-x^2 \leq 1 - 2x$.

  **Conclusion.** L’exponentielle est croissante, donc $\mathrm{e}^{-x^2} \leq \mathrm{e}^{1 - 2x}$ pour tout réel $x$.

  > **5. Démarche.** On a choisi $H$ pour que sa dérivée soit $f(x) - \mathrm{e}^{1 - 2x}$, dont le signe est connu grâce à la question 4. Une fonction décroissante est inférieure à sa valeur en $0$.

  **Étape 1 : dérivée de $H$.** La dérivée de $\mathrm{e}^{1 - 2x}$ est $-2\,\mathrm{e}^{1 - 2x}$ :

  $$
  \begin{aligned}
  H'(x) &= F'(x) + \frac{1}{2} \times (-2)\,\mathrm{e}^{1 - 2x} \\
  &= \mathrm{e}^{-x^2} - \mathrm{e}^{1 - 2x}.
  \end{aligned}
  $$

  D’après la question 4, $H'(x) \leq 0$ : $H$ est décroissante sur $\interfo{0}{+\infty}$.

  **Étape 2 : majoration de $H$.** Pour tout $x \geq 0$, $H(x) \leq H(0) = F(0) + \dfrac{1}{2}\mathrm{e}^1 = \dfrac{\mathrm{e}}{2}$.

  **Étape 3 : majoration de $F$.** $F(x) = H(x) - \dfrac{1}{2}\mathrm{e}^{1 - 2x}$, donc :

  $$
  F(x) \leq \frac{\mathrm{e}}{2} - \frac{1}{2}\mathrm{e}^{1 - 2x} < \frac{\mathrm{e}}{2}.
  $$

  **Conclusion.** Pour tout $x \geq 0$, $F(x) < \dfrac{\mathrm{e}}{2}$.

  > **6. Démarche.** La suite hérite des propriétés de $F$ : elle est croissante et majorée, donc elle converge (théorème de convergence monotone).

  **Étape 1 : croissance.** $F$ est croissante et $n + 1 \geq n$, donc $u_{n+1} = F(n + 1) \geq F(n) = u_n$.

  **Étape 2 : majoration.** D’après la question 5, $u_n = F(n) < \dfrac{\mathrm{e}}{2}$ pour tout $n \in \N$.

  **Étape 3 : convergence.** La suite $(u_n)$ est croissante et majorée : elle converge vers un réel $\ell$.

  **Conclusion.** En passant à la limite dans $u_n \leq \dfrac{\mathrm{e}}{2}$, on obtient $\ell \leq \dfrac{\mathrm{e}}{2} \approx 1{,}36$.

  > **7. Démarche.** La fonction $H$ est décroissante sur $\interfo{0}{+\infty}$, donc aussi sur $\interfo{1}{+\infty}$ : en comparant à $H(1)$ plutôt qu’à $H(0)$, et en utilisant $F(1) \leq 1$ (question 3), on obtient un meilleur majorant.

  **Étape 1 : majoration de $H$.** $H$ est décroissante sur $\interfo{1}{+\infty}$, donc pour tout $x \geq 1$ :

  $$
  \begin{aligned}
  H(x) \leq H(1) &= F(1) + \frac{1}{2}\mathrm{e}^{-1} \\
  &= F(1) + \frac{1}{2\mathrm{e}}.
  \end{aligned}
  $$

  **Étape 2 : majoration de $F$.** $F(x) \leq H(x)$, car $\dfrac{1}{2}\mathrm{e}^{1 - 2x} > 0$. De plus, $F(1) \leq 1$ d’après la question 3. Donc :

  $$
  F(x) \leq 1 + \frac{1}{2\mathrm{e}}.
  $$

  **Étape 3 : passage à la limite.** Pour tout $n \geq 1$, $u_n \leq 1 + \dfrac{1}{2\mathrm{e}}$, donc $\ell \leq 1 + \dfrac{1}{2\mathrm{e}}$.

  **Conclusion.** $\ell \leq 1 + \dfrac{1}{2\mathrm{e}} \approx 1{,}18$ : c’est un meilleur majorant que celui de la question 6. (On peut montrer, au-delà du programme, que $\ell = \dfrac{\sqrt{\pi}}{2} \approx 0{,}886$.)

  **À retenir.** On peut étudier une primitive sans en connaître de formule : sa dérivée $f$ donne ses variations, sa dérivée seconde $f'$ sa convexité. Pour la majorer, on compare $f$ à une fonction dont on connaît une primitive, et on étudie la différence.
---
