---
titre: Retrouver une parabole, puis la comparer à une droite
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - second-degre
  - Fonctions (Seconde)
ordre: 4
enonce: |
  Dans un repère, on note $\mathcal{P}$ la courbe d’une fonction polynôme du second degré $f$. On sait que $\mathcal{P}$ a pour sommet le point $S(2\,;\,-3)$ et qu’elle passe par le point $A(0\,;\,1)$.

  1. Justifier qu’il existe un réel $a \neq 0$ tel que, pour tout réel $x$, $f(x) = a(x - 2)^2 - 3$. Montrer ensuite que $a = 1$.
  2. Développer $f(x)$, puis dresser le tableau de variations de $f$ sur $\R$.
  3. Déterminer les abscisses des points d’intersection de $\mathcal{P}$ avec l’axe des abscisses.
  4. Résoudre l’inéquation $f(x) \leq 6$.
  5. On considère la droite $d$ d’équation $y = -2x + 1$.
     1. Montrer que, pour tout réel $x$, $f(x) - (-2x + 1) = x(x - 2)$.
     2. En déduire la position relative de $\mathcal{P}$ et de $d$, puis les coordonnées de leurs points d’intersection.
indices:
  - |
    La forme canonique $a(x - \alpha)^2 + \beta$ fait apparaître le sommet $(\alpha\,;\,\beta)$ de la parabole. Pour trouver $a$, utilise le point $A$ : $f(0) = 1$.
  - |
    Question 3 : avec la forme canonique, $f(x) = 0$ revient à $(x - 2)^2 = 3$. Question 4 : passe tout à gauche et étudie le signe du trinôme $x^2 - 4x - 5$. Question 5 : la courbe est au-dessus de la droite là où la différence $f(x) - (-2x + 1)$ est positive.
correction: |
  > **1. Démarche.** Toute fonction polynôme du second degré s’écrit sous forme canonique $a(x - \alpha)^2 + \beta$, où $(\alpha\,;\,\beta)$ est le sommet de sa parabole. On lit $\alpha$ et $\beta$ sur le sommet, puis on trouve $a$ grâce au point $A$.

  **Étape 1 : forme canonique.** Le sommet de $\mathcal{P}$ est $S(2\,;\,-3)$, donc $\alpha = 2$ et $\beta = -3$. Il existe donc un réel $a \neq 0$ tel que, pour tout réel $x$,

  $$
  f(x) = a(x - 2)^2 - 3.
  $$

  **Étape 2 : calcul de $a$.** Le point $A(0\,;\,1)$ appartient à $\mathcal{P}$, donc $f(0) = 1$ :

  $$
  \begin{aligned}
  f(0) = 1 &\iff a \times (0 - 2)^2 - 3 = 1 \\
  &\iff 4a - 3 = 1 \\
  &\iff 4a = 4 \\
  &\iff a = 1.
  \end{aligned}
  $$

  **Conclusion.** Pour tout réel $x$, $f(x) = (x - 2)^2 - 3$.

  > **2. Démarche.** On développe le carré. Le sens de variation se lit sur le signe de $a$ et sur l’abscisse du sommet.

  **Étape 1 : développement.** Avec l’identité $(x - 2)^2 = x^2 - 4x + 4$ :

  $$
  \begin{aligned}
  f(x) &= (x - 2)^2 - 3 \\
  &= x^2 - 4x + 4 - 3 \\
  &= x^2 - 4x + 1.
  \end{aligned}
  $$

  **Étape 2 : variations.** Comme $a = 1 > 0$, la parabole est tournée vers le haut. L’abscisse du sommet est $2$, donc $f$ est décroissante sur $\interof{-\infty}{2}$, puis croissante sur $\interfo{2}{+\infty}$. Son minimum est l’ordonnée du sommet, $f(2) = -3$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
  f & & \searrow & -3 & \nearrow & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On résout $f(x) = 0$. La forme canonique évite le discriminant : on isole le carré.

  Un point de l’axe des abscisses a une ordonnée nulle : on résout $f(x) = 0$.

  $$
  \begin{aligned}
  & f(x) = 0 \\
  \iff\ & (x - 2)^2 - 3 = 0 \\
  \iff\ & (x - 2)^2 = 3 \\
  \iff\ & x - 2 = -\sqrt{3} \ \text{ ou }\ x - 2 = \sqrt{3} \\
  \iff\ & x = 2 - \sqrt{3} \ \text{ ou }\ x = 2 + \sqrt{3}.
  \end{aligned}
  $$

  **Conclusion.** $\mathcal{P}$ coupe l’axe des abscisses aux points d’abscisses $2 - \sqrt{3} \approx 0{,}27$ et $2 + \sqrt{3} \approx 3{,}73$.

  *Vérification avec le discriminant :* pour $x^2 - 4x + 1$, $\Delta = 16 - 4 = 12$ et $\sqrt{12} = 2\sqrt{3}$, donc les racines sont $\dfrac{4 \pm 2\sqrt{3}}{2} = 2 \pm \sqrt{3}$.

  > **4. Démarche.** On se ramène au signe d’un trinôme : on passe tout à gauche, on cherche les racines, puis on applique la règle « signe de $a$ à l’extérieur des racines ».

  **Étape 1 : se ramener à $0$.**

  $$
  \begin{aligned}
  f(x) \leq 6 &\iff x^2 - 4x + 1 - 6 \leq 0 \\
  &\iff x^2 - 4x - 5 \leq 0.
  \end{aligned}
  $$

  **Étape 2 : racines du trinôme.** On a $a = 1$, $b = -4$ et $c = -5$ :

  $$
  \begin{aligned}
  \Delta &= (-4)^2 - 4 \times 1 \times (-5) \\
  &= 16 + 20 \\
  &= 36 \\
  &= 6^2.
  \end{aligned}
  $$

  $\Delta > 0$, donc le trinôme a deux racines :

  $$
  x_1 = \frac{4 - 6}{2} = -1
  $$

  et

  $$
  x_2 = \frac{4 + 6}{2} = 5.
  $$

  **Étape 3 : tableau de signes.** Comme $a = 1 > 0$, le trinôme est positif à l’extérieur des racines et négatif entre elles :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 5 & & +\infty \\
  \hline
  x^2 - 4x - 5 & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  On cherche les valeurs de $x$ pour lesquelles le trinôme est négatif **ou nul** : les racines conviennent, donc les crochets sont fermés.

  **Conclusion.** L’ensemble des solutions est $\interff{-1}{5}$.

  > **5.a. Démarche.** On calcule la différence, puis on factorise.

  Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(x) - (-2x + 1) &= x^2 - 4x + 1 + 2x - 1 \\
  &= x^2 - 2x \\
  &= x(x - 2).
  \end{aligned}
  $$

  *Attention :* on retranche toute l’expression $-2x + 1$, donc ses deux termes changent de signe.

  > **5.b. Démarche.** La courbe est au-dessus de la droite quand $f(x) - (-2x + 1) \geq 0$, en dessous quand cette différence est négative. Les points communs correspondent aux valeurs qui l’annulent.

  **Étape 1 : signe de la différence.** $x(x - 2)$ est un trinôme de racines $0$ et $2$, avec $a = 1 > 0$ :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 0 & & 2 & & +\infty \\
  \hline
  x(x - 2) & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  **Étape 2 : position relative.**

  - Si $x < 0$ ou $x > 2$, alors $f(x) > -2x + 1$ : $\mathcal{P}$ est au-dessus de $d$.
  - Si $0 < x < 2$, alors $f(x) < -2x + 1$ : $\mathcal{P}$ est en dessous de $d$.

  **Étape 3 : points d’intersection.** Un point $M(x\,;\,y)$ est commun à $\mathcal{P}$ et à $d$ si et seulement si ses coordonnées vérifient les deux équations. On garde l’équation de $d$ et on remplace l’autre par la différence des deux :

  $$
  \begin{aligned}
  & \begin{cases} y = f(x) \\ y = -2x + 1 \end{cases} \\
  \iff\ & \begin{cases} y = -2x + 1 \\ x(x - 2) = 0 \end{cases} \\
  \iff\ & \begin{cases} x = 0 \\ y = 1 \end{cases}
  \ \text{ou}\
  \begin{cases} x = 2 \\ y = -3 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $\mathcal{P}$ et $d$ se coupent aux points $(0\,;\,1)$, c’est-à-dire $A$, et $(2\,;\,-3)$, c’est-à-dire $S$.

  **À retenir.** Le sommet d’une parabole donne directement la forme canonique, et un seul autre point suffit ensuite pour trouver $a$. Pour comparer une courbe et une droite, on étudie le signe de la **différence** de leurs expressions.
---
