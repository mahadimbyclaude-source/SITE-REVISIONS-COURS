---
titre: Sens de variation avec la différence
type: application
notion: Sens de variation
difficulte: Facile
ordre: 3

enonce: |
  Étudier le sens de variation des suites suivantes, définies sur $\N$.

  1. $u_n = n^2 + 3n$
  2. $v_n = 5 - 2n$

indices:
  - |
    Calcule $u_{n+1} - u_n$ et étudie son signe.
  - |
    Développe $(n+1)^2 + 3(n+1)$ avec soin, puis simplifie la différence. Pour la deuxième suite, la différence est une constante.

correction: |
  > **1. Démarche.** Pour étudier le sens de variation, on compare deux termes consécutifs : on calcule la différence $u_{n+1} - u_n$ et on étudie son signe pour tout $n \in \N$.

  **Étape 1 : expression de $u_{n+1}$.** On remplace $n$ par $n + 1$ dans la formule, avec des parenthèses :

  $$
  \begin{aligned}
  u_{n+1} &= (n + 1)^2 + 3(n + 1) \\
  &= n^2 + 2n + 1 + 3n + 3 \\
  &= n^2 + 5n + 4.
  \end{aligned}
  $$

  **Étape 2 : différence.**

  $$
  \begin{aligned}
  u_{n+1} - u_n &= n^2 + 5n + 4 - (n^2 + 3n) \\
  &= n^2 + 5n + 4 - n^2 - 3n \\
  &= 2n + 4.
  \end{aligned}
  $$

  **Étape 3 : signe.** Pour tout $n \in \N$, $n \geq 0$, donc $2n + 4 \geq 4 > 0$. Ainsi $u_{n+1} - u_n > 0$, c’est-à-dire $u_{n+1} > u_n$.

  **Conclusion.** La suite $(u_n)$ est strictement croissante.

  > **2. Démarche.** Même méthode : on calcule $v_{n+1} - v_n$.

  On a $v_{n+1} = 5 - 2(n + 1) = 5 - 2n - 2 = 3 - 2n$. Donc

  $$
  \begin{aligned}
  v_{n+1} - v_n &= 3 - 2n - (5 - 2n) \\
  &= 3 - 2n - 5 + 2n \\
  &= -2.
  \end{aligned}
  $$

  Pour tout $n \in \N$, $v_{n+1} - v_n = -2 < 0$, donc $v_{n+1} < v_n$.

  **Conclusion.** La suite $(v_n)$ est strictement décroissante. La différence est constante : c’est même une suite arithmétique, de raison $-2$.

  **À retenir.** Si $u_{n+1} - u_n > 0$ pour tout $n$, la suite est strictement croissante ; si $u_{n+1} - u_n < 0$ pour tout $n$, elle est strictement décroissante. Calculer les premiers termes donne une idée, mais ne prouve rien.
---
