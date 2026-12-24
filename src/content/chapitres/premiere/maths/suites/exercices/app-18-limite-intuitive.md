---
titre: Conjecturer le comportement d’une suite
type: application
notion: Limite d’une suite (approche intuitive)
difficulte: Facile
ordre: 18

enonce: |
  On considère les suites définies pour tout $n \in \N$ par :

  - $u_n = 3 - \dfrac{2}{n + 1}$ ;
  - $v_n = 5 \times 0,5^n$ ;
  - $w_n = n^2 - 10n$ ;
  - $t_n = (-1)^n$.

  1. À la calculatrice, calculer chacune de ces suites pour $n = 10$, $n = 100$ et $n = 1000$ (valeurs arrondies à $10^{-3}$).
  2. Pour chaque suite, conjecturer ce que deviennent les termes quand $n$ devient très grand : se rapprochent-ils d’un nombre (lequel ?), deviennent-ils aussi grands que l’on veut, ou rien de tout cela ?
  3. Calculer $t_{11}$, $t_{101}$ et $t_{1001}$. Que penser de la conjecture faite pour $(t_n)$ à la question 2 ?
  4. Déterminer à partir de quel rang $u_n$ est à moins de $0,01$ de $3$, c’est-à-dire $3 - u_n < 0,01$.
  5. Déterminer à partir de quel rang $v_n < 0,001$.

indices:
  - |
    Une conjecture se fait en observant des valeurs pour des $n$ de plus en plus grands. Pour $(t_n)$, regarde aussi ce qui se passe pour des $n$ impairs.
  - |
    Question 4 : $3 - u_n = \dfrac{2}{n + 1}$. Question 5 : $0,5^n = \dfrac{1}{2^n}$, donc $v_n < 0,001$ revient à $2^n > 5000$.

correction: |
  > **1. Démarche.** On remplace $n$ par chaque valeur dans la formule explicite. Il n’y a pas de récurrence : on calcule directement le terme voulu.

  Par exemple, pour $n = 10$ :

  - $u_{10} = 3 - \dfrac{2}{11} \approx 2{,}818$ ;
  - $v_{10} = 5 \times 0{,}5^{10} \approx 0{,}005$ ;
  - $w_{10} = 10^2 - 10 \times 10 = 0$ ;
  - $t_{10} = (-1)^{10} = 1$.

  On fait de même pour les autres rangs :

  | $n$ | $10$ | $100$ | $1\,000$ |
  | --- | --- | --- | --- |
  | $u_n$ | $2{,}818$ | $2{,}980$ | $2{,}998$ |
  | $v_n$ | $0{,}005$ | $0{,}000$ | $0{,}000$ |
  | $w_n$ | $0$ | $9\,000$ | $990\,000$ |
  | $t_n$ | $1$ | $1$ | $1$ |

  *Remarque :* $v_{100}$ et $v_{1000}$ ne sont pas nuls, mais ils sont si petits que leur arrondi à $10^{-3}$ vaut $0$ : par exemple $v_{100} \approx 4 \times 10^{-30}$.

  > **2. Démarche.** On regarde la tendance quand $n$ augmente, et on cherche une explication simple dans la formule. Ce n’est pas une démonstration : en Première, on se contente d’une approche intuitive.

  - **Suite $(u_n)$.** La fraction $\dfrac{2}{n + 1}$ devient de plus en plus petite, donc $u_n$ se rapproche de $3$, en restant en dessous. On conjecture que la suite **tend vers $3$** : $\lim\limits_{n \to +\infty} u_n = 3$.
  - **Suite $(v_n)$.** À chaque rang, le terme est divisé par $2$, donc il se rapproche de $0$. On conjecture que la suite **tend vers $0$** : $\lim\limits_{n \to +\infty} v_n = 0$.
  - **Suite $(w_n)$.** On peut écrire $w_n = n(n - 10)$ : pour $n$ grand, c’est un produit de deux très grands nombres. Les termes dépassent n’importe quel nombre. On conjecture que la suite **tend vers $+\infty$** : $\lim\limits_{n \to +\infty} w_n = +\infty$.
  - **Suite $(t_n)$.** D’après le tableau, on serait tenté de dire que les termes valent toujours $1$, donc que la suite tend vers $1$.

  > **3. Démarche.** Les rangs $10$, $100$ et $1000$ sont tous pairs : avant de conclure, on teste des rangs impairs.

  **Étape 1 : calculs.** Une puissance impaire de $-1$ vaut $-1$ :

  $$
  \begin{aligned}
  t_{11} &= t_{101} \\
  &= t_{1001} \\
  &= -1.
  \end{aligned}
  $$

  **Étape 2 : comportement de la suite.** Plus généralement, $t_n = 1$ si $n$ est pair et $t_n = -1$ si $n$ est impair. Les termes alternent entre $1$ et $-1$ : ils ne se rapprochent d’aucun nombre et ne deviennent pas non plus aussi grands que l’on veut.

  **Conclusion.** La conjecture de la question 2 était fausse : la suite $(t_n)$ **n’a pas de limite**. Le tableau était trompeur, car les rangs $10$, $100$ et $1\,000$ sont tous pairs.

  > **4. Démarche.** « Être à moins de $0{,}01$ de $3$ » se traduit par une inéquation sur $n$. On exprime d’abord $3 - u_n$ simplement, puis on résout.

  **Étape 1 : simplifier $3 - u_n$.** Pour tout $n \in \N$ :

  $$
  3 - u_n = 3 - \left(3 - \frac{2}{n + 1}\right) = \frac{2}{n + 1}.
  $$

  **Étape 2 : résoudre l’inéquation.** Comme $n + 1 > 0$, on peut multiplier par $n + 1$ :

  $$
  \begin{aligned}
  \frac{2}{n + 1} < 0{,}01 &\iff 2 < 0{,}01(n + 1) \\
  &\iff \frac{2}{0{,}01} < n + 1 \\
  &\iff 200 < n + 1 \\
  &\iff n > 199.
  \end{aligned}
  $$

  **Conclusion.** $u_n$ est à moins de $0{,}01$ de $3$ à partir du rang $n = 200$.

  *Vérification :* $3 - u_{199} = \dfrac{2}{200} = 0{,}01$ n’est pas strictement inférieur à $0{,}01$, alors que $3 - u_{200} = \dfrac{2}{201} \approx 0{,}00995$ l’est.

  > **5. Démarche.** On transforme l’inéquation pour faire apparaître une puissance de $2$, puis on compare avec les puissances de $2$ connues.

  **Étape 1 : transformer $v_n$.** Comme $0{,}5 = \dfrac{1}{2}$, on a $v_n = \dfrac{5}{2^n}$ pour tout $n$.

  **Étape 2 : inéquation.** On multiplie par $2^n > 0$, puis on divise par $0{,}001 > 0$ :

  $$
  \begin{aligned}
  \frac{5}{2^n} < 0{,}001 &\iff 5 < 0{,}001 \times 2^n \\
  &\iff \frac{5}{0{,}001} < 2^n \\
  &\iff 2^n > 5\,000.
  \end{aligned}
  $$

  **Étape 3 : puissances de $2$.** On a $2^{12} = 4\,096 < 5\,000$ et $2^{13} = 8\,192 > 5\,000$. La suite $(2^n)$ est croissante, donc $2^n > 5\,000$ si et seulement si $n \geq 13$.

  **Conclusion.** $v_n < 0{,}001$ à partir du rang $13$.

  *Vérification :* $v_{12} = \dfrac{5}{4\,096} \approx 0{,}0012$ et $v_{13} = \dfrac{5}{8\,192} \approx 0{,}0006$.

  **À retenir.** Pour conjecturer une limite, on calcule des termes de rangs de plus en plus grands, en variant les rangs (pairs et impairs). Une suite peut se rapprocher d’un nombre, tendre vers $+\infty$ ou $-\infty$, ou n’avoir aucune limite. Les questions de seuil donnent un sens précis à « se rapprocher ».
---
