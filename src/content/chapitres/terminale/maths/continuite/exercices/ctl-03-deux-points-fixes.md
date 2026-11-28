---
titre: Une suite récurrente avec deux points fixes
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - continuite
  - suites
ordre: 3

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \dfrac{x^2 + 4}{5}$. Pour un réel $a$ donné, on considère la suite $(u_n)$ définie par $u_0 = a$ et, pour tout entier naturel $n$, $u_{n+1} = f(u_n)$.

  1. Montrer que $f$ est croissante sur $\interfo{0}{+\infty}$, puis résoudre l’équation $f(x) = x$.
  2. **Cas $a = 2$.**
     1. Montrer par récurrence que, pour tout entier naturel $n$, $1 \leq u_{n+1} \leq u_n \leq 2$.
     2. En déduire que $(u_n)$ converge, et déterminer sa limite.
  3. **Cas $a = 4$.** Que peut-on dire de la suite $(u_n)$ ?
  4. **Cas $a = 5$.**
     1. Montrer que, pour tout entier naturel $n$, $u_{n+1} - u_n = \dfrac{(u_n - 1)(u_n - 4)}{5}$.
     2. Montrer par récurrence que $u_n \geq 5$ pour tout entier naturel $n$.
     3. En déduire que $u_{n+1} - u_n \geq \dfrac{4}{5}$ pour tout $n$, puis que $u_n \geq 5 + \dfrac{4}{5}n$. Conclure sur la limite de $(u_n)$.
     4. Retrouver, sans la question 4.c, que $(u_n)$ ne peut pas converger.

indices:
  - |
    Question 1 : $f(x) = x$ se ramène à $x^2 - 5x + 4 = 0$. Question 2.a : calcule $u_1$ pour l’initialisation, puis utilise la croissance de $f$ sur $\interff{1}{2}$.
  - |
    Question 2.b : théorème de convergence monotone, puis théorème du point fixe ; une seule des deux solutions de la question 1 est compatible avec l’encadrement.
  - |
    Question 4.c : si $u_n \geq 5$, alors $u_n - 1 \geq 4$ et $u_n - 4 \geq 1$. Question 4.d : raisonne par l’absurde, avec la limite $\ell$ et l’inégalité $u_n \geq 5$.

correction: |
  **1.** Soit $0 \leq x \leq y$. Alors $x^2 \leq y^2$, car la fonction carré est croissante sur $\interfo{0}{+\infty}$, donc $\dfrac{x^2 + 4}{5} \leq \dfrac{y^2 + 4}{5}$ : $f$ est croissante sur $\interfo{0}{+\infty}$.

  $f(x) = x \iff x^2 + 4 = 5x \iff x^2 - 5x + 4 = 0 \iff (x - 1)(x - 4) = 0$. Les solutions sont $1$ et $4$.

  **2.a.** **Initialisation.** $u_0 = 2$ et $u_1 = \dfrac{4 + 4}{5} = 1,6$, donc $1 \leq u_1 \leq u_0 \leq 2$.

  **Hérédité.** Soit $n \in \N$ tel que $1 \leq u_{n+1} \leq u_n \leq 2$. Comme $f$ est croissante sur $\interfo{0}{+\infty}$, $f(1) \leq f(u_{n+1}) \leq f(u_n) \leq f(2)$, c’est-à-dire $1 \leq u_{n+2} \leq u_{n+1} \leq 1,6 \leq 2$.

  **Conclusion.** Pour tout $n \in \N$, $1 \leq u_{n+1} \leq u_n \leq 2$.

  **2.b.** La suite $(u_n)$ est décroissante et minorée par $1$ : d’après le théorème de convergence monotone, elle converge vers un réel $\ell$, avec $1 \leq \ell \leq 2$ (on passe à la limite dans $1 \leq u_n \leq 2$).

  La fonction $f$ est continue sur $\R$ (polynôme), donc en $\ell$. D’après le théorème du point fixe, $f(\ell) = \ell$, donc $\ell = 1$ ou $\ell = 4$. Comme $\ell \leq 2$, la suite converge vers $1$.

  **3.** Si $u_0 = 4$, alors $u_1 = f(4) = 4$, et par une récurrence immédiate $u_n = 4$ pour tout $n$ : la suite est constante, égale à $4$.

  **4.a.** Pour tout $n$ :

  $$
  u_{n+1} - u_n = \frac{u_n^2 + 4}{5} - u_n = \frac{u_n^2 - 5u_n + 4}{5} = \frac{(u_n - 1)(u_n - 4)}{5}.
  $$

  **4.b.** **Initialisation.** $u_0 = 5 \geq 5$.

  **Hérédité.** Soit $n \in \N$ tel que $u_n \geq 5$. Comme $f$ est croissante sur $\interfo{0}{+\infty}$, $u_{n+1} = f(u_n) \geq f(5) = \dfrac{29}{5} = 5,8 \geq 5$.

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq 5$.

  **4.c.** Pour tout $n$, $u_n \geq 5$, donc $u_n - 1 \geq 4 > 0$ et $u_n - 4 \geq 1 > 0$. Par produit d’inégalités entre nombres positifs, $(u_n - 1)(u_n - 4) \geq 4$, donc $u_{n+1} - u_n \geq \dfrac{4}{5}$.

  On montre alors $u_n \geq 5 + \dfrac{4}{5}n$ par récurrence : c’est vrai pour $n = 0$, et si $u_n \geq 5 + \dfrac{4}{5}n$, alors $u_{n+1} \geq u_n + \dfrac{4}{5} \geq 5 + \dfrac{4}{5}(n + 1)$.

  Comme $\lim\limits_{n \to +\infty} \left(5 + \dfrac{4}{5}n\right) = +\infty$, par comparaison $\lim\limits_{n \to +\infty} u_n = +\infty$.

  **4.d.** Supposons que $(u_n)$ converge vers un réel $\ell$. Comme $u_n \geq 5$ pour tout $n$, on a $\ell \geq 5$. Comme $f$ est continue en $\ell$, le théorème du point fixe donne $f(\ell) = \ell$, donc $\ell = 1$ ou $\ell = 4$, ce qui contredit $\ell \geq 5$. La suite ne converge donc pas.

  **Bilan.** Selon la valeur de départ, la suite peut converger vers le point fixe $1$, rester sur le point fixe $4$, ou tendre vers $+\infty$ : le point fixe $4$ « repousse » les termes, alors que $1$ les « attire ».
---
