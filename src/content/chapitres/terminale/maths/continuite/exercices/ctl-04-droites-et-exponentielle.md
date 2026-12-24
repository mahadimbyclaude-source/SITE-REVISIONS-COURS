---
titre: Combien de fois une droite coupe-t-elle la courbe de l’exponentielle ?
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - continuite
  - limites-fonctions
  - Fonction exponentielle (Première)
ordre: 4

enonce: |
  Pour tout réel $k$, on note $\mathcal{D}_k$ la droite d’équation $y = kx$, qui passe par l’origine. On cherche le nombre de points d’intersection de $\mathcal{D}_k$ avec la courbe $\mathcal{C}$ de la fonction exponentielle, c’est-à-dire le nombre de solutions de l’équation $\mathrm{e}^x = kx$.

  1. Justifier que $0$ n’est jamais solution, puis que, pour $x \neq 0$, l’équation équivaut à $f(x) = k$, où $f$ est la fonction définie sur $\R \setminus \{0\}$ par $f(x) = \dfrac{\mathrm{e}^x}{x}$.
  2. Déterminer les limites de $f$ en $-\infty$, en $0$ à gauche, en $0$ à droite et en $+\infty$.
  3. Montrer que $f'(x) = \dfrac{(x - 1)\,\mathrm{e}^x}{x^2}$, puis dresser le tableau de variations de $f$.
  4. Déterminer, selon les valeurs de $k$, le nombre de solutions de l’équation $\mathrm{e}^x = kx$.
  5. Pour $k = \mathrm{e}$, montrer que $\mathcal{D}_{\mathrm{e}}$ est la tangente à $\mathcal{C}$ au point d’abscisse $1$.
  6. Pour $k = 4$, encadrer chacune des solutions à $10^{-1}$ près.

indices:
  - |
    Question 2 : en $-\infty$, il n’y a pas de forme indéterminée ; en $0$, regarde le signe de $x$ ; en $+\infty$, croissances comparées.
  - |
    Question 3 : dérive le quotient $\dfrac{u}{v}$ avec $u(x) = \mathrm{e}^x$ et $v(x) = x$. Le signe de $f'(x)$ est celui de $x - 1$.
  - |
    Question 4 : sur $\interoo{-\infty}{0}$, $f$ prend toutes les valeurs négatives une seule fois. Sur $\interoo{0}{+\infty}$, le minimum vaut $\mathrm{e}$ : distingue $k < \mathrm{e}$, $k = \mathrm{e}$ et $k > \mathrm{e}$.

correction: |
  > **1. Démarche.** Un point commun à deux courbes a des coordonnées qui vérifient les deux équations. On traite à part $x = 0$, car on veut ensuite diviser par $x$.

  **Étape 1 : points d’intersection.** Un point $M(x\,;\,y)$ est commun à $\mathcal{D}_k$ et à $\mathcal{C}$ si et seulement si

  $$
  \begin{cases} y = \mathrm{e}^x \\ y = kx \end{cases}
  \iff
  \begin{cases} y = kx \\ \mathrm{e}^x = kx \end{cases}
  $$

  Chaque solution $x$ de $\mathrm{e}^x = kx$ donne un seul point. Le nombre de points d’intersection est donc le nombre de solutions de cette équation.

  **Étape 2 : cas $x = 0$.** $\mathrm{e}^0 = 1$ et $k \times 0 = 0$. Comme $1 \neq 0$, $0$ n’est jamais solution.

  **Étape 3 : cas $x \neq 0$.** On divise les deux membres par $x$ :

  $$
  \begin{aligned}
  & \mathrm{e}^x = kx \\
  \iff\ & \frac{\mathrm{e}^x}{x} = k \\
  \iff\ & f(x) = k.
  \end{aligned}
  $$

  > **2. Démarche.** On étudie séparément le numérateur et le dénominateur. En $0$, le signe du dénominateur décide entre $-\infty$ et $+\infty$.

  - **En $-\infty$ :** $\mathrm{e}^x$ tend vers $0$ et $x$ vers $-\infty$. Par quotient, $\lim\limits_{x \to -\infty} f(x) = 0$.
  - **En $0$ à gauche :** $\mathrm{e}^x$ tend vers $1$ et $x$ tend vers $0$ avec $x < 0$. Donc $\lim\limits_{x \to 0^-} f(x) = -\infty$.
  - **En $0$ à droite :** $\mathrm{e}^x$ tend vers $1$ et $x$ tend vers $0$ avec $x > 0$. Donc $\lim\limits_{x \to 0^+} f(x) = +\infty$.
  - **En $+\infty$ :** forme « $\dfrac{\infty}{\infty}$ ». Par croissances comparées, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  > **3. Démarche.** On dérive un quotient, on factorise par $\mathrm{e}^x$, puis on étudie le signe de $x - 1$.

  **Étape 1 : dérivée.** $f$ est dérivable sur $\R \setminus \{0\}$. Avec $u(x) = \mathrm{e}^x$ et $v(x) = x$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{\mathrm{e}^x \times x - \mathrm{e}^x \times 1}{x^2} \\
  &= \frac{(x - 1)\,\mathrm{e}^x}{x^2}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $\mathrm{e}^x > 0$ et $x^2 > 0$, donc $f'(x)$ a le signe de $x - 1$ : négatif si $x < 1$, positif si $x > 1$.

  **Étape 3 : minimum sur $\interoo{0}{+\infty}$.** $f(1) = \dfrac{\mathrm{e}^1}{1} = \mathrm{e}$.

  **Conclusion.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 0 & & 1 & & +\infty \\
  \hline
  f'(x) & & - & \| & - & 0 & + & \\
  \hline
   & 0 & & \| \; {+\infty} & & & & +\infty \\
  f & & \searrow & \| & \searrow & & \nearrow & \\
   & & & -\infty \; \| & & \mathrm{e} & & \\
  \hline
  \end{array}
  $$

  > **4. Démarche.** Sur chaque intervalle où $f$ est continue et strictement monotone, on applique le corollaire du théorème des valeurs intermédiaires. Puis on additionne les solutions.

  **Étape 1 : sur $\interoo{-\infty}{0}$.** $f$ décroît strictement de $0$ à $-\infty$ : elle prend une seule fois chaque valeur strictement négative. Donc une solution si $k < 0$, aucune si $k \geq 0$.

  **Étape 2 : sur $\interof{0}{1}$.** $f$ décroît strictement de $+\infty$ à $\mathrm{e}$. Donc une solution si $k \geq \mathrm{e}$ (c’est $x = 1$ quand $k = \mathrm{e}$), aucune si $k < \mathrm{e}$.

  **Étape 3 : sur $\interfo{1}{+\infty}$.** $f$ croît strictement de $\mathrm{e}$ à $+\infty$. Donc une solution si $k \geq \mathrm{e}$ (encore $x = 1$ quand $k = \mathrm{e}$, déjà comptée), aucune si $k < \mathrm{e}$.

  **Conclusion.** L’équation $\mathrm{e}^x = kx$ a :

  | Valeur de $k$ | $k < 0$ | $0 \leq k < \mathrm{e}$ | $k = \mathrm{e}$ | $k > \mathrm{e}$ |
  | --- | --- | --- | --- | --- |
  | Nombre de solutions | $1$ | $0$ | $1$ | $2$ |

  > **5. Démarche.** On écrit l’équation de la tangente à $\mathcal{C}$ au point d’abscisse $1$ : $y = \exp'(1)(x - 1) + \exp(1)$.

  Comme $\exp' = \exp$, on a $\exp'(1) = \exp(1) = \mathrm{e}$. Donc :

  $$
  \begin{aligned}
  y &= \mathrm{e}(x - 1) + \mathrm{e} \\
  &= \mathrm{e}x - \mathrm{e} + \mathrm{e} \\
  &= \mathrm{e}x.
  \end{aligned}
  $$

  **Conclusion.** C’est l’équation de $\mathcal{D}_{\mathrm{e}}$ : cette droite est tangente à $\mathcal{C}$ au point d’abscisse $1$. Cela explique pourquoi, pour $k = \mathrm{e}$, il n’y a qu’un seul point commun.

  > **6. Démarche.** $4 > \mathrm{e}$, donc il y a deux solutions : $x_1$ dans $\interoo{0}{1}$ et $x_2$ dans $\interoo{1}{+\infty}$. On cherche les changements de signe de $\mathrm{e}^x - 4x$.

  **Étape 1 : première solution.**

  $$
  \begin{aligned}
  \mathrm{e}^{0{,}3} - 1{,}2 &\approx 0{,}150 > 0 \\
  \mathrm{e}^{0{,}4} - 1{,}6 &\approx -0{,}108 < 0
  \end{aligned}
  $$

  **Étape 2 : seconde solution.**

  $$
  \begin{aligned}
  \mathrm{e}^{2{,}1} - 8{,}4 &\approx -0{,}234 < 0 \\
  \mathrm{e}^{2{,}2} - 8{,}8 &\approx 0{,}225 > 0
  \end{aligned}
  $$

  **Conclusion.** $0{,}3 < x_1 < 0{,}4$ et $2{,}1 < x_2 < 2{,}2$.

  **À retenir.** Quand une équation dépend d’un paramètre $k$, on l’écrit sous la forme $f(x) = k$ : une seule étude de fonction répond alors pour toutes les valeurs de $k$.
---
