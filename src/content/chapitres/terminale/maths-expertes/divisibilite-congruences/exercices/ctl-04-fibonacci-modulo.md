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

  $F_2 = 1$, $F_3 = 2$, $F_4 = 3$, $F_5 = 5$, $F_6 = 8$, $F_7 = 13$, $F_8 = 21$, $F_9 = 34$, $F_{10} = 55$, $F_{11} = 89$, $F_{12} = 144$.

  > **2. Démarche.** Chaque terme dépend des deux précédents : on démontre par récurrence sur $n$ la propriété double $\mathcal{P}(n)$ : « $F_{n+p} \equiv F_n\;[m]$ et $F_{n+p+1} \equiv F_{n+1}\;[m]$ ».

  Initialisation : $F_p \equiv 0 = F_0$ et $F_{p+1} \equiv 1 = F_1\;[m]$, donc $\mathcal{P}(0)$ est vraie.

  Hérédité : si $\mathcal{P}(n)$ est vraie, alors, en additionnant les deux congruences,

  $$
  F_{n+p+2} = F_{n+p+1} + F_{n+p} \equiv F_{n+1} + F_n = F_{n+2}\;[m].
  $$

  Avec $F_{n+p+1} \equiv F_{n+1}$, cela donne $\mathcal{P}(n + 1)$.

  Donc $F_{n+p} \equiv F_n\;[m]$ pour tout $n$.

  > **3. Démarche.** On lit les restes modulo $2$ et on cherche le retour du couple $(0\,;\,1)$.

  Restes de $F_0, F_1, F_2, F_3, F_4$ modulo $2$ : $0, 1, 1, 0, 1$. On a $F_3 \equiv 0$ et $F_4 \equiv 1\;[2]$ : d’après la question 2 avec $p = 3$, les restes sont périodiques de période $3$, de motif $0, 1, 1$.

  Le reste est $0$ exactement quand le reste de $n$ modulo $3$ est $0$ : $F_n$ est pair si et seulement si $3 \mid n$.

  > **4. Démarche.** Même méthode modulo $3$.

  Restes de $F_0, \dots, F_9$ modulo $3$ : $0, 1, 1, 2, 0, 2, 2, 1, 0, 1$. On a $F_8 = 21 \equiv 0$ et $F_9 = 34 \equiv 1\;[3]$ : les restes sont périodiques de période $8$.

  Sur une période ($n = 0, \dots, 7$), le reste est nul pour $n = 0$ et $n = 4$ seulement. Donc $3 \mid F_n$ si et seulement si $n \equiv 0$ ou $4\;[8]$, c’est-à-dire si et seulement si $4 \mid n$.

  > **5.a. Démarche.** On écrit $a = 3k$ et on montre que $k$ est pair, par l’absurde.

  Écrivons $a = 3k$. Si $k$ était impair, $k = 2j + 1$ et $a = 6j + 3 = 2(3j + 1) + 1$ serait impair, ce qui contredit $2 \mid a$. Donc $k = 2j$ et $a = 6j$ : $6 \mid a$.

  > **5.b. Démarche.** On écrit $n = 4m$ et on utilise $4 \equiv 1\;[3]$.

  $n = 4m$ et $3 \mid n$. Or $4m \equiv m\;[3]$, donc $m \equiv 0\;[3]$ : $m = 3j$ et $n = 12j$.

  > **5.c. Démarche.** On combine les questions 3, 4, 5.a et 5.b.

  Si $6 \mid F_n$, alors $2 \mid F_n$ et $3 \mid F_n$. Réciproquement, si $2 \mid F_n$ et $3 \mid F_n$, alors $6 \mid F_n$ d’après la question 5.a. Donc

  $$
  6 \mid F_n \iff 2 \mid F_n \text{ et } 3 \mid F_n \iff 3 \mid n \text{ et } 4 \mid n \iff 12 \mid n,
  $$

  la dernière équivalence venant de la question 5.b (et du fait évident que $12 \mid n$ entraîne $3 \mid n$ et $4 \mid n$).

  Vérification : $F_{12} = 144 = 6 \times 24$.

  Conclusion : modulo $2$, les restes de $F_n$ ont pour période $3$ et $F_n$ est pair si et seulement si $3 \mid n$ ; modulo $3$, la période est $8$ et $3 \mid F_n \iff 4 \mid n$ ; enfin $6 \mid F_n \iff 12 \mid n$.

  **À retenir.** Une suite définie par une récurrence d’ordre $2$ et réduite modulo $m$ est périodique dès que le couple de départ réapparaît. Pour une récurrence à deux termes, on démontre une propriété portant sur deux termes consécutifs.
---
