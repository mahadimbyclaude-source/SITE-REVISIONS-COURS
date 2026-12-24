---
titre: Convergence d’une suite décroissante et minorée
type: application
notion: Convergence monotone
difficulte: Moyen
ordre: 13

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = \dfrac{u_n}{1 + u_n}$.

  1. Montrer par récurrence que, pour tout $n \in \N$, $u_n > 0$.
  2. Montrer que, pour tout $n \in \N$, $u_{n+1} - u_n = -\dfrac{u_n^2}{1 + u_n}$. En déduire le sens de variation de $(u_n)$.
  3. En déduire que $(u_n)$ converge, puis déterminer sa limite $\ell$, sachant qu’elle vérifie $\ell = \dfrac{\ell}{1 + \ell}$.

indices:
  - |
    Pour la question 1 : si $u_n > 0$, le numérateur et le dénominateur de $\dfrac{u_n}{1 + u_n}$ sont strictement positifs. Pour la question 2, réduis au même dénominateur $1 + u_n$.
  - |
    Pour la question 3 : la suite est décroissante et minorée par $0$. L’équation $\ell = \dfrac{\ell}{1 + \ell}$ équivaut à $\ell(1 + \ell) = \ell$, soit $\ell^2 = 0$.

correction: |
  > **1. Démarche.** On démontre par récurrence que tous les termes sont strictement positifs. Cela garantit aussi que le dénominateur $1 + u_n$ ne s’annule jamais.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $u_n > 0$ ».

  **Étape 2 : initialisation.** $u_0 = 1 > 0$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $u_n > 0$. Alors $1 + u_n > 1 > 0$. Le nombre $u_{n+1} = \dfrac{u_n}{1 + u_n}$ est donc bien défini, et c’est le quotient de deux nombres strictement positifs : $u_{n+1} > 0$. Ainsi $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $u_n > 0$.

  > **2. Démarche.** On calcule la différence en réduisant au même dénominateur, puis on étudie son signe grâce à la question 1.

  **Étape 1 : différence.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \frac{u_n}{1 + u_n} - u_n \\
  &= \frac{u_n - u_n(1 + u_n)}{1 + u_n} \\
  &= \frac{u_n - u_n - u_n^2}{1 + u_n} \\
  &= -\frac{u_n^2}{1 + u_n}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $u_n > 0$, donc $u_n^2 > 0$ et $1 + u_n > 0$. La fraction est positive, et le signe « $-$ » rend la différence strictement négative.

  **Conclusion.** La suite $(u_n)$ est strictement décroissante.

  > **3. Démarche.** Décroissante et minorée : on applique le théorème de convergence monotone, puis on résout l’équation donnée.

  **Étape 1 : convergence.** $(u_n)$ est décroissante (question 2) et minorée par $0$ (question 1). Elle converge donc vers un réel $\ell$, et $\ell \geq 0$.

  **Étape 2 : équation.** Comme $\ell \geq 0$, $1 + \ell \neq 0$ et on peut multiplier par $1 + \ell$ :

  $$
  \begin{aligned}
  \ell = \frac{\ell}{1 + \ell} &\iff \ell(1 + \ell) = \ell \\
  &\iff \ell + \ell^2 = \ell \\
  &\iff \ell^2 = 0 \\
  &\iff \ell = 0.
  \end{aligned}
  $$

  **Conclusion.** La suite $(u_n)$ converge vers $0$.

  *Remarque :* $u_1 = \dfrac{1}{2}$, $u_2 = \dfrac{1}{3}$, $u_3 = \dfrac{1}{4}$. On peut démontrer par récurrence que $u_n = \dfrac{1}{n + 1}$, ce qui confirme la limite.

  **À retenir.** Des termes **strictement** positifs peuvent avoir une limite nulle : par passage à la limite, $u_n > 0$ donne seulement $\ell \geq 0$.
---
