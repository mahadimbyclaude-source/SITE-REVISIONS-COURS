---
titre: Étude de la fonction x ln x
type: application
notion: Étude de fonctions
difficulte: Moyen
ordre: 8

enonce: |
  Soit $f$ la fonction définie sur $\interoo{0}{+\infty}$ par $f(x) = x\ln x$.

  1. Déterminer les limites de $f$ en $0$ et en $+\infty$.
  2. Montrer que $f'(x) = \ln x + 1$, puis étudier son signe.
  3. Dresser le tableau de variations de $f$, avec la valeur exacte du minimum.
  4. Résoudre $f(x) = 0$, puis déterminer une équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $1$.
  5. Étudier la convexité de $f$. En déduire que, pour tout $x > 0$, $x\ln x \geq x - 1$.

indices:
  - |
    En $0$, c’est une limite de croissances comparées. Pour le signe de $\ln x + 1$, résous $\ln x + 1 \geq 0$, c’est-à-dire $\ln x \geq -1$.
  - |
    Pour la convexité, calcule $f''(x)$. Une fonction convexe a sa courbe au-dessus de ses tangentes.

correction: |
  > **1. Démarche.** On regarde la limite de chaque facteur. En $+\infty$, il n’y a pas de forme indéterminée ; en $0$, on a « $0 \times (-\infty)$ », qui est réglée par les croissances comparées.

  En $+\infty$ : $x \to +\infty$ et $\ln x \to +\infty$, donc par produit $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  En $0$ : d’après les croissances comparées, $\lim\limits_{x \to 0^+} x\ln x = 0$.

  > **2. Démarche.** $f$ est un produit de deux fonctions dérivables sur $\interoo{0}{+\infty}$. On dérive, puis on résout une inéquation avec $\ln$ pour trouver le signe.

  Avec $(uv)' = u'v + uv'$, $u(x) = x$ et $v(x) = \ln x$ :

  $$
  f'(x) = 1 \times \ln x + x \times \frac{1}{x} = \ln x + 1.
  $$

  Comme $\ln$ est strictement croissante, $\ln x + 1 \geq 0 \iff \ln x \geq -1 \iff x \geq \mathrm{e}^{-1}$. Donc $f'(x) < 0$ sur $\interoo{0}{\mathrm{e}^{-1}}$, $f'\left(\mathrm{e}^{-1}\right) = 0$ et $f'(x) > 0$ sur $\interoo{\mathrm{e}^{-1}}{+\infty}$.

  > **3. Démarche.** On reporte le signe de $f'$ et les limites dans le tableau, et on calcule la valeur exacte de $f$ en $\mathrm{e}^{-1}$ avec $\ln\left(\mathrm{e}^{-1}\right) = -1$.

  $f\left(\mathrm{e}^{-1}\right) = \mathrm{e}^{-1} \times \ln\left(\mathrm{e}^{-1}\right) = -\mathrm{e}^{-1} = -\dfrac{1}{\mathrm{e}}$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \mathrm{e}^{-1} & & +\infty \\
  \hline
  f'(x) & \| & - & 0 & + & \\
  \hline
   & \|\;0 & & & & +\infty \\
  f & \| & \searrow & & \nearrow & \\
   & \| & & -\mathrm{e}^{-1} & & \\
  \hline
  \end{array}
  $$

  Le minimum de $f$ vaut $-\dfrac{1}{\mathrm{e}} \approx -0,368$, atteint en $x = \dfrac{1}{\mathrm{e}}$.

  > **4. Démarche.** Un produit est nul si l’un des facteurs est nul ; ici $x \neq 0$. Pour la tangente, on applique la formule $y = f'(a)(x - a) + f(a)$ avec $a = 1$.

  Pour $x > 0$, $x\ln x = 0 \iff \ln x = 0 \iff x = 1$. L’équation a une unique solution : $1$.

  $f(1) = 0$ et $f'(1) = \ln 1 + 1 = 1$, donc $T : y = 1 \times (x - 1) + 0$, soit $y = x - 1$.

  > **5. Démarche.** La convexité se lit sur le signe de $f''$. Une fonction convexe a sa courbe au-dessus de toutes ses tangentes, en particulier de $T$ : cela donne directement l’inégalité.

  Pour tout $x > 0$, $f''(x) = \dfrac{1}{x} > 0$ : la fonction $f$ est convexe sur $\interoo{0}{+\infty}$. Sa courbe est donc au-dessus de sa tangente $T$, c’est-à-dire que pour tout $x > 0$ :

  $$
  x\ln x \geq x - 1.
  $$

  **À retenir.** La limite de $x\ln x$ en $0$ vaut $0$ (croissances comparées). Pour étudier le signe d’une expression avec $\ln$, on résout une inéquation en utilisant la croissance de $\ln$. Une inégalité « courbe au-dessus d’une droite » se démontre souvent par la convexité.
---
