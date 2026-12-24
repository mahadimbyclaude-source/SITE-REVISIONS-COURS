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
  > **1. Démarche.** On montre que $f$ conserve l’ordre sur $\interfo{0}{+\infty}$, puis on ramène $f(x) = x$ à une équation du second degré.

  **Étape 1 : variations.** Soit $0 \leq x \leq y$. La fonction carré est croissante sur $\interfo{0}{+\infty}$, donc $x^2 \leq y^2$. On ajoute $4$, puis on divise par $5 > 0$ :

  $$
  \frac{x^2 + 4}{5} \leq \frac{y^2 + 4}{5}, \quad \text{soit} \quad f(x) \leq f(y).
  $$

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  f(x) = x &\iff x^2 + 4 = 5x \\
  &\iff x^2 - 5x + 4 = 0 \\
  &\iff (x - 1)(x - 4) = 0.
  \end{aligned}
  $$

  **Conclusion.** $f$ est croissante sur $\interfo{0}{+\infty}$, et $f(x) = x$ a deux solutions : $1$ et $4$.

  > **2.a. Démarche.** On applique la fonction croissante $f$ à tous les membres, en utilisant $f(1) = 1$.

  **Étape 1 : initialisation.** $u_0 = 2$ et $u_1 = \dfrac{2^2 + 4}{5} = \dfrac{8}{5} = 1{,}6$. On a bien $1 \leq 1{,}6 \leq 2 \leq 2$.

  **Étape 2 : hérédité.** Soit $n \in \N$ tel que $1 \leq u_{n+1} \leq u_n \leq 2$. Ces nombres sont positifs et $f$ est croissante sur $\interfo{0}{+\infty}$ :

  $$
  f(1) \leq f(u_{n+1}) \leq f(u_n) \leq f(2),
  $$

  c’est-à-dire $1 \leq u_{n+2} \leq u_{n+1} \leq 1{,}6$. Comme $1{,}6 \leq 2$, la propriété est vraie au rang $n + 1$.

  **Conclusion.** Pour tout $n \in \N$, $1 \leq u_{n+1} \leq u_n \leq 2$.

  > **2.b. Démarche.** Convergence monotone, puis équation $\ell = f(\ell)$, déjà résolue à la question 1.

  **Étape 1 : convergence.** $(u_n)$ est décroissante et minorée par $1$ : elle converge vers un réel $\ell$. Comme $1 \leq u_n \leq 2$ pour tout $n$, on a $1 \leq \ell \leq 2$.

  **Étape 2 : valeur.** $f$ est continue sur $\R$ (polynôme), donc $f(\ell) = \ell$ : $\ell = 1$ ou $\ell = 4$. Comme $\ell \leq 2$, on garde $1$.

  **Conclusion.** Pour $a = 2$, la suite converge vers $1$.

  > **3. Démarche.** $4$ est solution de $f(x) = x$ : si un terme vaut $4$, le suivant vaut encore $4$.

  $u_0 = 4$. De plus, si $u_n = 4$, alors $u_{n+1} = f(4) = \dfrac{16 + 4}{5} = 4$. Par récurrence, $u_n = 4$ pour tout $n \in \N$.

  **Conclusion.** Pour $a = 4$, la suite est constante, égale à $4$.

  > **4.a. Démarche.** On calcule la différence, puis on factorise le trinôme déjà rencontré à la question 1.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \frac{u_n^2 + 4}{5} - \frac{5u_n}{5} \\
  &= \frac{u_n^2 - 5u_n + 4}{5} \\
  &= \frac{(u_n - 1)(u_n - 4)}{5}.
  \end{aligned}
  $$

  > **4.b. Démarche.** On applique $f$, croissante, à l’inégalité $u_n \geq 5$.

  **Étape 1 : initialisation.** $u_0 = 5 \geq 5$.

  **Étape 2 : hérédité.** Soit $n \in \N$ tel que $u_n \geq 5$. Alors

  $$
  \begin{aligned}
  u_{n+1} &= f(u_n) \geq f(5) \\
  &= \frac{25 + 4}{5} \\
  &= \frac{29}{5} \\
  &= 5{,}8 \geq 5.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq 5$.

  > **4.c. Démarche.** On minore chaque facteur de la question 4.a, puis on montre par récurrence que la suite augmente au moins aussi vite qu’une suite arithmétique.

  **Étape 1 : minoration de la différence.** Pour tout $n$, $u_n \geq 5$, donc $u_n - 1 \geq 4$ et $u_n - 4 \geq 1$. Ces nombres sont positifs, donc on peut multiplier les inégalités :

  $$
  (u_n - 1)(u_n - 4) \geq 4 \times 1 = 4,
  $$

  d’où

  $$
  u_{n+1} - u_n \geq \frac{4}{5}.
  $$

  **Étape 2 : récurrence.** Au rang $0$ : $u_0 = 5 \geq 5 + 0$. Si $u_n \geq 5 + \dfrac{4}{5}n$, alors

  $$
  \begin{aligned}
  u_{n+1} &\geq u_n + \frac{4}{5} \\
  &\geq 5 + \frac{4}{5}n + \frac{4}{5} \\
  &= 5 + \frac{4}{5}(n + 1).
  \end{aligned}
  $$

  La propriété est donc vraie pour tout $n \in \N$.

  **Étape 3 : limite.** $\lim\limits_{n \to +\infty} \left(5 + \dfrac{4}{5}n\right) = +\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{n \to +\infty} u_n = +\infty$.

  > **4.d. Démarche.** On raisonne par l’absurde : on suppose que la suite converge et on cherche une contradiction.

  **Étape 1 : hypothèse.** Supposons que $(u_n)$ converge vers un réel $\ell$. Comme $u_n \geq 5$ pour tout $n$, on a $\ell \geq 5$.

  **Étape 2 : contradiction.** $f$ est continue, donc $f(\ell) = \ell$, ce qui donne $\ell = 1$ ou $\ell = 4$. Aucune de ces valeurs n’est supérieure ou égale à $5$.

  **Conclusion.** L’hypothèse est fausse : $(u_n)$ ne converge pas.

  *Bilan :* selon la valeur de départ, la suite converge vers $1$, reste égale à $4$ ou tend vers $+\infty$. Le point fixe $1$ « attire » les termes, alors que $4$ les « repousse ».

  **À retenir.** Avec la même fonction $f$, tout change selon $u_0$. L’équation $f(\ell) = \ell$ donne les limites possibles, et l’encadrement de la suite permet de choisir (ou de montrer qu’il n’y en a aucune).
---
