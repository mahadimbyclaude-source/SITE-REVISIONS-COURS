---
titre: Étude complète d’une suite récurrente
type: application
notion: Continuité et suites
difficulte: Moyen
ordre: 12

enonce: |
  Soit $f$ la fonction définie sur $\interfo{0}{+\infty}$ par $f(x) = \sqrt{3x + 4}$, et $(u_n)$ la suite définie par $u_0 = 0$ et $u_{n+1} = f(u_n)$.

  1. Montrer que $f$ est croissante sur $\interfo{0}{+\infty}$. Calculer $f(0)$ et $f(4)$.
  2. Montrer par récurrence que, pour tout entier naturel $n$, $0 \leq u_n \leq u_{n+1} \leq 4$.
  3. En déduire que la suite $(u_n)$ converge, puis déterminer sa limite.

indices:
  - |
    Question 1 : si $0 \leq a \leq b$, compare $3a + 4$ et $3b + 4$, puis utilise la croissance de la racine carrée. Question 2 : une fonction croissante conserve l’ordre.
  - |
    Question 3 : théorème de convergence monotone, puis $f(\ell) = \ell$ avec $f$ continue. Tu dois obtenir $\ell^2 - 3\ell - 4 = 0$.

correction: |
  > **1. Démarche.** On prend deux réels rangés dans l’ordre et on applique les opérations de $f$ : multiplier par $3$, ajouter $4$, prendre la racine carrée.

  **Étape 1 : variations.** Soit $a$ et $b$ tels que $0 \leq a \leq b$. Alors

  $$
  4 \leq 3a + 4 \leq 3b + 4.
  $$

  La fonction racine carrée est croissante sur $\interfo{0}{+\infty}$, donc $\sqrt{3a + 4} \leq \sqrt{3b + 4}$, c’est-à-dire $f(a) \leq f(b)$.

  **Étape 2 : images.**

  $$
  \begin{aligned}
  f(0) &= \sqrt{0 + 4} = 2 \\
  f(4) &= \sqrt{12 + 4} = \sqrt{16} = 4
  \end{aligned}
  $$

  **Conclusion.** $f$ est croissante sur $\interfo{0}{+\infty}$, $f(0) = 2$ et $f(4) = 4$.

  > **2. Démarche.** On applique la fonction croissante $f$ à l’encadrement du rang $n$ pour obtenir celui du rang $n + 1$.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $0 \leq u_n \leq u_{n+1} \leq 4$ ».

  **Étape 2 : initialisation.** $u_0 = 0$ et $u_1 = f(0) = 2$. On a $0 \leq 0 \leq 2 \leq 4$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq u_{n+1} \leq 4$. Comme $f$ est croissante sur $\interfo{0}{+\infty}$ :

  $$
  f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(4),
  $$

  c’est-à-dire $2 \leq u_{n+1} \leq u_{n+2} \leq 4$. Comme $0 \leq 2$, on obtient $0 \leq u_{n+1} \leq u_{n+2} \leq 4$ : $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 4$.

  > **3. Démarche.** Deux temps : la convergence avec le théorème de convergence monotone, puis la valeur de la limite avec l’équation $\ell = f(\ell)$.

  **Étape 1 : convergence.** La suite est croissante ($u_n \leq u_{n+1}$) et majorée par $4$. Elle converge donc vers un réel $\ell$, et $0 \leq \ell \leq 4$.

  **Étape 2 : équation.** $f$ est continue sur $\interfo{0}{+\infty}$, donc en $\ell$, et $\ell = f(\ell) = \sqrt{3\ell + 4}$. En élevant au carré :

  $$
  \ell^2 = 3\ell + 4 \iff \ell^2 - 3\ell - 4 = 0.
  $$

  $\Delta = (-3)^2 - 4 \times 1 \times (-4) = 25$, donc $\ell = \dfrac{3 - 5}{2} = -1$ ou $\ell = \dfrac{3 + 5}{2} = 4$.

  **Étape 3 : choix.** $\ell \geq 0$ exclut $-1$.

  **Conclusion.** La suite $(u_n)$ converge vers $4$.

  **À retenir.** Plan type au baccalauréat : variations de $f$, récurrence, convergence monotone, puis $\ell = f(\ell)$ en citant la **continuité** de $f$.
---
