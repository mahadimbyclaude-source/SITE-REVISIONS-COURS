---
titre: 'Sens de variation dont le signe dépend de $n$'
type: application
notion: Sens de variation
difficulte: Moyen
ordre: 4

enonce: |
  1. Soit $u_n = n^2 - 6n$ pour $n \in \N$.
     1. Montrer que $u_{n+1} - u_n = 2n - 5$.
     2. En déduire le sens de variation de $(u_n)$ : la suite est-elle monotone ?
  2. Soit $w_n = \dfrac{n}{n + 1}$ pour $n \in \N$. Montrer que $(w_n)$ est strictement croissante.

indices:
  - |
    Calcule la différence, puis étudie son signe selon les valeurs de $n$.
  - |
    $2n - 5 < 0$ équivaut à $n < 2,5$, donc pour $n \leq 2$. Pour la seconde suite, mets $w_{n+1} - w_n$ sur un même dénominateur $(n+1)(n+2)$.

correction: |
  > **1.a. Démarche.** On écrit $u_{n+1}$ en remplaçant $n$ par $n + 1$, puis on soustrait $u_n$ entre parenthèses.

  $$
  \begin{aligned}
  u_{n+1} - u_n &= (n + 1)^2 - 6(n + 1) - (n^2 - 6n) \\
  &= n^2 + 2n + 1 - 6n - 6 - n^2 + 6n \\
  &= 2n - 5.
  \end{aligned}
  $$

  > **1.b. Démarche.** On étudie le signe de $2n - 5$. Ce signe dépend de $n$ : il faut donc distinguer deux cas, en se rappelant que $n$ est un **entier**.

  On résout $2n - 5 > 0 \iff n > \dfrac{5}{2} = 2{,}5$. Comme $n$ est un entier :

  - pour $n \in \{0\,;\,1\,;\,2\}$, on a $n < 2{,}5$, donc $u_{n+1} - u_n < 0$ : $u_0 > u_1 > u_2 > u_3$ ;
  - pour $n \geq 3$, on a $n > 2{,}5$, donc $u_{n+1} - u_n > 0$ : $u_3 < u_4 < u_5 < \cdots$

  **Conclusion.** La suite est décroissante jusqu’au rang $3$, puis croissante à partir du rang $3$. Elle n’est donc **pas monotone** sur $\N$.

  *Vérification :* $u_0 = 0$, $u_1 = 1 - 6 = -5$, $u_2 = 4 - 12 = -8$, $u_3 = 9 - 18 = -9$ et $u_4 = 16 - 24 = -8$. Le plus petit terme est bien $u_3$.

  > **2. Démarche.** On calcule $w_{n+1} - w_n$. Comme ce sont des fractions, on réduit au même dénominateur, puis on étudie le signe du résultat.

  **Étape 1 : différence.** On a $w_{n+1} = \dfrac{n + 1}{(n + 1) + 1} = \dfrac{n + 1}{n + 2}$. Le dénominateur commun est $(n + 1)(n + 2)$ :

  $$
  \begin{aligned}
  w_{n+1} - w_n &= \frac{n + 1}{n + 2} - \frac{n}{n + 1} \\
  &= \frac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)} \\
  &= \frac{n^2 + 2n + 1 - n^2 - 2n}{(n + 1)(n + 2)} \\
  &= \frac{1}{(n + 1)(n + 2)}.
  \end{aligned}
  $$

  **Étape 2 : signe.** Pour tout $n \in \N$, $n + 1 > 0$ et $n + 2 > 0$ : le dénominateur est strictement positif, et le numérateur vaut $1$. Donc $w_{n+1} - w_n > 0$.

  **Conclusion.** La suite $(w_n)$ est strictement croissante.

  **À retenir.** Une suite peut n’être ni croissante ni décroissante. Quand le signe de la différence dépend de $n$, on cherche à partir de quel **entier** il devient constant.
---
