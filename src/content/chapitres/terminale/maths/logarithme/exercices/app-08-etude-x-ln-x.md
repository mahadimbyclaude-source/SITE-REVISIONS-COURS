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

  **En $+\infty$.** $x$ tend vers $+\infty$ et $\ln x$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **En $0$.** $x$ tend vers $0$ et $\ln x$ tend vers $-\infty$ : la forme est indéterminée. Les croissances comparées donnent $\lim\limits_{x \to 0^+} x\ln x = 0$.

  **Conclusion.** $f$ tend vers $0$ en $0$, et vers $+\infty$ en $+\infty$.

  > **2. Démarche.** $f$ est un produit de deux fonctions dérivables sur $\interoo{0}{+\infty}$. On dérive, puis on résout une inéquation avec $\ln$ pour trouver le signe.

  **Étape 1 : dérivée.** Avec $u(x) = x$ et $v(x) = \ln x$ :

  $$
  \begin{aligned}
  f'(x) &= 1 \times \ln x + x \times \frac{1}{x} \\
  &= \ln x + 1.
  \end{aligned}
  $$

  **Étape 2 : signe.** La fonction $\ln$ est strictement croissante, donc :

  $$
  \begin{aligned}
  \ln x + 1 \geq 0 &\iff \ln x \geq -1 \\
  &\iff x \geq \mathrm{e}^{-1}.
  \end{aligned}
  $$

  **Conclusion.** $f'(x) < 0$ sur $\interoo{0}{\mathrm{e}^{-1}}$, $f'\left(\mathrm{e}^{-1}\right) = 0$ et $f'(x) > 0$ sur $\interoo{\mathrm{e}^{-1}}{+\infty}$.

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

  Le minimum de $f$ vaut $-\dfrac{1}{\mathrm{e}} \approx -0{,}368$, atteint en $x = \dfrac{1}{\mathrm{e}}$.

  > **4. Démarche.** Un produit est nul si l’un des facteurs est nul ; ici $x \neq 0$. Pour la tangente, on applique la formule $y = f'(a)(x - a) + f(a)$ avec $a = 1$.

  **Étape 1 : équation.** Pour $x > 0$, le facteur $x$ n’est pas nul :

  $$
  \begin{aligned}
  x\ln x = 0 &\iff \ln x = 0 \\
  &\iff x = 1.
  \end{aligned}
  $$

  **Étape 2 : tangente.** $f(1) = 1 \times \ln 1 = 0$ et $f'(1) = \ln 1 + 1 = 1$, donc :

  $$
  \begin{aligned}
  y &= f'(1)(x - 1) + f(1) \\
  &= 1 \times (x - 1) + 0.
  \end{aligned}
  $$

  **Conclusion.** L’équation $f(x) = 0$ a pour unique solution $1$, et $T$ a pour équation $y = x - 1$.

  > **5. Démarche.** La convexité se lit sur le signe de $f''$. Une fonction convexe a sa courbe au-dessus de toutes ses tangentes, en particulier de $T$ : cela donne directement l’inégalité.

  **Étape 1 : dérivée seconde.** On dérive $f'(x) = \ln x + 1$ : $f''(x) = \dfrac{1}{x}$.

  **Étape 2 : signe.** Pour $x > 0$, $\dfrac{1}{x} > 0$ : $f$ est convexe sur $\interoo{0}{+\infty}$.

  **Étape 3 : position par rapport à $T$.** La courbe d’une fonction convexe est au-dessus de toutes ses tangentes, donc de $T$ : $y = x - 1$.

  **Conclusion.** Pour tout $x > 0$, $x\ln x \geq x - 1$.

  **À retenir.** La limite de $x\ln x$ en $0$ vaut $0$ (croissances comparées). Pour étudier le signe d’une expression avec $\ln$, on résout une inéquation en utilisant la croissance de $\ln$. Une inégalité « courbe au-dessus d’une droite » se démontre souvent par la convexité.
---
