---
titre: Fonction auxiliaire et minimum d’une fonction
type: controle
difficulte: Moyen
duree_estimee: 45
chapitres_mobilises:
  - continuite
  - limites-fonctions
  - Dérivation (Première)
ordre: 1

enonce: |
  **Partie A.** Soit $g$ la fonction définie sur $\interfo{0}{+\infty}$ par $g(x) = x\,\mathrm{e}^x - 1$.

  1. Calculer $g'(x)$ et étudier les variations de $g$. Déterminer la limite de $g$ en $+\infty$.
  2. Montrer que l’équation $g(x) = 0$ admet une unique solution $\alpha$ dans $\interfo{0}{+\infty}$, et que $0,56 < \alpha < 0,57$.
  3. En déduire le signe de $g(x)$ selon les valeurs de $x$.

  **Partie B.** Soit $f$ la fonction définie sur $\interfo{0}{+\infty}$ par $f(x) = (x - 1)\,\mathrm{e}^x - x$.

  1. Montrer que, pour tout $x \geq 0$, $f'(x) = g(x)$.
  2. Déterminer la limite de $f$ en $+\infty$, puis dresser le tableau de variations de $f$.
  3. Montrer que $f(\alpha) = 1 - \alpha - \dfrac{1}{\alpha}$.
  4. Étudier les variations de $h : x \mapsto x + \dfrac{1}{x}$ sur $\interof{0}{1}$, puis en déduire un encadrement de $f(\alpha)$ d’amplitude $0,03$.
  5. Montrer que l’équation $f(x) = 0$ admet une unique solution $\beta$ dans $\interfo{0}{+\infty}$, et donner un encadrement de $\beta$ à $10^{-1}$ près.

indices:
  - |
    Partie A : $g'(x) = (x + 1)\,\mathrm{e}^x$ est strictement positif. Calcule $g(0)$, puis $g(0,56)$ et $g(0,57)$ à la calculatrice. Partie B, question 1 : dérive le produit $(x - 1)\,\mathrm{e}^x$.
  - |
    Partie B, question 3 : $g(\alpha) = 0$ donne $\alpha\,\mathrm{e}^{\alpha} = 1$, donc $\mathrm{e}^{\alpha} = \dfrac{1}{\alpha}$. Remplace dans $f(\alpha)$.
  - |
    Partie B, question 4 : $h$ est décroissante sur $\interof{0}{1}$, donc elle renverse l’ordre. Question 5 : sur $\interff{0}{\alpha}$, $f$ reste négative ; travaille sur $\interfo{\alpha}{+\infty}$.

correction: |
  **Partie A**

  > **1. Démarche.** $g$ contient un produit $x \times \mathrm{e}^x$ : on dérive avec $(uv)' = u'v + uv'$, puis on étudie le signe.

  **Étape 1 : dérivée.** $g$ est dérivable sur $\interfo{0}{+\infty}$. Avec $u(x) = x$ et $v(x) = \mathrm{e}^x$ :

  $$
  g'(x) = 1 \times \mathrm{e}^x + x \times \mathrm{e}^x = (x + 1)\,\mathrm{e}^x.
  $$

  **Étape 2 : signe.** Pour $x \geq 0$, $x + 1 > 0$ et $\mathrm{e}^x > 0$, donc $g'(x) > 0$.

  **Étape 3 : limite.** En $+\infty$, $x$ et $\mathrm{e}^x$ tendent vers $+\infty$. Par produit, $x\,\mathrm{e}^x$ tend vers $+\infty$, et retrancher $1$ ne change rien.

  **Conclusion.** $g$ est strictement croissante sur $\interfo{0}{+\infty}$ et $\lim\limits_{x \to +\infty} g(x) = +\infty$.

  > **2. Démarche.** On applique le corollaire du théorème des valeurs intermédiaires sur $\interfo{0}{+\infty}$, puis on encadre à la calculatrice.

  **Étape 1 : existence et unicité.**

  - $g$ est continue sur $\interfo{0}{+\infty}$, car elle est dérivable ;
  - $g$ est strictement croissante ;
  - $g(0) = 0 - 1 = -1 < 0$ et $\lim\limits_{x \to +\infty} g(x) = +\infty$ : $0$ est compris entre les deux.

  L’équation $g(x) = 0$ admet donc une unique solution $\alpha$.

  **Étape 2 : encadrement.** $g(0{,}56) \approx -0{,}020 < 0$ et $g(0{,}57) \approx 0{,}008 > 0$.

  **Conclusion.** $\alpha$ existe, est unique, et $0{,}56 < \alpha < 0{,}57$.

  > **3. Démarche.** Une fonction strictement croissante qui s’annule en $\alpha$ est négative avant et positive après.

  **Conclusion.** $g(x) < 0$ sur $\interfo{0}{\alpha}$, $g(\alpha) = 0$ et $g(x) > 0$ sur $\interoo{\alpha}{+\infty}$.

  **Partie B**

  > **1. Démarche.** On dérive encore un produit, $(x - 1)\,\mathrm{e}^x$, puis on simplifie pour reconnaître $g(x)$.

  $f$ est dérivable sur $\interfo{0}{+\infty}$ et :

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^x + (x - 1)\,\mathrm{e}^x - 1 \\
  &= \mathrm{e}^x(1 + x - 1) - 1 \\
  &= x\,\mathrm{e}^x - 1 \\
  &= g(x).
  \end{aligned}
  $$

  > **2. Démarche.** En $+\infty$, $(x - 1)\,\mathrm{e}^x$ tend vers $+\infty$ et $-x$ vers $-\infty$ : c’est une forme indéterminée. On factorise par le terme dominant $\mathrm{e}^x$. Pour les variations, le signe de $f' = g$ est connu.

  **Étape 1 : limite.** Pour tout $x \geq 0$ :

  $$
  \begin{aligned}
  f(x) &= \mathrm{e}^x\left(x - 1 - \frac{x}{\mathrm{e}^x}\right) \\
  &= \mathrm{e}^x\left(x - 1 - x\,\mathrm{e}^{-x}\right).
  \end{aligned}
  $$

  Par croissances comparées, $x\,\mathrm{e}^{-x}$ tend vers $0$. La parenthèse tend donc vers $+\infty$, et $\mathrm{e}^x$ aussi. Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **Étape 2 : variations.** D’après la partie A, $f'(x) = g(x)$ est négatif sur $\interfo{0}{\alpha}$ et positif sur $\interoo{\alpha}{+\infty}$. De plus, $f(0) = (0 - 1) \times 1 - 0 = -1$.

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \alpha & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & -1 & & & & +\infty \\
  f & & \searrow & & \nearrow & \\
   & & & f(\alpha) & & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On utilise la définition de $\alpha$, c’est-à-dire $g(\alpha) = 0$, pour remplacer $\mathrm{e}^{\alpha}$ par une expression sans exponentielle.

  **Étape 1 : valeur de $\mathrm{e}^{\alpha}$.** $g(\alpha) = 0$ donne $\alpha\,\mathrm{e}^{\alpha} = 1$. Comme $\alpha \neq 0$, $\mathrm{e}^{\alpha} = \dfrac{1}{\alpha}$.

  **Étape 2 : on remplace.**

  $$
  \begin{aligned}
  f(\alpha) &= (\alpha - 1)\,\mathrm{e}^{\alpha} - \alpha \\
  &= (\alpha - 1) \times \frac{1}{\alpha} - \alpha \\
  &= 1 - \frac{1}{\alpha} - \alpha.
  \end{aligned}
  $$

  **Conclusion.** $f(\alpha) = 1 - \alpha - \dfrac{1}{\alpha}$.

  > **4. Démarche.** On remarque que $f(\alpha) = 1 - h(\alpha)$. On étudie les variations de $h$ pour encadrer $h(\alpha)$, puis on revient à $f(\alpha)$ en faisant attention au sens des inégalités.

  **Étape 1 : variations de $h$.** $h$ est dérivable sur $\interof{0}{1}$ et

  $$
  h'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2}.
  $$

  Si $0 < x < 1$, alors $x^2 < 1$ et $h'(x) < 0$ : $h$ est strictement décroissante sur $\interof{0}{1}$.

  **Étape 2 : encadrement de $h(\alpha)$.** $0{,}56 < \alpha < 0{,}57$, et $h$ est décroissante, donc l’ordre s’inverse :

  $$
  h(0{,}57) < h(\alpha) < h(0{,}56).
  $$

  À la calculatrice, $h(0{,}57) \approx 2{,}3244$ et $h(0{,}56) \approx 2{,}3457$. Donc $2{,}32 < h(\alpha) < 2{,}35$.

  **Étape 3 : encadrement de $f(\alpha)$.** On multiplie par $-1$ (l’ordre s’inverse), puis on ajoute $1$ :

  $$
  1 - 2{,}35 < 1 - h(\alpha) < 1 - 2{,}32.
  $$

  **Conclusion.** $-1{,}35 < f(\alpha) < -1{,}32$ : l’amplitude est bien $0{,}03$.

  > **5. Démarche.** On traite séparément les deux intervalles du tableau : sur le premier, $f$ reste négative ; sur le second, on applique le corollaire du théorème des valeurs intermédiaires.

  **Étape 1 : sur $\interff{0}{\alpha}$.** $f$ est décroissante, donc $f(x) \leq f(0) = -1 < 0$ : aucune solution.

  **Étape 2 : sur $\interfo{\alpha}{+\infty}$.** $f$ est continue et strictement croissante, de $f(\alpha) < 0$ à $+\infty$. L’équation $f(x) = 0$ y admet une unique solution $\beta$.

  **Étape 3 : encadrement.**

  $$
  \begin{aligned}
  f(1) &= 0 - 1 = -1 < 0 \\
  f(2) &= \mathrm{e}^2 - 2 \approx 5{,}39 > 0 \\
  f(1{,}3) &\approx -0{,}199 < 0 \\
  f(1{,}4) &\approx 0{,}222 > 0
  \end{aligned}
  $$

  **Conclusion.** L’équation $f(x) = 0$ admet une unique solution $\beta$ dans $\interfo{0}{+\infty}$, et $1{,}3 < \beta < 1{,}4$.

  **À retenir.** La partie A sert toujours à la partie B : ici, le signe de la fonction auxiliaire $g$ est exactement le signe de $f'$. Et l’égalité $g(\alpha) = 0$ sert à simplifier $f(\alpha)$.
---
