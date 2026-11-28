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
  **1.** Pour tout $n \in \N$, on note $P(n)$ : $u_n > 0$.

  **Initialisation.** $u_0 = 1 > 0$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $u_n > 0$. Alors $1 + u_n > 0$, donc $u_{n+1} = \dfrac{u_n}{1 + u_n}$ est bien défini, et c’est le quotient de deux nombres strictement positifs : $u_{n+1} > 0$. Donc $P(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $u_n > 0$.

  **2.** Pour tout $n \in \N$, on réduit au même dénominateur :

  $$
  u_{n+1} - u_n = \frac{u_n}{1 + u_n} - u_n = \frac{u_n - u_n(1 + u_n)}{1 + u_n} = -\frac{u_n^2}{1 + u_n}.
  $$

  D’après la question 1, $u_n^2 > 0$ et $1 + u_n > 0$, donc $u_{n+1} - u_n < 0$. La suite $(u_n)$ est **strictement décroissante**.

  **3.** La suite $(u_n)$ est décroissante et minorée par $0$. D’après le théorème de convergence monotone, elle converge vers un réel $\ell$, et par passage à la limite dans $u_n > 0$, on a $\ell \geq 0$.

  Comme $1 + \ell \geq 1 > 0$, l’égalité $\ell = \dfrac{\ell}{1 + \ell}$ équivaut à $\ell(1 + \ell) = \ell$, soit $\ell^2 = 0$. Donc $\ell = 0$ : la suite $(u_n)$ converge vers $0$.

  Remarque : on calcule $u_1 = \dfrac{1}{2}$, $u_2 = \dfrac{1}{3}$, $u_3 = \dfrac{1}{4}$, et on peut démontrer par récurrence que $u_n = \dfrac{1}{n + 1}$ pour tout $n \in \N$.
---
