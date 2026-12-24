---
titre: Étude complète d’une fonction rationnelle
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - derivation
  - second-degre
ordre: 1
enonce: |
  Soit $f$ la fonction définie sur $\R\setminus\{1\}$ par

  $$
  f(x) = \frac{x^2 + 3}{x - 1},
  $$

  et $\mathcal{C}_f$ sa courbe représentative dans un repère.

  1. Justifier que $f$ est dérivable sur $\interoo{-\infty}{1}$ et sur $\interoo{1}{+\infty}$, puis montrer que
     $$
     f'(x) = \frac{x^2 - 2x - 3}{(x - 1)^2}.
     $$
  2. Étudier le signe de $f'(x)$ selon les valeurs de $x$.
  3. Dresser le tableau de variations de $f$ (les limites ne sont pas demandées).
  4. Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point d’abscisse $0$.
  5. Existe-t-il un autre point de $\mathcal{C}_f$ où la tangente est parallèle à $T$ ? Si oui, donner une équation de cette tangente.
  6. Montrer que, pour tout $x > 1$, on a $f(x) \geq 6$.
indices:
  - |
    $f$ est un quotient : utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$. Le signe de $f'(x)$ est celui de son numérateur, qui est un trinôme du second degré : pense à $\Delta$ et au tableau de signes.
  - |
    Racines du numérateur : $-1$ et $3$. N’oublie pas la valeur interdite $1$ dans le tableau (double barre). Question 5 : deux droites sont parallèles si elles ont le même coefficient directeur, donc il faut résoudre $f'(x) = f'(0)$. Question 6 : lis le minimum de $f$ sur $\interoo{1}{+\infty}$ dans le tableau, ou étudie le signe de $f(x) - 6$.
correction: |
  > **1. Démarche.** $f$ est un quotient. On justifie d’abord la dérivabilité (le dénominateur ne doit pas s’annuler), puis on applique $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.

  **Étape 1 : dérivabilité.** On pose $u(x) = x^2 + 3$ et $v(x) = x - 1$. Ce sont des fonctions polynômes, dérivables sur $\R$. De plus, $v(x) = 0$ seulement pour $x = 1$ : $v$ ne s’annule ni sur $\interoo{-\infty}{1}$, ni sur $\interoo{1}{+\infty}$. Donc $f = \dfrac{u}{v}$ est dérivable sur chacun de ces deux intervalles.

  **Étape 2 : calcul de $f'(x)$.** On a $u'(x) = 2x$ et $v'(x) = 1$. Pour tout $x \neq 1$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{2x(x - 1) - (x^2 + 3) \times 1}{(x - 1)^2} \\
  &= \frac{2x^2 - 2x - x^2 - 3}{(x - 1)^2} \\
  &= \frac{x^2 - 2x - 3}{(x - 1)^2}.
  \end{aligned}
  $$

  C’est bien l’expression demandée.

  > **2. Démarche.** Un quotient a le signe de son numérateur si son dénominateur est strictement positif. Ici, le dénominateur est un carré : il suffit donc d’étudier le signe du trinôme $x^2 - 2x - 3$.

  **Étape 1 : signe du dénominateur.** Pour $x \neq 1$, $(x - 1)^2 > 0$. Donc $f'(x)$ a le même signe que $x^2 - 2x - 3$.

  **Étape 2 : racines du numérateur.** C’est un trinôme avec $a = 1$, $b = -2$ et $c = -3$ :

  $$
  \begin{aligned}
  \Delta &= b^2 - 4ac \\
  &= (-2)^2 - 4 \times 1 \times (-3) \\
  &= 4 + 12 \\
  &= 16 > 0.
  \end{aligned}
  $$

  Il a donc deux racines :

  $$
  \begin{aligned}
  x_1 &= \frac{-b - \sqrt{\Delta}}{2a} = \frac{2 - 4}{2} = -1 \\
  x_2 &= \frac{-b + \sqrt{\Delta}}{2a} = \frac{2 + 4}{2} = 3.
  \end{aligned}
  $$

  **Étape 3 : signe.** Comme $a = 1 > 0$, le trinôme est positif à l’extérieur des racines et négatif entre elles. En tenant compte de la valeur interdite $1$ :

  - $f'(x) > 0$ sur $\interoo{-\infty}{-1}$ et sur $\interoo{3}{+\infty}$ ;
  - $f'(x) < 0$ sur $\interoo{-1}{1}$ et sur $\interoo{1}{3}$ ;
  - $f'(-1) = f'(3) = 0$.

  > **3. Démarche.** On reporte le signe de $f'(x)$ dans un tableau, sans oublier la double barre en $1$, valeur interdite. On calcule les valeurs de $f$ en $-1$ et en $3$.

  $$
  \begin{aligned}
  f(-1) &= \frac{(-1)^2 + 3}{-1 - 1} = \frac{4}{-2} = -2 \\
  f(3) &= \frac{3^2 + 3}{3 - 1} = \frac{12}{2} = 6.
  \end{aligned}
  $$

  $$
  \begin{array}{|c|ccccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & 3 & & +\infty \\
  \hline
  x^2 - 2x - 3 & & + & 0 & - & | & - & 0 & + & \\
  (x - 1)^2 & & + & | & + & 0 & + & | & + & \\
  \hline
  f'(x) & & + & 0 & - & \| & - & 0 & + & \\
  \hline
   & & & -2 & & \| & & & & \\
  f & & \nearrow & & \searrow & \| & \searrow & & \nearrow & \\
   & & & & & \| & & 6 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ admet un maximum local égal à $-2$ en $x = -1$ et un minimum local égal à $6$ en $x = 3$. Ici, le maximum local est plus petit que le minimum local : ce n’est pas une erreur, car ils se trouvent de part et d’autre de la valeur interdite.

  > **4. Démarche.** On utilise la formule $y = f'(a)(x - a) + f(a)$ avec $a = 0$.

  $$
  \begin{aligned}
  f(0) &= \frac{0^2 + 3}{0 - 1} = \frac{3}{-1} = -3 \\
  f'(0) &= \frac{0^2 - 2 \times 0 - 3}{(0 - 1)^2} = \frac{-3}{1} = -3.
  \end{aligned}
  $$

  Donc $y = -3(x - 0) + (-3)$.

  **Conclusion.** La tangente $T$ a pour équation $y = -3x - 3$.

  > **5. Démarche.** Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. Celui de la tangente au point d’abscisse $x$ est $f'(x)$, et celui de $T$ est $-3$. On résout donc $f'(x) = -3$.

  **Étape 1 : résolution.** Pour $x \neq 1$, on peut multiplier les deux membres par $(x - 1)^2 \neq 0$ :

  $$
  \begin{aligned}
  & f'(x) = -3 \\
  \iff\ & x^2 - 2x - 3 = -3(x - 1)^2 \\
  \iff\ & x^2 - 2x - 3 = -3(x^2 - 2x + 1) \\
  \iff\ & x^2 - 2x - 3 = -3x^2 + 6x - 3 \\
  \iff\ & 4x^2 - 8x = 0 \\
  \iff\ & 4x(x - 2) = 0 \\
  \iff\ & x = 0 \ \text{ ou } \ x = 2.
  \end{aligned}
  $$

  La solution $x = 0$ correspond à $T$ elle-même. L’autre solution, $x = 2$, est différente de $1$ : elle convient.

  **Étape 2 : équation de la tangente au point d’abscisse $2$.** On a $f(2) = \dfrac{2^2 + 3}{2 - 1} = 7$ et $f'(2) = -3$, donc

  $$
  \begin{aligned}
  y &= -3(x - 2) + 7 \\
  &= -3x + 6 + 7 \\
  &= -3x + 13.
  \end{aligned}
  $$

  **Conclusion.** Oui, il existe un autre point : celui d’abscisse $2$, de coordonnées $(2\,;\,7)$. La tangente y a pour équation $y = -3x + 13$. Elle est parallèle à $T$, sans être confondue avec elle, car les ordonnées à l’origine sont différentes ($13 \neq -3$).

  > **6. Démarche.** On demande une inégalité valable sur tout un intervalle : on cherche le **minimum** de $f$ sur cet intervalle, que l’on lit dans le tableau de variations.

  D’après le tableau, sur $\interoo{1}{+\infty}$, $f$ est décroissante sur $\interof{1}{3}$ puis croissante sur $\interfo{3}{+\infty}$. Elle admet donc sur cet intervalle un minimum, atteint en $3$, et égal à $f(3) = 6$.

  **Conclusion.** Pour tout $x > 1$, $f(x) \geq 6$.

  *Autre méthode, par le calcul :* pour montrer que $f(x) \geq 6$, on étudie le signe de la différence $f(x) - 6$. Pour $x > 1$ :

  $$
  \begin{aligned}
  f(x) - 6 &= \frac{x^2 + 3 - 6(x - 1)}{x - 1} \\
  &= \frac{x^2 - 6x + 9}{x - 1} \\
  &= \frac{(x - 3)^2}{x - 1}.
  \end{aligned}
  $$

  Le numérateur est un carré, donc positif ou nul, et $x - 1 > 0$ : la différence est positive ou nulle, donc $f(x) \geq 6$.

  **À retenir.** Pour une fonction rationnelle, le dénominateur de la dérivée est un carré : seul le signe du numérateur compte. Des tangentes parallèles se cherchent en résolvant $f'(x) = m$. Une inégalité sur un intervalle se lit souvent dans le tableau de variations.
---
