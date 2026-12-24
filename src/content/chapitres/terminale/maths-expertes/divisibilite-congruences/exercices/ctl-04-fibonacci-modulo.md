---
titre: La suite de Fibonacci modulo 2, 3 et 6
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - divisibilite-congruences
  - Suites et récurrence (spé maths)
ordre: 4

enonce: |
  La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout entier naturel $n$, $F_{n+2} = F_{n+1} + F_n$.

  1. Calculer $F_2, \dots, F_{12}$.
  2. Soit $m \geq 2$ un entier. Montrer que si $F_p \equiv 0\;[m]$ et $F_{p+1} \equiv 1\;[m]$ pour un entier $p \geq 1$, alors $F_{n+p} \equiv F_n\;[m]$ pour tout entier naturel $n$. On dit que la suite des restes est périodique de période $p$.
  3. **Modulo 2.** À l’aide de la question 2, montrer que la suite des restes de $F_n$ modulo $2$ est périodique de période $3$. En déduire que $F_n$ est pair si et seulement si $n$ est un multiple de $3$.
  4. **Modulo 3.** Montrer de même que la suite des restes de $F_n$ modulo $3$ est périodique de période $8$, et que $3 \mid F_n$ si et seulement si $4 \mid n$.
  5. **Modulo 6.**
     - **a.** Soit $a$ un entier divisible par $2$ et par $3$. Montrer, sans utiliser de théorème du chapitre suivant, que $6 \mid a$.
     - **b.** Soit $n$ un entier divisible par $3$ et par $4$. Montrer que $12 \mid n$.
     - **c.** En déduire les entiers $n$ tels que $6 \mid F_n$. Vérifier sur $F_{12}$.

indices:
  - |
    Pour la question 2, raisonne par récurrence « à deux termes » : montre que, pour tout $n$, $F_{n+p} \equiv F_n$ **et** $F_{n+p+1} \equiv F_{n+1}\;[m]$.
  - |
    Pour les questions 3 et 4, écris les restes des premiers termes et repère où le couple $(0\,;\,1)$ réapparaît. Pour la question 5.a, écris $a = 3k$ et montre que $k$ est pair.
  - |
    Pour la question 5.b, écris $n = 4m$ : $4m \equiv m\;[3]$. Pour la question 5.c, $6 \mid F_n \iff 2 \mid F_n$ et $3 \mid F_n$ (un sens est évident, l’autre est la question 5.a).

correction: |
  > **1. Démarche.** On applique la relation de récurrence.

  Chaque terme est la somme des deux précédents. Par exemple, $F_2 = 1 + 0 = 1$, $F_3 = 1 + 1 = 2$ et $F_4 = 2 + 1 = 3$.

  | $n$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $F_n$ | $1$ | $2$ | $3$ | $5$ | $8$ | $13$ | $21$ | $34$ | $55$ | $89$ | $144$ |

  > **2. Démarche.** Chaque terme dépend des deux précédents : on démontre par récurrence sur $n$ la propriété double $\mathcal{P}(n)$ : « $F_{n+p} \equiv F_n\;[m]$ et $F_{n+p+1} \equiv F_{n+1}\;[m]$ ».

  On note $\mathcal{P}(n)$ la propriété « $F_{n+p} \equiv F_n\;[m]$ et $F_{n+p+1} \equiv F_{n+1}\;[m]$ ».

  **Étape 1 : initialisation.** Par hypothèse, $F_p \equiv 0 = F_0\;[m]$ et $F_{p+1} \equiv 1 = F_1\;[m]$ : $\mathcal{P}(0)$ est vraie.

  **Étape 2 : hérédité.** On suppose que $\mathcal{P}(n)$ est vraie. On additionne ses deux congruences :

  $$
  \begin{aligned}
  F_{n+p+2} &= F_{n+p+1} + F_{n+p} \\
  &\equiv F_{n+1} + F_n\;[m] \\
  &\equiv F_{n+2}\;[m].
  \end{aligned}
  $$

  On savait déjà que $F_{n+p+1} \equiv F_{n+1}\;[m]$. Ces deux congruences forment $\mathcal{P}(n + 1)$.

  **Conclusion.** Par récurrence, $F_{n+p} \equiv F_n\;[m]$ pour tout entier naturel $n$.

  > **3. Démarche.** On lit les restes modulo $2$ et on cherche le retour du couple $(0\,;\,1)$.

  **Étape 1 : premiers restes modulo $2$.**

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- | --- |
  | $F_n \equiv \dots\;[2]$ | $0$ | $1$ | $1$ | $0$ | $1$ |

  **Étape 2 : périodicité.** $F_3 \equiv 0\;[2]$ et $F_4 \equiv 1\;[2]$. D’après la question 2 avec $p = 3$, la suite des restes est périodique de période $3$, de motif $0$, $1$, $1$.

  **Étape 3 : restes nuls.** Dans ce motif, le reste $0$ n’apparaît que pour $n \equiv 0\;[3]$.

  **Conclusion.** $F_n$ est pair si et seulement si $n$ est un multiple de $3$.

  > **4. Démarche.** Même méthode modulo $3$.

  **Étape 1 : premiers restes modulo $3$.**

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $F_n \equiv \dots\;[3]$ | $0$ | $1$ | $1$ | $2$ | $0$ | $2$ | $2$ | $1$ | $0$ | $1$ |

  **Étape 2 : périodicité.** $F_8 \equiv 0\;[3]$ et $F_9 \equiv 1\;[3]$. D’après la question 2 avec $p = 8$, la suite des restes est périodique de période $8$.

  **Étape 3 : restes nuls.** Pour $n$ allant de $0$ à $7$, le reste est nul seulement pour $n = 0$ et $n = 4$. Donc $3 \mid F_n$ si et seulement si $n \equiv 0$ ou $4\;[8]$.

  **Conclusion.** Ces entiers sont exactement les multiples de $4$ : $3 \mid F_n$ si et seulement si $4 \mid n$.

  > **5.a. Démarche.** On écrit $a = 3k$ et on montre que $k$ est pair, par l’absurde.

  **Étape 1 : divisibilité par $3$.** $3 \mid a$, donc $a = 3k$ avec $k \in \Z$.

  **Étape 2 : $k$ est pair.** On raisonne par l’absurde. Si $k$ était impair, $k = 2j + 1$ et :

  $$
  \begin{aligned}
  a &= 3(2j + 1) \\
  &= 6j + 3 \\
  &= 2(3j + 1) + 1.
  \end{aligned}
  $$

  $a$ serait impair, ce qui contredit $2 \mid a$. Donc $k = 2j$.

  **Conclusion.** $a = 3 \times 2j = 6j$ : $6 \mid a$.

  > **5.b. Démarche.** On écrit $n = 4m$ et on utilise $4 \equiv 1\;[3]$.

  **Étape 1 : divisibilité par $4$.** $4 \mid n$, donc $n = 4m$ avec $m \in \Z$.

  **Étape 2 : $m$ est un multiple de $3$.** $4 \equiv 1\;[3]$, donc $n = 4m \equiv m\;[3]$. Or $3 \mid n$, donc $m \equiv 0\;[3]$ : $m = 3j$.

  **Conclusion.** $n = 4 \times 3j = 12j$ : $12 \mid n$.

  > **5.c. Démarche.** On combine les questions 3, 4, 5.a et 5.b.

  **Étape 1 : passer de $6$ à $2$ et $3$.** Si $6 \mid F_n$, alors $2 \mid F_n$ et $3 \mid F_n$. La réciproque est vraie d’après la question 5.a.

  **Étape 2 : traduire sur $n$.** D’après les questions 3 et 4, $2 \mid F_n \iff 3 \mid n$ et $3 \mid F_n \iff 4 \mid n$.

  **Étape 3 : passer de $3$ et $4$ à $12$.** Si $3 \mid n$ et $4 \mid n$, alors $12 \mid n$ d’après la question 5.b. Réciproquement, si $12 \mid n$, alors $3 \mid n$ et $4 \mid n$ :

  $$
  \begin{aligned}
  6 \mid F_n &\iff 2 \mid F_n \ \text{et}\ 3 \mid F_n \\
  &\iff 3 \mid n \ \text{et}\ 4 \mid n \\
  &\iff 12 \mid n.
  \end{aligned}
  $$

  **Conclusion.** $6$ divise $F_n$ si et seulement si $n$ est un multiple de $12$.

  *Vérification :* $F_{12} = 144 = 6 \times 24$.

  **À retenir.** Une suite définie par une récurrence d’ordre $2$ et réduite modulo $m$ est périodique dès que le couple de départ réapparaît. Pour une récurrence à deux termes, on démontre une propriété portant sur deux termes consécutifs.
---
