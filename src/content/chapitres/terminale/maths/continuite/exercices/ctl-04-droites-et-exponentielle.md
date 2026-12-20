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
  **1.** Un point $M(x\,;\,y)$ est commun à $\mathcal{D}_k$ et à $\mathcal{C}$ si et seulement si ses coordonnées vérifient les deux équations :

  $$
  \begin{cases} y = \mathrm{e}^x \\ y = kx \end{cases}
  \iff
  \begin{cases} y = kx \\ \mathrm{e}^x = kx \end{cases}
  $$

  Chaque solution $x$ de l’équation $\mathrm{e}^x = kx$ donne un seul point : le nombre de points d’intersection est donc le nombre de solutions de cette équation.

  Pour $x = 0$, $\mathrm{e}^0 = 1$ et $k \times 0 = 0$ : $0$ n’est jamais solution. Pour $x \neq 0$, on peut diviser par $x$ : $\mathrm{e}^x = kx \iff \dfrac{\mathrm{e}^x}{x} = k \iff f(x) = k$.

  **2.**

  - En $-\infty$ : $\mathrm{e}^x$ tend vers $0$ et $x$ vers $-\infty$, donc par quotient $\lim\limits_{x \to -\infty} f(x) = 0$.
  - En $0$ : le numérateur tend vers $1$ et le dénominateur vers $0$. Donc $\lim\limits_{x \to 0^-} f(x) = -\infty$ (car $x < 0$) et $\lim\limits_{x \to 0^+} f(x) = +\infty$ (car $x > 0$).
  - En $+\infty$ : par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x} = +\infty$.

  **3.** $f$ est dérivable sur $\R \setminus \{0\}$ et :

  $$
  f'(x) = \frac{\mathrm{e}^x \times x - \mathrm{e}^x \times 1}{x^2} = \frac{(x - 1)\,\mathrm{e}^x}{x^2}.
  $$

  Comme $\mathrm{e}^x > 0$ et $x^2 > 0$, $f'(x)$ a le signe de $x - 1$. De plus $f(1) = \mathrm{e}$.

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

  **4.** On applique le corollaire du théorème des valeurs intermédiaires sur chaque intervalle où $f$ est continue et strictement monotone.

  - Sur $\interoo{-\infty}{0}$ : $f$ décroît strictement de $0$ à $-\infty$, et prend donc une seule fois chaque valeur de $\interoo{-\infty}{0}$. Si $k < 0$, une solution ; si $k \geq 0$, aucune, car $f(x) < 0$ sur cet intervalle.
  - Sur $\interof{0}{1}$ : $f$ décroît strictement de $+\infty$ à $\mathrm{e}$. Si $k > \mathrm{e}$, une solution dans $\interoo{0}{1}$ ; si $k = \mathrm{e}$, la solution $x = 1$ ; si $k < \mathrm{e}$, aucune.
  - Sur $\interfo{1}{+\infty}$ : $f$ croît strictement de $\mathrm{e}$ à $+\infty$. Si $k > \mathrm{e}$, une solution dans $\interoo{1}{+\infty}$ ; si $k = \mathrm{e}$, la solution $x = 1$, déjà comptée ; si $k < \mathrm{e}$, aucune.

  En résumé, l’équation $\mathrm{e}^x = kx$ a :

  | Valeur de $k$ | $k < 0$ | $0 \leq k < \mathrm{e}$ | $k = \mathrm{e}$ | $k > \mathrm{e}$ |
  | --- | --- | --- | --- | --- |
  | Nombre de solutions | $1$ | $0$ | $1$ | $2$ |

  **5.** La tangente à $\mathcal{C}$ au point d’abscisse $1$ a pour équation $y = \exp'(1)(x - 1) + \mathrm{e}^1 = \mathrm{e}(x - 1) + \mathrm{e} = \mathrm{e}x$. C’est bien $\mathcal{D}_{\mathrm{e}}$. Cela explique le cas $k = \mathrm{e}$ : la droite touche la courbe en un seul point, sans la traverser.

  **6.** Pour $k = 4 > \mathrm{e}$, il y a deux solutions $x_1 \in \interoo{0}{1}$ et $x_2 \in \interoo{1}{+\infty}$. On étudie le signe de $\mathrm{e}^x - 4x$, du signe de $f(x) - 4$ pour $x > 0$ :

  - $\mathrm{e}^{0,3} - 1,2 \approx 0,150 > 0$ et $\mathrm{e}^{0,4} - 1,6 \approx -0,108 < 0$, donc $0,3 < x_1 < 0,4$ ;
  - $\mathrm{e}^{2,1} - 8,4 \approx -0,234 < 0$ et $\mathrm{e}^{2,2} - 8,8 \approx 0,225 > 0$, donc $2,1 < x_2 < 2,2$.
---
