---
titre: Convergence d’une suite croissante et majorée
type: application
notion: Convergence monotone
difficulte: Moyen
ordre: 12

enonce: |
  Soit $f$ la fonction définie sur $\interfo{-6}{+\infty}$ par $f(x) = \sqrt{x + 6}$, et $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = f(u_n)$.

  1. Justifier que $f$ est croissante sur $\interfo{-6}{+\infty}$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 3$.
  3. En déduire que la suite $(u_n)$ converge.
  4. On admet que sa limite $\ell$ vérifie $\ell = \sqrt{\ell + 6}$. Déterminer $\ell$.

indices:
  - |
    Pour l’hérédité, applique la fonction croissante $f$ aux trois membres de l’encadrement $0 \leq u_n \leq u_{n+1} \leq 3$. Calcule $f(0)$ et $f(3)$.
  - |
    Pour la question 4, élève au carré : $\ell^2 = \ell + 6$. Parmi les deux solutions, garde celle qui est compatible avec $0 \leq \ell \leq 3$.

correction: |
  **1.** Soit $a$ et $b$ deux réels tels que $-6 \leq a \leq b$. Alors $0 \leq a + 6 \leq b + 6$, et la fonction racine carrée est croissante sur $\interfo{0}{+\infty}$, donc $\sqrt{a + 6} \leq \sqrt{b + 6}$, c’est-à-dire $f(a) \leq f(b)$. La fonction $f$ est croissante sur $\interfo{-6}{+\infty}$.

  **2.** Pour tout $n \in \N$, on note $P(n)$ : $0 \leq u_n \leq u_{n+1} \leq 3$.

  **Initialisation.** $u_0 = 1$ et $u_1 = \sqrt{7} \approx 2,65$. Comme $1 \leq 7 \leq 9$, on a $1 \leq \sqrt{7} \leq 3$, donc $0 \leq u_0 \leq u_1 \leq 3$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq u_{n+1} \leq 3$. Ces réels sont dans $\interfo{-6}{+\infty}$, où $f$ est croissante, donc :

  $$
  f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(3), \qquad \text{c’est-à-dire} \qquad \sqrt{6} \leq u_{n+1} \leq u_{n+2} \leq 3.
  $$

  Comme $\sqrt{6} \geq 0$, on a $0 \leq u_{n+1} \leq u_{n+2} \leq 3$ : $P(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 3$.

  **3.** D’après la question 2, la suite $(u_n)$ est croissante et majorée par $3$. D’après le théorème de convergence monotone, elle converge vers un réel $\ell$. Par passage à la limite dans $0 \leq u_n \leq 3$, on a de plus $0 \leq \ell \leq 3$.

  **4.** Si $\ell = \sqrt{\ell + 6}$, alors en élevant au carré, $\ell^2 = \ell + 6$, soit $\ell^2 - \ell - 6 = 0$. Ce trinôme se factorise : $\ell^2 - \ell - 6 = (\ell - 3)(\ell + 2)$. Donc $\ell = 3$ ou $\ell = -2$.

  Comme $\ell \geq 0$, on obtient $\ell = 3$ : la suite $(u_n)$ converge vers $3$.
---
