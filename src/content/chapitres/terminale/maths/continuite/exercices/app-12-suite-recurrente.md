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
  **1.** Soit $0 \leq a \leq b$. Alors $3a + 4 \leq 3b + 4$, et comme la racine carrée est croissante sur $\interfo{0}{+\infty}$, $\sqrt{3a + 4} \leq \sqrt{3b + 4}$, c’est-à-dire $f(a) \leq f(b)$ : $f$ est croissante sur $\interfo{0}{+\infty}$.

  $f(0) = \sqrt{4} = 2$ et $f(4) = \sqrt{16} = 4$.

  **2.** **Initialisation.** $u_0 = 0$ et $u_1 = f(0) = 2$, donc $0 \leq u_0 \leq u_1 \leq 4$.

  **Hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq u_{n+1} \leq 4$. Comme $f$ est croissante sur $\interfo{0}{+\infty}$, $f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(4)$, c’est-à-dire $2 \leq u_{n+1} \leq u_{n+2} \leq 4$. A fortiori, $0 \leq u_{n+1} \leq u_{n+2} \leq 4$.

  **Conclusion.** Pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 4$.

  **3.** La suite $(u_n)$ est croissante et majorée par $4$ : d’après le théorème de convergence monotone, elle converge vers un réel $\ell$, avec $0 \leq \ell \leq 4$.

  La fonction $f$ est continue sur $\interfo{0}{+\infty}$ (composée de fonctions continues), donc en $\ell$. D’après le théorème du point fixe, $f(\ell) = \ell$ :

  $$
  \sqrt{3\ell + 4} = \ell \implies 3\ell + 4 = \ell^2 \iff \ell^2 - 3\ell - 4 = 0 \iff (\ell - 4)(\ell + 1) = 0.
  $$

  Donc $\ell = 4$ ou $\ell = -1$. Comme $\ell \geq 0$, la suite $(u_n)$ converge vers $4$.
---
