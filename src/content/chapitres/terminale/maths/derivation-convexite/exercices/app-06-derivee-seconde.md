---
titre: Calculer des dérivées secondes
type: application
notion: Dérivée seconde
difficulte: Facile
ordre: 6

enonce: |
  1. Pour chacune des fonctions suivantes, calculer $f'(x)$ puis $f''(x)$.
     1. $f(x) = x^4 - 2x^3 + 5x - 1$ sur $\R$.
     2. $g(x) = \mathrm{e}^{3x}$ sur $\R$.
     3. $h(x) = x\,\mathrm{e}^x$ sur $\R$.
     4. $k(x) = \dfrac{1}{x}$ sur $\interoo{0}{+\infty}$.
     5. $m(x) = (2x - 1)^5$ sur $\R$.
  2. Un objet se déplace sur un axe. Sa position à l’instant $t$ (en secondes), pour $t \in \interff{0}{5}$, est $x(t) = t^3 - 6t^2 + 9t$ (en mètres). Sa vitesse est $x'(t)$ et son accélération est $x''(t)$.
     1. Calculer la vitesse et l’accélération à l’instant $t$.
     2. À quels instants la vitesse est-elle nulle ?
     3. À quel instant l’accélération est-elle nulle ? Montrer que la vitesse est minimale à cet instant, et donner cette vitesse minimale.

indices:
  - |
    $f''$ est la dérivée de $f'$ : on dérive deux fois de suite. Pour $h$, dérive le produit, puis dérive à nouveau le résultat, qui est encore un produit.
  - |
    Question 2.c : l’accélération $x''(t)$ est la dérivée de la vitesse $x'(t)$. Son signe donne les variations de la vitesse.

correction: |
  > **1. Démarche.** On dérive une première fois, on **simplifie** ou on factorise le résultat, puis on le dérive à nouveau.

  **1.a. Fonction $f$ (polynôme).**

  $$
  \begin{aligned}
  f'(x) &= 4x^3 - 6x^2 + 5 \\
  f''(x) &= 12x^2 - 12x
  \end{aligned}
  $$

  **1.b. Fonction $g$.** On utilise $\left(\mathrm{e}^{ax}\right)' = a\,\mathrm{e}^{ax}$ deux fois :

  $$
  \begin{aligned}
  g'(x) &= 3\,\mathrm{e}^{3x} \\
  g''(x) &= 3 \times 3\,\mathrm{e}^{3x} = 9\,\mathrm{e}^{3x}
  \end{aligned}
  $$

  **1.c. Fonction $h$ (produit).** On factorise $h'(x)$ avant de dériver à nouveau :

  $$
  \begin{aligned}
  h'(x) &= \mathrm{e}^x + x\,\mathrm{e}^x = (x + 1)\,\mathrm{e}^x \\
  h''(x) &= \mathrm{e}^x + (x + 1)\,\mathrm{e}^x = (x + 2)\,\mathrm{e}^x
  \end{aligned}
  $$

  **1.d. Fonction $k$.** On écrit les puissances avec des exposants négatifs :

  $$
  \begin{aligned}
  k(x) &= x^{-1} \\
  k'(x) &= -x^{-2} = -\frac{1}{x^2} \\
  k''(x) &= 2x^{-3} = \frac{2}{x^3}
  \end{aligned}
  $$

  **1.e. Fonction $m$.** On utilise $(u^n)' = n\,u'\,u^{n-1}$ avec $u(x) = 2x - 1$ et $u'(x) = 2$ :

  $$
  \begin{aligned}
  m'(x) &= 5 \times 2 \times (2x - 1)^4 \\
  &= 10(2x - 1)^4 \\
  m''(x) &= 10 \times 4 \times 2 \times (2x - 1)^3 \\
  &= 80(2x - 1)^3
  \end{aligned}
  $$

  > **2.a. Démarche.** La vitesse est la dérivée de la position ; l’accélération est la dérivée de la vitesse.

  $$
  \begin{aligned}
  x'(t) &= 3t^2 - 12t + 9 \\
  x''(t) &= 6t - 12
  \end{aligned}
  $$

  La vitesse s’exprime en $\text{m} \cdot \text{s}^{-1}$ et l’accélération en $\text{m} \cdot \text{s}^{-2}$.

  > **2.b. Démarche.** On résout $x'(t) = 0$ : c’est une équation du second degré, que l’on simplifie d’abord par $3$.

  $$
  \begin{aligned}
  & 3t^2 - 12t + 9 = 0 \\
  \iff\ & t^2 - 4t + 3 = 0 \\
  \iff\ & (t - 1)(t - 3) = 0.
  \end{aligned}
  $$

  **Conclusion.** La vitesse est nulle à $t = 1$ s et à $t = 3$ s : l’objet change alors de sens.

  > **2.c. Démarche.** On étudie les variations de la vitesse grâce au signe de sa dérivée, l’accélération.

  **Étape 1 : annulation.** $6t - 12 = 0 \iff t = 2$.

  **Étape 2 : variations de la vitesse.** Si $t < 2$, $x''(t) < 0$ : la vitesse diminue. Si $t > 2$, $x''(t) > 0$ : elle augmente.

  **Étape 3 : valeur minimale.** $x'(2) = 3 \times 4 - 12 \times 2 + 9 = 12 - 24 + 9 = -3$.

  **Conclusion.** L’accélération est nulle à $t = 2$ s. La vitesse est alors minimale et vaut $-3\,\text{m} \cdot \text{s}^{-1}$. Le signe négatif signifie que l’objet recule.

  **À retenir.** $f''$ donne les variations de $f'$, comme $f'$ donne celles de $f$. Factoriser $f'(x)$ avant de dériver simplifie presque toujours le calcul.
---
