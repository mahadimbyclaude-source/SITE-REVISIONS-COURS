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
  > **1. Démarche.** $f$ est un quotient $\dfrac{u}{v}$ avec $u(x) = 3x + 2$ et $v(x) = x + 2$. On dérive avec $\dfrac{u'v - uv'}{v^2}$, puis on étudie le signe.

  **Étape 1 : dérivée.** Sur $\interfo{0}{+\infty}$, $x + 2 > 0$, donc $f$ est dérivable. On a $u'(x) = 3$ et $v'(x) = 1$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{3(x + 2) - (3x + 2) \times 1}{(x + 2)^2} \\
  &= \frac{3x + 6 - 3x - 2}{(x + 2)^2} \\
  &= \frac{4}{(x + 2)^2}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $4 > 0$ et $(x + 2)^2 > 0$, donc $f'(x) > 0$.

  **Conclusion.** $f$ est strictement croissante sur $\interfo{0}{+\infty}$.

  > **2. Démarche.** $f$ est croissante : dans l’hérédité, on applique $f$ à chaque membre de l’inégalité.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $0 \leq u_n \leq u_{n+1} \leq 2$ ».

  **Étape 2 : initialisation.** $u_0 = 0$ et $u_1 = f(0) = \dfrac{2}{2} = 1$. On a $0 \leq 0 \leq 1 \leq 2$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq u_{n+1} \leq 2$. Ces nombres sont dans $\interfo{0}{+\infty}$, où $f$ est croissante :

  $$
  f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(2).
  $$

  Or $f(0) = 1$ et $f(2) = \dfrac{3 \times 2 + 2}{2 + 2} = \dfrac{8}{4} = 2$. Donc

  $$
  0 \leq 1 \leq u_{n+1} \leq u_{n+2} \leq 2.
  $$

  Ainsi $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 2$.

  > **3. Démarche.** On justifie la convergence avec le théorème de convergence monotone, puis on résout $f(\ell) = \ell$ en gardant la solution compatible avec l’encadrement.

  **Étape 1 : convergence.** $(u_n)$ est croissante et majorée par $2$ : elle converge vers un réel $\ell$. Comme $0 \leq u_n \leq 2$ pour tout $n$, on a $0 \leq \ell \leq 2$.

  **Étape 2 : équation.** $\ell + 2 > 0$, donc on peut multiplier par $\ell + 2$ :

  $$
  \begin{aligned}
  \frac{3\ell + 2}{\ell + 2} = \ell &\iff 3\ell + 2 = \ell(\ell + 2) \\
  &\iff 3\ell + 2 = \ell^2 + 2\ell \\
  &\iff \ell^2 - \ell - 2 = 0.
  \end{aligned}
  $$

  $\Delta = (-1)^2 - 4 \times 1 \times (-2) = 9$, donc les solutions sont $\dfrac{1 - 3}{2} = -1$ et $\dfrac{1 + 3}{2} = 2$.

  **Étape 3 : choix.** $\ell \geq 0$ exclut $-1$.

  **Conclusion.** $\ell = 2$.

  > **4.a. Démarche.** On calcule séparément $u_{n+1} - 2$ et $u_{n+1} + 1$, puis on fait leur quotient : le dénominateur commun se simplifie.

  **Étape 1 : $v_n$ est bien défini.** D’après la question 2, $u_n \geq 0$, donc $u_n + 1 > 0$.

  **Étape 2 : numérateur et dénominateur de $v_{n+1}$.**

  $$
  \begin{aligned}
  u_{n+1} - 2 &= \frac{3u_n + 2 - 2(u_n + 2)}{u_n + 2} \\
  &= \frac{u_n - 2}{u_n + 2}
  \end{aligned}
  $$

  $$
  \begin{aligned}
  u_{n+1} + 1 &= \frac{3u_n + 2 + (u_n + 2)}{u_n + 2} \\
  &= \frac{4u_n + 4}{u_n + 2} \\
  &= \frac{4(u_n + 1)}{u_n + 2}
  \end{aligned}
  $$

  **Étape 3 : quotient.** Les facteurs $u_n + 2$ se simplifient :

  $$
  \begin{aligned}
  v_{n+1} &= \frac{u_{n+1} - 2}{u_{n+1} + 1} \\
  &= \frac{u_n - 2}{4(u_n + 1)} \\
  &= \frac{1}{4} \times \frac{u_n - 2}{u_n + 1} \\
  &= \frac{1}{4}v_n.
  \end{aligned}
  $$

  **Étape 4 : premier terme.** $v_0 = \dfrac{u_0 - 2}{u_0 + 1} = \dfrac{-2}{1} = -2$.

  **Conclusion.** $(v_n)$ est géométrique de raison $\dfrac{1}{4}$ et de premier terme $v_0 = -2$.

  > **4.b. Démarche.** On part de la définition de $v_n$ et on isole $u_n$ : on multiplie par le dénominateur, puis on regroupe les termes en $u_n$.

  **Étape 1 : on isole $u_n$.**

  $$
  \begin{aligned}
  & v_n = \frac{u_n - 2}{u_n + 1} \\
  \iff\ & v_n(u_n + 1) = u_n - 2 \\
  \iff\ & v_n u_n + v_n = u_n - 2 \\
  \iff\ & 2 + v_n = u_n - v_n u_n \\
  \iff\ & 2 + v_n = u_n(1 - v_n).
  \end{aligned}
  $$

  **Étape 2 : on divise par $1 - v_n$.** $v_n = -2 \times \left(\dfrac{1}{4}\right)^n < 0$, donc $1 - v_n > 0$ et on peut diviser :

  $$
  u_n = \frac{2 + v_n}{1 - v_n}.
  $$

  **Étape 3 : limite.** $-1 < \dfrac{1}{4} < 1$, donc $v_n$ tend vers $0$. Par quotient :

  $$
  \lim_{n \to +\infty} u_n = \frac{2 + 0}{1 - 0} = 2.
  $$

  **Conclusion.** On retrouve la limite de la question 3 : $(u_n)$ converge vers $2$.

  **À retenir.** Pour une fonction homographique, les deux nombres qui apparaissent dans $v_n$ ($2$ et $-1$) sont les solutions de $f(x) = x$. Ce n’est pas un hasard : c’est ce qui rend $(v_n)$ géométrique.
---
