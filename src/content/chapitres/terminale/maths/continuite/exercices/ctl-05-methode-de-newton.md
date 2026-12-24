---
titre: La méthode de Newton pour calculer racine de 2
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - continuite
  - suites
  - Dérivation (Première)
ordre: 5

enonce: |
  On cherche des valeurs approchées de $\sqrt{2}$, unique solution positive de l’équation $x^2 - 2 = 0$. On note $f$ la fonction définie sur $\R$ par $f(x) = x^2 - 2$.

  **Partie A. Le principe.** Soit $a > 0$. On note $T_a$ la tangente à la courbe de $f$ au point d’abscisse $a$.

  1. Déterminer une équation de $T_a$.
  2. Montrer que $T_a$ coupe l’axe des abscisses au point d’abscisse $g(a)$, où $g$ est la fonction définie sur $\interoo{0}{+\infty}$ par $g(x) = \dfrac{1}{2}\left(x + \dfrac{2}{x}\right)$.

  **Partie B. La suite de Newton.** On définit la suite $(u_n)$ par $u_0 = 2$ et $u_{n+1} = g(u_n)$ : chaque terme est l’abscisse où la tangente au point d’abscisse précédente coupe l’axe des abscisses.

  1. Calculer $u_1$ et $u_2$ (valeur exacte de $u_2$ sous forme de fraction).
  2. Montrer par récurrence que $u_n > 0$ pour tout entier naturel $n$.
  3. Montrer que, pour tout entier naturel $n$, $u_{n+1} - \sqrt{2} = \dfrac{\left(u_n - \sqrt{2}\right)^2}{2u_n}$. En déduire que $u_n \geq \sqrt{2}$ pour tout $n$.
  4. Montrer que $u_{n+1} - u_n = \dfrac{2 - u_n^2}{2u_n}$, puis que la suite $(u_n)$ est décroissante.
  5. En déduire que $(u_n)$ converge, puis que sa limite est $\sqrt{2}$.

  **Partie C. La vitesse de convergence.** On pose $e_n = u_n - \sqrt{2}$ pour tout $n$.

  1. Montrer que, pour tout $n$, $0 \leq e_{n+1} \leq \dfrac{e_n^2}{2}$.
  2. Sachant que $e_0 \leq 0,6$, montrer que $e_4 < 10^{-8}$.
  3. Combien d’étapes de dichotomie, en partant de l’intervalle $\interff{1}{2}$, faudrait-il pour obtenir un encadrement de $\sqrt{2}$ d’amplitude inférieure à $10^{-8}$ ? Commenter.

indices:
  - |
    Partie A : la tangente au point d’abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$, avec $f'(a) = 2a$. Cherche le point où $y = 0$.
  - |
    Partie B, question 3 : réduis au même dénominateur $2u_n$ et reconnais une identité remarquable au numérateur. Question 5 : $g$ est continue sur $\interoo{0}{+\infty}$ et la limite vérifie $\ell \geq \sqrt{2} > 0$.
  - |
    Partie C, question 1 : comme $u_n \geq \sqrt{2} > 1$, on a $2u_n \geq 2$. Question 3 : après $n$ étapes, l’amplitude vaut $\dfrac{1}{2^n}$ ; compare $2^{26}$ et $2^{27}$ à $10^8$.

correction: |
  **Partie A**

  > **1. Démarche.** L’équation de la tangente au point d’abscisse $a$ est $y = f'(a)(x - a) + f(a)$. On calcule donc $f(a)$ et $f'(a)$.

  **Étape 1 : ingrédients.** $f(a) = a^2 - 2$. Comme $f'(x) = 2x$, $f'(a) = 2a$.

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  y &= 2a(x - a) + a^2 - 2 \\
  &= 2ax - 2a^2 + a^2 - 2 \\
  &= 2ax - a^2 - 2.
  \end{aligned}
  $$

  **Conclusion.** $T_a$ a pour équation $y = 2ax - a^2 - 2$.

  > **2. Démarche.** Un point de l’axe des abscisses a une ordonnée nulle : on résout $y = 0$, puis on reconnaît $g(a)$.

  Comme $a > 0$, $2a \neq 0$ et on peut diviser par $2a$ :

  $$
  \begin{aligned}
  & 2ax - a^2 - 2 = 0 \\
  \iff\ & 2ax = a^2 + 2 \\
  \iff\ & x = \frac{a^2 + 2}{2a} \\
  \iff\ & x = \frac{1}{2}\left(\frac{a^2}{a} + \frac{2}{a}\right) \\
  \iff\ & x = \frac{1}{2}\left(a + \frac{2}{a}\right).
  \end{aligned}
  $$

  **Conclusion.** $T_a$ coupe l’axe des abscisses au point d’abscisse $g(a)$.

  **Partie B**

  > **1. Démarche.** On applique $u_{n+1} = g(u_n)$ deux fois, avec des fractions exactes.

  $$
  \begin{aligned}
  u_1 &= \frac{1}{2}\left(2 + \frac{2}{2}\right) \\
  &= \frac{1}{2} \times 3 \\
  &= \frac{3}{2} \\
  u_2 &= \frac{1}{2}\left(\frac{3}{2} + \frac{4}{3}\right) \\
  &= \frac{1}{2} \times \frac{9 + 8}{6} \\
  &= \frac{17}{12} \approx 1{,}4167
  \end{aligned}
  $$

  On a utilisé $\dfrac{2}{u_1} = 2 \times \dfrac{2}{3} = \dfrac{4}{3}$.

  > **2. Démarche.** On raisonne par récurrence. Cette propriété garantit aussi qu’on ne divise jamais par $0$.

  **Étape 1 : initialisation.** $u_0 = 2 > 0$.

  **Étape 2 : hérédité.** Soit $n \in \N$ tel que $u_n > 0$. Alors $\dfrac{2}{u_n} > 0$, donc $u_n + \dfrac{2}{u_n} > 0$, et $u_{n+1}$, qui en est la moitié, est strictement positif.

  **Conclusion.** Pour tout $n \in \N$, $u_n > 0$ : la suite est bien définie.

  > **3. Démarche.** On réduit au même dénominateur et on reconnaît l’identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$, avec $b^2 = 2$.

  **Étape 1 : calcul.** On écrit d’abord $u_{n+1} = \dfrac{u_n^2 + 2}{2u_n}$. Alors :

  $$
  \begin{aligned}
  u_{n+1} - \sqrt{2} &= \frac{u_n^2 + 2}{2u_n} - \frac{2\sqrt{2}\,u_n}{2u_n} \\
  &= \frac{u_n^2 - 2\sqrt{2}\,u_n + \left(\sqrt{2}\right)^2}{2u_n} \\
  &= \frac{\left(u_n - \sqrt{2}\right)^2}{2u_n}.
  \end{aligned}
  $$

  **Étape 2 : signe.** Un carré est positif ou nul et $2u_n > 0$. Donc $u_{n+1} \geq \sqrt{2}$ pour tout $n \in \N$, c’est-à-dire $u_n \geq \sqrt{2}$ pour tout $n \geq 1$. De plus, $u_0 = 2 \geq \sqrt{2}$.

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq \sqrt{2}$.

  > **4. Démarche.** On calcule la différence de deux termes consécutifs, puis on étudie son signe avec la question 3.

  **Étape 1 : différence.**

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \frac{u_n^2 + 2}{2u_n} - \frac{2u_n^2}{2u_n} \\
  &= \frac{2 - u_n^2}{2u_n}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $u_n \geq \sqrt{2} > 0$, donc $u_n^2 \geq 2$ et $2 - u_n^2 \leq 0$. Le dénominateur $2u_n$ est strictement positif. Donc $u_{n+1} - u_n \leq 0$.

  **Conclusion.** La suite $(u_n)$ est décroissante.

  > **5. Démarche.** Convergence monotone pour l’existence de la limite, puis équation $\ell = g(\ell)$ pour sa valeur.

  **Étape 1 : convergence.** $(u_n)$ est décroissante et minorée par $\sqrt{2}$ : elle converge vers un réel $\ell$, avec $\ell \geq \sqrt{2} > 0$.

  **Étape 2 : équation.** $g$ est continue sur $\interoo{0}{+\infty}$, donc en $\ell$, et $g(\ell) = \ell$ :

  $$
  \begin{aligned}
  \frac{1}{2}\left(\ell + \frac{2}{\ell}\right) = \ell &\iff \ell + \frac{2}{\ell} = 2\ell \\
  &\iff \frac{2}{\ell} = \ell \\
  &\iff \ell^2 = 2.
  \end{aligned}
  $$

  **Étape 3 : choix.** Comme $\ell > 0$, $\ell = \sqrt{2}$.

  **Conclusion.** La suite $(u_n)$ converge vers $\sqrt{2}$.

  **Partie C**

  > **1. Démarche.** On réécrit l’égalité de la question B.3 avec $e_n = u_n - \sqrt{2}$, puis on majore la fraction en minorant son dénominateur.

  **Étape 1 : réécriture.** L’égalité devient $e_{n+1} = \dfrac{e_n^2}{2u_n}$. Comme $u_{n+1} \geq \sqrt{2}$, on a $e_{n+1} \geq 0$.

  **Étape 2 : majoration.** $u_n \geq \sqrt{2} \geq 1$, donc $2u_n \geq 2$. Diviser par un nombre plus grand donne un résultat plus petit :

  $$
  e_{n+1} = \frac{e_n^2}{2u_n} \leq \frac{e_n^2}{2}.
  $$

  **Conclusion.** Pour tout $n \in \N$, $0 \leq e_{n+1} \leq \dfrac{e_n^2}{2}$.

  > **2. Démarche.** On applique cette inégalité quatre fois de suite. À chaque fois, on élève au carré une inégalité entre nombres positifs, ce qui conserve l’ordre.

  $$
  \begin{aligned}
  e_1 &\leq \frac{0{,}6^2}{2} = 0{,}18 \\
  e_2 &\leq \frac{0{,}18^2}{2} = 0{,}0162 \\
  e_3 &\leq \frac{0{,}0162^2}{2} = 0{,}00013122 \\
  e_4 &\leq \frac{0{,}00013122^2}{2} \approx 8{,}6 \times 10^{-9}
  \end{aligned}
  $$

  **Conclusion.** $e_4 < 10^{-8}$ : $u_4$ est une valeur approchée de $\sqrt{2}$ à $10^{-8}$ près. À chaque étape, l’erreur est à peu près élevée au carré, donc le nombre de décimales exactes double environ.

  > **3. Démarche.** La dichotomie divise l’amplitude par $2$ à chaque étape. On cherche le premier $n$ tel que $\dfrac{1}{2^n} < 10^{-8}$.

  **Étape 1 : nombre d’étapes.** L’amplitude de départ est $1$. On veut $2^n > 10^8$. Or :

  $$
  \begin{aligned}
  2^{26} &= 67\,108\,864 < 10^8 \\
  2^{27} &= 134\,217\,728 > 10^8
  \end{aligned}
  $$

  **Étape 2 : comparaison.** La dichotomie demande $27$ étapes, contre $4$ pour la méthode de Newton.

  **Conclusion.** Il faudrait $27$ étapes de dichotomie. La méthode de Newton est bien plus rapide, mais elle demande de connaître la dérivée et de partir assez près de la solution.

  **À retenir.** La méthode de Newton remplace la courbe par sa tangente à chaque étape. L’inégalité $e_{n+1} \leq \dfrac{e_n^2}{2}$ explique sa rapidité : plus l’erreur est petite, plus elle diminue vite.
---
