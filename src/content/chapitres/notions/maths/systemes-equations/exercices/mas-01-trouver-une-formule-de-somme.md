---
titre: Trouver une formule de somme avec un système
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - systemes-equations
  - sommes
ordre: 1

enonce: |
  **Partie A. Une fonction polynôme de degré 3**

  1. Déterminer les réels $a$, $b$, $c$, $d$ tels que la fonction $P$ définie par $P(x) = ax^3 + bx^2 + cx + d$ vérifie $P(-1) = 0$, $P(0) = 1$, $P(1) = 2$ et $P(2) = 15$.

  **Partie B. Deviner la somme des carrés**

  Pour tout entier $n \geq 0$, on note $S(n) = \displaystyle\sum_{k=1}^{n} k^2$, avec $S(0) = 0$. On admet qu’il existe une fonction polynôme $Q$ de degré au plus $3$ telle que $S(n) = Q(n)$ pour tout entier $n \geq 0$, et on cherche $Q(x) = ax^3 + bx^2 + cx + d$.

  2. Calculer $S(0)$, $S(1)$, $S(2)$ et $S(3)$, et en déduire un système de quatre équations vérifié par $a$, $b$, $c$, $d$.
  3. Résoudre ce système, et vérifier que $Q(n) = \dfrac{n(n + 1)(2n + 1)}{6}$.

  **Partie C. Démontrer sans rien admettre**

  On repart de la fonction $Q$ trouvée à la question 3, sans admettre que $S(n) = Q(n)$.

  4. Montrer que pour tout réel $x$, $Q(x) - Q(x - 1) = x^2$.
  5. En déduire, par télescopage, que $S(n) = Q(n)$ pour tout entier $n \geq 1$.

  **Partie D. Pourquoi la méthode marche**

  6. Soit $R(x) = ax^3 + bx^2 + cx + d$ une fonction polynôme qui s’annule en $0$, $1$, $2$ et $3$. Écrire le système vérifié par $a$, $b$, $c$, $d$, et montrer que $a = b = c = d = 0$.
  7. En déduire que la fonction $Q$ de la partie B est la seule fonction polynôme de degré au plus $3$ qui prend les valeurs $S(0)$, $S(1)$, $S(2)$, $S(3)$ en $0$, $1$, $2$, $3$.

indices:
  - |
    Question 1 : $P(0) = d$ donne $d$ tout de suite. $P(1)$ et $P(-1)$ ne diffèrent que par les signes de $a$ et $c$ : leur somme donne $b$. Question 3 : $d = 0$, puis élimine $c$ entre les trois autres équations.
  - |
    Question 4 : développe $(x - 1)^3$ et $(x - 1)^2$, ou factorise. Question 5 : somme l’égalité de la question 4 pour $x = k$, de $k = 1$ à $k = n$. Question 7 : si deux fonctions polynômes de degré au plus $3$ conviennent, leur différence s’annule en $0$, $1$, $2$, $3$.

correction: |
  > **1. Démarche.** Chaque condition donne une équation linéaire en $a$, $b$, $c$, $d$ ; on exploite les symétries.

  $P(0) = 1$ donne $d = 1$. Puis $P(-1) = 0$ s’écrit $-a + b - c = -1$, $P(1) = 2$ s’écrit $a + b + c = 1$, et $P(2) = 15$ s’écrit $8a + 4b + 2c = 14$.

  En additionnant les deux premières : $2b = 0$, donc $b = 0$ et $a + c = 1$. La troisième devient $4a + c = 7$. Par différence, $3a = 6$ : $a = 2$, puis $c = -1$. Donc $P(x) = 2x^3 - x + 1$ ; vérification : $P(2) = 16 - 2 + 1 = 15$.

  > **2. Démarche.** On calcule les premières sommes, puis on écrit $Q(n) = S(n)$ pour $n = 0$, $1$, $2$, $3$.

  $S(0) = 0$, $S(1) = 1$, $S(2) = 5$, $S(3) = 14$. D’où

  $$
  \begin{cases} d = 0 \\ a + b + c + d = 1 \\ 8a + 4b + 2c + d = 5 \\ 27a + 9b + 3c + d = 14 \end{cases}
  $$

  > **3. Démarche.** On remplace $d = 0$, puis on élimine $c$ avec la deuxième équation.

  **Étape 1 : résoudre le système.** On remplace $c$ par $1 - a - b$ dans les deux dernières équations. On remplace ensuite la seconde par $L_2 - 3L_1$ :

  $$
  \begin{aligned}
  & \begin{cases} 6a + 2b = 3 \\ 24a + 6b = 11 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 6a + 2b = 3 \\ 6a = 2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} b = \dfrac{1}{2} \\[4pt] a = \dfrac{1}{3} \end{cases}
  \end{aligned}
  $$

  Donc $c = 1 - \dfrac{1}{3} - \dfrac{1}{2} = \dfrac{1}{6}$.

  **Étape 2 : factoriser.** On met tout au même dénominateur :

  $$
  \begin{aligned}
  Q(n) &= \frac{n^3}{3} + \frac{n^2}{2} + \frac{n}{6} \\
  &= \frac{2n^3 + 3n^2 + n}{6} \\
  &= \frac{n(2n^2 + 3n + 1)}{6} \\
  &= \frac{n(n + 1)(2n + 1)}{6}.
  \end{aligned}
  $$

  **Conclusion.** La formule cherchée est $Q(n) = \dfrac{n(n + 1)(2n + 1)}{6}$.

  > **4. Démarche.** On développe $Q(x - 1)$ et on soustrait.

  $Q(x - 1) = \dfrac{(x - 1)^3}{3} + \dfrac{(x - 1)^2}{2} + \dfrac{x - 1}{6}$. Or $x^3 - (x - 1)^3 = 3x^2 - 3x + 1$ et $x^2 - (x - 1)^2 = 2x - 1$, donc

  $$
  \begin{aligned}
  Q(x) - Q(x - 1) &= \frac{3x^2 - 3x + 1}{3} + \frac{2x - 1}{2} + \frac{1}{6} \\
  &= x^2 - x + \frac{1}{3} + x - \frac{1}{2} + \frac{1}{6} \\
  &= x^2.
  \end{aligned}
  $$

  > **5. Démarche.** On somme l’égalité de la question 4 : à gauche, la somme est télescopique.

  **Étape 1 : somme des égalités.** On additionne l’égalité $Q(k) - Q(k - 1) = k^2$ de la question 4 pour $k$ allant de $1$ à $n$ :

  $$
  \begin{aligned}
  \sum_{k=1}^{n} k^2 &= \sum_{k=1}^{n} \big(Q(k) - Q(k - 1)\big) \\
  &= Q(n) - Q(0).
  \end{aligned}
  $$

  La somme est télescopique : les termes $Q(1)$, …, $Q(n - 1)$ se simplifient.

  **Étape 2 : valeur en $0$.** Comme $Q(0) = 0$, il reste $\displaystyle\sum_{k=1}^{n} k^2 = Q(n)$.

  **Conclusion.** $S(n) = Q(n)$ pour tout $n \geq 1$. Cette fois, on n’a rien admis.

  > **6. Démarche.** On écrit les quatre conditions, puis on résout comme à la question 3, avec des seconds membres nuls.

  $R(0) = 0$ donne $d = 0$. Puis $a + b + c = 0$, $8a + 4b + 2c = 0$ et $27a + 9b + 3c = 0$. Avec $c = -a - b$ : $6a + 2b = 0$ et $24a + 6b = 0$. En retranchant $3$ fois la première à la seconde : $6a = 0$, donc $a = 0$, puis $b = 0$ et $c = 0$.

  > **7. Démarche.** On considère la différence de deux solutions.

  **Étape 1 : la différence de deux solutions.** Soit $Q_1$ et $Q_2$ deux fonctions polynômes de degré au plus $3$ qui prennent les mêmes valeurs en $0$, $1$, $2$ et $3$. On pose $R = Q_1 - Q_2$.

  **Étape 2 : $R$ est nulle.** $R$ est de degré au plus $3$ et s’annule en $0$, $1$, $2$ et $3$. D’après la question 6, tous ses coefficients sont nuls, donc $Q_1 = Q_2$.

  **Conclusion.** Le système de la question 2 a une unique solution, et $Q$ est la seule fonction polynôme de degré au plus $3$ qui convient.

  **À retenir.** Une fonction polynôme de degré au plus $3$ est déterminée par ses valeurs en $4$ points : trouver ses coefficients revient à résoudre un système. Pour démontrer une formule de somme ainsi devinée, le télescopage suffit.
---
