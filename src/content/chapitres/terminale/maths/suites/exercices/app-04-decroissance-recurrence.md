---
titre: Montrer par récurrence qu’une suite est décroissante
type: application
notion: Raisonnement par récurrence
difficulte: Moyen
ordre: 4

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \dfrac{1}{2}x + 1$, et $(u_n)$ la suite définie par $u_0 = 5$ et, pour tout $n \in \N$, $u_{n+1} = f(u_n)$.

  1. Justifier que $f$ est croissante sur $\R$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $2 \leq u_{n+1} \leq u_n$.
  3. Que peut-on en déduire pour la suite $(u_n)$ ?

indices:
  - |
    Une fonction croissante conserve l’ordre : applique $f$ aux trois membres de l’encadrement $2 \leq u_{n+1} \leq u_n$.
  - |
    Calcule $f(2)$ : tu dois trouver $2$. Pour la question 3, pense au théorème de convergence monotone.

correction: |
  **1.** $f$ est une fonction affine de coefficient directeur $\dfrac{1}{2} > 0$ : elle est croissante sur $\R$.

  **2.** Pour tout $n \in \N$, on note $P(n)$ : $2 \leq u_{n+1} \leq u_n$.

  **Initialisation.** $u_0 = 5$ et $u_1 = \dfrac{1}{2} \times 5 + 1 = 3,5$. On a bien $2 \leq 3,5 \leq 5$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $2 \leq u_{n+1} \leq u_n$. Comme $f$ est croissante sur $\R$, elle conserve l’ordre :

  $$
  f(2) \leq f(u_{n+1}) \leq f(u_n).
  $$

  Or $f(2) = 1 + 1 = 2$, $f(u_{n+1}) = u_{n+2}$ et $f(u_n) = u_{n+1}$. Donc $2 \leq u_{n+2} \leq u_{n+1}$ : $P(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $2 \leq u_{n+1} \leq u_n$.

  **3.** D’après la question 2, la suite $(u_n)$ est **décroissante** et **minorée par $2$**. D’après le théorème de convergence monotone, elle converge vers un réel $\ell$.

  La fonction $f$ est continue, donc $\ell = f(\ell)$, soit $\ell = \dfrac{1}{2}\ell + 1$. On obtient $\dfrac{1}{2}\ell = 1$, donc $\ell = 2$.
---
