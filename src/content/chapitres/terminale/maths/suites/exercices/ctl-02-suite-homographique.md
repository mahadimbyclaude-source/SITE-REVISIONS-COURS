---
titre: Une suite définie par une fonction homographique
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - suites
  - Dérivation (Première)
ordre: 2

enonce: |
  Soit $f$ la fonction définie sur $\interfo{0}{+\infty}$ par $f(x) = \dfrac{3x + 2}{x + 2}$, et $(u_n)$ la suite définie par $u_0 = 0$ et, pour tout $n \in \N$, $u_{n+1} = f(u_n)$.

  1. Calculer $f'(x)$ et en déduire le sens de variation de $f$ sur $\interfo{0}{+\infty}$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 2$.
  3. En déduire que $(u_n)$ converge vers un réel $\ell$. On admet que $f(\ell) = \ell$ : déterminer $\ell$.
  4. Pour tout $n \in \N$, on pose $v_n = \dfrac{u_n - 2}{u_n + 1}$.
     1. Montrer que la suite $(v_n)$ est géométrique de raison $\dfrac{1}{4}$, et préciser $v_0$.
     2. Montrer que, pour tout $n \in \N$, $u_n = \dfrac{2 + v_n}{1 - v_n}$, puis retrouver la limite de $(u_n)$.

indices:
  - |
    Question 1 : $f$ est un quotient, utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$. Question 2 : une fonction croissante conserve l’ordre ; calcule $f(0)$ et $f(2)$.
  - |
    Question 3 : l’équation $f(\ell) = \ell$ donne $\ell^2 - \ell - 2 = 0$. Garde la racine compatible avec $0 \leq \ell \leq 2$.
  - |
    Question 4.a : calcule séparément $u_{n+1} - 2 = \dfrac{u_n - 2}{u_n + 2}$ et $u_{n+1} + 1 = \dfrac{4(u_n + 1)}{u_n + 2}$, puis fais le quotient. Question 4.b : pars de $v_n(u_n + 1) = u_n - 2$ et isole $u_n$.

correction: |
  **1.** La fonction $f$ est dérivable sur $\interfo{0}{+\infty}$ comme quotient de fonctions dérivables, le dénominateur ne s’annulant pas. Pour tout $x \geq 0$ :

  $$
  f'(x) = \frac{3(x + 2) - (3x + 2) \times 1}{(x + 2)^2} = \frac{4}{(x + 2)^2}.
  $$

  On a $f'(x) > 0$, donc $f$ est strictement croissante sur $\interfo{0}{+\infty}$.

  **2.** Pour tout $n \in \N$, on note $P(n)$ : $0 \leq u_n \leq u_{n+1} \leq 2$.

  **Initialisation.** $u_0 = 0$ et $u_1 = f(0) = \dfrac{2}{2} = 1$, donc $0 \leq u_0 \leq u_1 \leq 2$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq u_{n+1} \leq 2$. Ces réels sont dans $\interfo{0}{+\infty}$, où $f$ est croissante, donc :

  $$
  f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(2).
  $$

  Or $f(0) = 1$ et $f(2) = \dfrac{8}{4} = 2$. Donc $1 \leq u_{n+1} \leq u_{n+2} \leq 2$, et a fortiori $0 \leq u_{n+1} \leq u_{n+2} \leq 2$ : $P(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 2$.

  **3.** La suite $(u_n)$ est croissante et majorée par $2$ : d’après le théorème de convergence monotone, elle converge vers un réel $\ell$, et par passage à la limite, $0 \leq \ell \leq 2$.

  Comme $\ell + 2 > 0$, l’égalité $f(\ell) = \ell$ équivaut à $3\ell + 2 = \ell(\ell + 2)$, soit $\ell^2 - \ell - 2 = 0$. Ce trinôme a pour racines $-1$ et $2$, car $\ell^2 - \ell - 2 = (\ell + 1)(\ell - 2)$. Comme $\ell \geq 0$, on obtient $\ell = 2$.

  **4.a.** Pour tout $n \in \N$, $u_n \geq 0$, donc $u_n + 1 > 0$ et $v_n$ est bien défini. On calcule :

  $$
  u_{n+1} - 2 = \frac{3u_n + 2 - 2(u_n + 2)}{u_n + 2} = \frac{u_n - 2}{u_n + 2},
  $$

  $$
  u_{n+1} + 1 = \frac{3u_n + 2 + u_n + 2}{u_n + 2} = \frac{4(u_n + 1)}{u_n + 2}.
  $$

  En faisant le quotient, les facteurs $u_n + 2$ se simplifient :

  $$
  v_{n+1} = \frac{u_{n+1} - 2}{u_{n+1} + 1} = \frac{u_n - 2}{4(u_n + 1)} = \frac{1}{4}v_n.
  $$

  La suite $(v_n)$ est géométrique de raison $\dfrac{1}{4}$ et de premier terme $v_0 = \dfrac{0 - 2}{0 + 1} = -2$.

  **4.b.** Pour tout $n \in \N$, $v_n(u_n + 1) = u_n - 2$, donc $v_n u_n + v_n = u_n - 2$, soit $u_n(1 - v_n) = 2 + v_n$. Comme $v_n = -2 \times \left(\dfrac{1}{4}\right)^n < 0$, on a $1 - v_n > 0$, et on peut diviser :

  $$
  u_n = \frac{2 + v_n}{1 - v_n}.
  $$

  Comme $-1 < \dfrac{1}{4} < 1$, $\lim\limits_{n \to +\infty} v_n = 0$. Par quotient, $\lim\limits_{n \to +\infty} u_n = \dfrac{2 + 0}{1 - 0} = 2$ : on retrouve la limite de la question 3.
---
