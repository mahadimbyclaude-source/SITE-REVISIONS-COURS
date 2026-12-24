---
titre: Une équation de degré 3 à trois solutions
type: application
notion: Unique solution d’une équation
difficulte: Moyen
ordre: 8

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 3x + 1$.

  1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
  2. Calculer $f'(x)$ et dresser le tableau de variations complet de $f$.
  3. Montrer que l’équation $f(x) = 0$ admet exactement trois solutions $\alpha < \beta < \gamma$.
  4. Donner, pour chacune, un intervalle d’amplitude $1$ qui la contient, puis encadrer $\beta$ à $10^{-1}$ près.

indices:
  - |
    $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. Calcule $f(-1)$ et $f(1)$ pour compléter le tableau.
  - |
    Question 3 : applique le corollaire du théorème des valeurs intermédiaires sur chacun des trois intervalles $\interof{-\infty}{-1}$, $\interff{-1}{1}$ et $\interfo{1}{+\infty}$.

correction: |
  > **1. Démarche.** On factorise par le terme de plus haut degré, $x^3$, pour lever la forme indéterminée.

  Pour $x \neq 0$ :

  $$
  f(x) = x^3\left(1 - \frac{3}{x^2} + \frac{1}{x^3}\right).
  $$

  La parenthèse tend vers $1$ en $-\infty$ et en $+\infty$. Par produit, $f$ a les mêmes limites que $x^3$ :

  $$
  \begin{aligned}
  \lim_{x \to -\infty} f(x) &= -\infty \\
  \lim_{x \to +\infty} f(x) &= +\infty
  \end{aligned}
  $$

  > **2. Démarche.** On dérive, on factorise la dérivée pour trouver son signe, puis on calcule les extremums.

  **Étape 1 : dérivée.** $f$ est un polynôme, donc dérivable sur $\R$ :

  $$
  \begin{aligned}
  f'(x) &= 3x^2 - 3 \\
  &= 3(x^2 - 1) \\
  &= 3(x - 1)(x + 1).
  \end{aligned}
  $$

  **Étape 2 : signe.** C’est un trinôme de racines $-1$ et $1$, avec un coefficient dominant $3 > 0$. Il est positif à l’extérieur des racines et négatif entre elles.

  **Étape 3 : extremums.**

  $$
  \begin{aligned}
  f(-1) &= -1 + 3 + 1 = 3 \\
  f(1) &= 1 - 3 + 1 = -1
  \end{aligned}
  $$

  **Conclusion.** On obtient le tableau de variations :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 3 & & & & +\infty \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & -\infty & & & & -1 & & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On applique le corollaire du théorème des valeurs intermédiaires sur chacun des trois intervalles de monotonie, puis on vérifie que les solutions sont différentes.

  $f$ est continue sur $\R$, car c’est un polynôme.

  **Étape 1 : sur $\interof{-\infty}{-1}$.** $f$ est strictement croissante, de $-\infty$ à $3$. Comme $0 < 3$, l’équation y a une unique solution $\alpha$.

  **Étape 2 : sur $\interff{-1}{1}$.** $f$ est strictement décroissante, de $3$ à $-1$. Comme $-1 < 0 < 3$, elle y a une unique solution $\beta$.

  **Étape 3 : sur $\interfo{1}{+\infty}$.** $f$ est strictement croissante, de $-1$ à $+\infty$. Comme $0 > -1$, elle y a une unique solution $\gamma$.

  **Étape 4 : solutions distinctes.** $f(-1) = 3$ et $f(1) = -1$ ne sont pas nuls : aucune solution n’est une borne commune.

  **Conclusion.** L’équation $f(x) = 0$ admet exactement trois solutions $\alpha < \beta < \gamma$.

  > **4. Démarche.** On calcule $f$ en des entiers pour repérer les changements de signe, puis on affine avec un pas de $0{,}1$ pour $\beta$.

  **Étape 1 : intervalles d’amplitude $1$.**

  | $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
  | --- | --- | --- | --- | --- | --- |
  | $f(x)$ | $-1$ | $3$ | $1$ | $-1$ | $3$ |

  Le signe change entre $-2$ et $-1$, entre $0$ et $1$, puis entre $1$ et $2$ :

  $$
  \begin{aligned}
  -2 &< \alpha < -1 \\
  0 &< \beta < 1 \\
  1 &< \gamma < 2
  \end{aligned}
  $$

  **Étape 2 : encadrement de $\beta$.**

  $$
  \begin{aligned}
  f(0{,}3) &= 0{,}027 - 0{,}9 + 1 \\
  &= 0{,}127 > 0 \\
  f(0{,}4) &= 0{,}064 - 1{,}2 + 1 \\
  &= -0{,}136 < 0
  \end{aligned}
  $$

  **Conclusion.** $0{,}3 < \beta < 0{,}4$.

  **À retenir.** Pour une fonction qui change plusieurs fois de variations, on rédige le corollaire **une fois par intervalle**. Le tableau de variations complet, avec limites et extremums, donne toutes les hypothèses.
---
