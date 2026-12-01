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

  La fonction $f$ est continue sur $\R$, donc elle admet des primitives ; parmi elles, une seule s’annule en $0$. Comme $F'(x) = \mathrm{e}^{-x^2} > 0$, la fonction $F$ est strictement croissante sur $\R$.

  > **2. Démarche.** On ne connaît pas $F$, mais on connaît sa dérivée : on dérive $G$ pour montrer qu’elle est constante, puis on calcule cette constante en $0$.

  $G'(x) = F'(x) - F'(-x) = \mathrm{e}^{-x^2} - \mathrm{e}^{-(-x)^2} = 0$. La fonction $G$ est donc constante sur $\R$, égale à $G(0) = 2F(0) = 0$. Ainsi $F(-x) = -F(x)$ pour tout $x$ : $F$ est impaire.

  > **3. Démarche.** La dérivée seconde de $F$ est la dérivée de $f$. Son signe donne la convexité ; un changement de signe donne un point d’inflexion. Sur l’intervalle où $F$ est concave, la courbe est sous sa tangente en $0$.

  $F''(x) = f'(x) = -2x\,\mathrm{e}^{-x^2}$, du signe de $-x$. Donc $F$ est convexe sur $\interof{-\infty}{0}$ et concave sur $\interfo{0}{+\infty}$. La dérivée seconde change de signe en $0$ : l’origine est un point d’inflexion.

  La tangente en $0$ a pour équation $y = F'(0)\,x + F(0) = x$. Comme $F$ est concave sur $\interfo{0}{+\infty}$, sa courbe est en dessous de cette tangente : $F(x) \leq x$ pour tout $x \geq 0$.

  > **4. Démarche.** On fait apparaître un carré, toujours positif. On compose ensuite par l’exponentielle, qui est croissante.

  $x^2 - 2x + 1 = (x - 1)^2 \geq 0$, donc $x^2 \geq 2x - 1$, puis $-x^2 \leq 1 - 2x$. L’exponentielle étant croissante, $\mathrm{e}^{-x^2} \leq \mathrm{e}^{1 - 2x}$.

  > **5. Démarche.** On a choisi $H$ pour que sa dérivée soit $f(x) - \mathrm{e}^{1 - 2x}$, dont le signe est connu grâce à la question 4. Une fonction décroissante est inférieure à sa valeur en $0$.

  Une primitive de $\mathrm{e}^{1 - 2x}$ est $-\dfrac{1}{2}\mathrm{e}^{1 - 2x}$, donc $H'(x) = f(x) - \mathrm{e}^{1 - 2x} \leq 0$. La fonction $H$ est décroissante sur $\interfo{0}{+\infty}$, donc pour tout $x \geq 0$ :

  $$
  F(x) + \frac{1}{2}\mathrm{e}^{1 - 2x} = H(x) \leq H(0) = \frac{\mathrm{e}}{2}.
  $$

  On en déduit :

  $$
  F(x) \leq \frac{\mathrm{e}}{2} - \frac{1}{2}\mathrm{e}^{1 - 2x} < \frac{\mathrm{e}}{2}.
  $$

  > **6. Démarche.** La suite hérite des propriétés de $F$ : elle est croissante et majorée, donc elle converge (théorème de convergence monotone).

  $F$ est croissante, donc $u_{n+1} = F(n + 1) \geq F(n) = u_n$ : la suite $(u_n)$ est croissante. Elle est majorée par $\dfrac{\mathrm{e}}{2}$ d’après la question 5. Elle converge donc vers un réel $\ell$, et le passage à la limite dans $u_n \leq \dfrac{\mathrm{e}}{2}$ donne $\ell \leq \dfrac{\mathrm{e}}{2} \approx 1,36$.

  > **7. Démarche.** La fonction $H$ est décroissante sur $\interfo{0}{+\infty}$, donc aussi sur $\interfo{1}{+\infty}$ : en comparant à $H(1)$ plutôt qu’à $H(0)$, et en utilisant $F(1) \leq 1$ (question 3), on obtient un meilleur majorant.

  Pour $x \geq 1$, $H(x) \leq H(1) = F(1) + \dfrac{1}{2}\mathrm{e}^{-1}$, donc :

  $$
  F(x) \leq F(1) + \frac{1}{2\mathrm{e}} - \frac{1}{2}\mathrm{e}^{1 - 2x} \leq 1 + \frac{1}{2\mathrm{e}}.
  $$

  Donc $u_n \leq 1 + \dfrac{1}{2\mathrm{e}}$ pour $n \geq 1$, et par passage à la limite $\ell \leq 1 + \dfrac{1}{2\mathrm{e}} \approx 1,18$. (On peut montrer, au-delà du programme, que $\ell = \dfrac{\sqrt{\pi}}{2} \approx 0,886$.)

  **À retenir.** On peut étudier une primitive sans en connaître de formule : sa dérivée $f$ donne ses variations, sa dérivée seconde $f'$ sa convexité. Pour la majorer, on compare $f$ à une fonction dont on connaît une primitive, et on étudie la différence.
---
