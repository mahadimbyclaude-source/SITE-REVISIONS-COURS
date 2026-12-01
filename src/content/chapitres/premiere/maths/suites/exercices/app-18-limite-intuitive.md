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

  | $n$ | $10$ | $100$ | $1000$ |
  | --- | --- | --- | --- |
  | $u_n$ | $2,818$ | $2,980$ | $2,998$ |
  | $v_n$ | $0,005$ | $0,000$ | $0,000$ |
  | $w_n$ | $0$ | $9\,000$ | $990\,000$ |
  | $t_n$ | $1$ | $1$ | $1$ |

  Les termes $v_{100}$ et $v_{1000}$ ne sont pas nuls, mais ils sont si petits que leur arrondi à $10^{-3}$ vaut $0$ : par exemple $v_{100} \approx 4 \times 10^{-30}$.

  > **2. Démarche.** On regarde la tendance quand $n$ augmente, et on cherche une explication simple dans la formule. Ce n’est pas une démonstration : en Première, on se contente d’une approche intuitive.

  - $(u_n)$ : la fraction $\dfrac{2}{n + 1}$ devient de plus en plus petite, donc $u_n$ se rapproche de $3$ (en restant en dessous). On dit que la suite **tend vers $3$**, et on note $\lim\limits_{n \to +\infty} u_n = 3$.
  - $(v_n)$ : à chaque rang, le terme est divisé par $2$. Les termes se rapprochent de $0$ : $\lim\limits_{n \to +\infty} v_n = 0$.
  - $(w_n)$ : pour $n$ grand, $n^2$ l’emporte largement sur $10n$, et les termes dépassent n’importe quel nombre. On dit que la suite **tend vers $+\infty$** : $\lim\limits_{n \to +\infty} w_n = +\infty$.
  - $(t_n)$ : d’après le tableau, on serait tenté de dire que les termes valent toujours $1$.

  > **3. Démarche.** Les rangs $10$, $100$ et $1000$ sont tous pairs : avant de conclure, on teste des rangs impairs.

  $t_{11} = t_{101} = t_{1001} = -1$, car une puissance impaire de $-1$ vaut $-1$. En fait, $t_n = 1$ si $n$ est pair et $t_n = -1$ si $n$ est impair : les termes alternent entre $1$ et $-1$ et ne se rapprochent d’aucun nombre. La suite $(t_n)$ **n’a pas de limite**, et la conjecture de la question 2 était fausse.

  > **4. Démarche.** « Être à moins de $0,01$ de $3$ » se traduit par une inéquation sur $n$. On exprime d’abord $3 - u_n$ simplement, puis on résout.

  Pour tout $n \in \N$, $3 - u_n = \dfrac{2}{n + 1}$. Comme $n + 1 > 0$, on peut multiplier par $n + 1$ :

  $$
  \frac{2}{n + 1} < 0,01 \iff 2 < 0,01(n + 1) \iff n + 1 > 200 \iff n > 199.
  $$

  Donc $u_n$ est à moins de $0,01$ de $3$ à partir du rang $n = 200$.

  Vérification : $3 - u_{199} = \dfrac{2}{200} = 0,01$ (pas strictement inférieur), et $3 - u_{200} = \dfrac{2}{201} \approx 0,00995 < 0,01$.

  > **5. Démarche.** On transforme l’inéquation pour faire apparaître une puissance de $2$, puis on compare avec les puissances de $2$ connues.

  Pour tout $n$, $v_n = \dfrac{5}{2^n}$. Ainsi $v_n < 0,001$ équivaut à $\dfrac{5}{2^n} < 0,001$, c’est-à-dire $2^n > \dfrac{5}{0,001} = 5000$.

  Or $2^{12} = 4096 < 5000 < 8192 = 2^{13}$. La suite $(2^n)$ est croissante, donc $2^n > 5000$ dès que $n \geq 13$. Donc $v_n < 0,001$ à partir du rang $13$.

  Vérification : $v_{12} = \dfrac{5}{4096} \approx 0,0012$ et $v_{13} = \dfrac{5}{8192} \approx 0,0006$.

  **À retenir.** Pour conjecturer une limite, on calcule des termes de rangs de plus en plus grands, en variant les rangs (pairs et impairs). Une suite peut se rapprocher d’un nombre, tendre vers $+\infty$ ou $-\infty$, ou n’avoir aucune limite. Les questions de seuil donnent un sens précis à « se rapprocher ».
---
