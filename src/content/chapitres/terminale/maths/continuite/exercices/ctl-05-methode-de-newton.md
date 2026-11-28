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
  **Partie A.**

  **1.** $f'(x) = 2x$, donc $T_a$ a pour équation $y = 2a(x - a) + a^2 - 2$, soit $y = 2ax - a^2 - 2$.

  **2.** Comme $a > 0$, $2a \neq 0$, et $T_a$ coupe l’axe des abscisses au point où $2ax - a^2 - 2 = 0$, c’est-à-dire :

  $$
  x = \frac{a^2 + 2}{2a} = \frac{1}{2}\left(a + \frac{2}{a}\right) = g(a).
  $$

  **Partie B.**

  **1.** $u_1 = \dfrac{1}{2}\left(2 + \dfrac{2}{2}\right) = \dfrac{3}{2} = 1,5$ et $u_2 = \dfrac{1}{2}\left(\dfrac{3}{2} + \dfrac{4}{3}\right) = \dfrac{1}{2} \times \dfrac{17}{6} = \dfrac{17}{12} \approx 1,4167$.

  **2.** **Initialisation.** $u_0 = 2 > 0$. **Hérédité.** Si $u_n > 0$, alors $\dfrac{2}{u_n} > 0$, donc $u_{n+1} = \dfrac{1}{2}\left(u_n + \dfrac{2}{u_n}\right) > 0$. **Conclusion.** $u_n > 0$ pour tout $n$, donc la suite est bien définie.

  **3.** Pour tout $n$, comme $u_n > 0$ :

  $$
  u_{n+1} - \sqrt{2} = \frac{u_n^2 + 2}{2u_n} - \sqrt{2} = \frac{u_n^2 - 2\sqrt{2}\,u_n + 2}{2u_n} = \frac{\left(u_n - \sqrt{2}\right)^2}{2u_n}.
  $$

  Un carré est positif et $2u_n > 0$, donc $u_{n+1} - \sqrt{2} \geq 0$ pour tout $n$ : $u_n \geq \sqrt{2}$ pour tout $n \geq 1$. Comme de plus $u_0 = 2 \geq \sqrt{2}$, on a $u_n \geq \sqrt{2}$ pour tout $n$.

  **4.** Pour tout $n$ :

  $$
  u_{n+1} - u_n = \frac{u_n^2 + 2}{2u_n} - u_n = \frac{u_n^2 + 2 - 2u_n^2}{2u_n} = \frac{2 - u_n^2}{2u_n}.
  $$

  Comme $u_n \geq \sqrt{2} > 0$, on a $u_n^2 \geq 2$, donc $2 - u_n^2 \leq 0$, et $2u_n > 0$. Ainsi $u_{n+1} - u_n \leq 0$ : la suite $(u_n)$ est décroissante.

  **5.** La suite $(u_n)$ est décroissante et minorée par $\sqrt{2}$ : d’après le théorème de convergence monotone, elle converge vers un réel $\ell \geq \sqrt{2}$, donc $\ell > 0$.

  La fonction $g$ est continue sur $\interoo{0}{+\infty}$ (somme et quotient de fonctions continues), donc en $\ell$. D’après le théorème du point fixe, $g(\ell) = \ell$ :

  $$
  \frac{1}{2}\left(\ell + \frac{2}{\ell}\right) = \ell \iff \ell + \frac{2}{\ell} = 2\ell \iff \frac{2}{\ell} = \ell \iff \ell^2 = 2.
  $$

  Comme $\ell > 0$, $\ell = \sqrt{2}$ : la suite $(u_n)$ converge vers $\sqrt{2}$.

  **Partie C.**

  **1.** D’après la partie B, $e_n \geq 0$ et $e_{n+1} = \dfrac{e_n^2}{2u_n}$. Comme $u_n \geq \sqrt{2} \geq 1$, on a $2u_n \geq 2$, donc $0 \leq e_{n+1} \leq \dfrac{e_n^2}{2}$.

  **2.** On applique quatre fois l’inégalité, en utilisant que la fonction carré est croissante sur $\interfo{0}{+\infty}$ :

  - $e_1 \leq \dfrac{0,6^2}{2} = 0,18$ ;
  - $e_2 \leq \dfrac{0,18^2}{2} = 0,0162$ ;
  - $e_3 \leq \dfrac{0,0162^2}{2} = 0,00013122$ ;
  - $e_4 \leq \dfrac{0,00013122^2}{2} \approx 8,6 \times 10^{-9} < 10^{-8}$.

  Ainsi $\sqrt{2} \leq u_4 \leq \sqrt{2} + 10^{-8}$ : dès la quatrième étape, $u_4$ est une valeur approchée de $\sqrt{2}$ à $10^{-8}$ près. En pratique, $u_3 = \dfrac{577}{408} \approx 1,414\,215\,7$, et l’erreur est à peu près élevée au carré à chaque étape : le nombre de décimales exactes double environ à chaque fois.

  **3.** Avec la dichotomie, l’amplitude après $n$ étapes vaut $\dfrac{1}{2^n}$. Il faut $2^n > 10^8$. Or $2^{26} = 67\,108\,864 < 10^8$ et $2^{27} = 134\,217\,728 > 10^8$ : il faut $27$ étapes.

  La méthode de Newton atteint la même précision en $4$ étapes au lieu de $27$ : elle est beaucoup plus rapide, à condition de connaître la dérivée et de partir assez près de la solution.
---
