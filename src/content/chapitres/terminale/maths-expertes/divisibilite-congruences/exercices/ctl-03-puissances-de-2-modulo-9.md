---
titre: Puissances de 2 modulo 7 et modulo 9
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - divisibilite-congruences
  - Suites et récurrence (spé maths)
ordre: 3

enonce: |
  **Partie A. Modulo 7.**

  1. Montrer que, pour tout entier naturel $n$, $2^{3n} - 1$ est divisible par $7$.
  2. En déduire le reste de la division de $2^n$ par $7$ selon le reste de $n$ dans la division par $3$.

  **Partie B. Modulo 9.**

  3. Calculer les restes de $2^n$ dans la division par $9$ pour $n = 0, \dots, 6$. Que remarque-t-on ?
  4. Montrer que, pour tout entier naturel $n$, $2^{n+6} \equiv 2^n\;[9]$.
  5. Déterminer le reste de la division de $2^{2026}$ par $9$.
  6. Déterminer les entiers naturels $n$ tels que $9$ divise $2^n + 1$.

  **Partie C. Une suite de restes.**

  7. On considère la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n \pmod 9$, c’est-à-dire que $u_{n+1}$ est le reste de $2u_n$ dans la division par $9$. Montrer par récurrence que $u_n$ est le reste de $2^n$ dans la division par $9$, puis que la suite $(u_n)$ est périodique.

indices:
  - |
    $2^{3n} = 8^n$ et $8 \equiv 1\;[7]$. Pour la question 2, écris $n = 3q + r$.
  - |
    Le résultat de la question 3 montre que $2^6 \equiv 1\;[9]$. Pour la question 6, cherche les restes de $2^n$ égaux à $8$, c’est-à-dire à $-1$ modulo $9$.
  - |
    Pour la question 7, si $u_n \equiv 2^n\;[9]$, alors $2u_n \equiv 2^{n+1}\;[9]$, et $u_{n+1}$ a le même reste que $2u_n$.

correction: |
  **Partie A.**

  > **1. Démarche.** On écrit $2^{3n} = 8^n$ et on utilise $8 \equiv 1\;[7]$.

  $2^{3n} = 8^n \equiv 1^n = 1\;[7]$, donc $2^{3n} - 1 \equiv 0\;[7]$ : $7$ divise $2^{3n} - 1$.

  > **2. Démarche.** On écrit la division euclidienne de $n$ par $3$, puis on utilise le résultat précédent.

  Si $n = 3q + r$ avec $r \in \{0, 1, 2\}$, alors $2^n = 2^{3q} \times 2^r \equiv 2^r\;[7]$. Le reste de $2^n$ est donc $1$ si $r = 0$, $2$ si $r = 1$ et $4$ si $r = 2$.

  **Partie B.**

  > **3. Démarche.** On calcule de proche en proche en multipliant par $2$ et en réduisant modulo $9$.

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $2^n \equiv \dots\;[9]$ | $1$ | $2$ | $4$ | $8$ | $7$ | $5$ | $1$ |

  On remarque que $2^6 = 64 = 7 \times 9 + 1 \equiv 1\;[9]$ : on retrouve le reste de départ.

  > **4. Démarche.** On factorise $2^{n+6}$ et on applique $2^6 \equiv 1\;[9]$.

  $2^{n+6} = 2^n \times 2^6 \equiv 2^n \times 1 = 2^n\;[9]$.

  > **5. Démarche.** Les restes se répètent de $6$ en $6$ : on divise l’exposant par $6$.

  $2026 = 6 \times 337 + 4$, donc $2^{2026} = \left(2^6\right)^{337} \times 2^4 \equiv 2^4 = 16 \equiv 7\;[9]$. Le reste est $7$.

  > **6. Démarche.** $9 \mid 2^n + 1 \iff 2^n \equiv -1 \equiv 8\;[9]$. On cherche dans le tableau les restes égaux à $8$, puis on utilise la périodicité.

  Sur une période ($n = 0, \dots, 5$), seul $n = 3$ donne $2^n \equiv 8\;[9]$. D’après la question 4, le reste de $2^n$ ne dépend que du reste de $n$ modulo $6$. Donc $9 \mid 2^n + 1$ si et seulement si $n \equiv 3\;[6]$, c’est-à-dire $n = 6k + 3$ avec $k \in \N$.

  Vérification : $2^3 + 1 = 9$ et $2^9 + 1 = 513 = 9 \times 57$.

  **Partie C.**

  > **7. Démarche.** Récurrence sur $n$, avec la propriété $\mathcal{P}(n)$ : « $u_n$ est le reste de $2^n$ modulo $9$ ».

  Initialisation : $u_0 = 1$, reste de $2^0 = 1$.

  Hérédité : si $u_n \equiv 2^n\;[9]$, alors $2u_n \equiv 2^{n+1}\;[9]$. Comme $u_{n+1}$ est le reste de $2u_n$, on a $u_{n+1} \equiv 2u_n \equiv 2^{n+1}\;[9]$ avec $0 \leq u_{n+1} \leq 8$ : c’est le reste de $2^{n+1}$.

  Conclusion de la récurrence : pour tout $n$, $u_n$ est le reste de $2^n$ modulo $9$. D’après la question 4, $u_{n+6} = u_n$ pour tout $n$ : la suite est périodique, de période $6$ (motif $1, 2, 4, 8, 7, 5$).

  Conclusion : $7 \mid 2^{3n} - 1$ ; modulo $9$, les restes de $2^n$ se répètent de $6$ en $6$ ; $2^{2026} \equiv 7\;[9]$ ; et $9 \mid 2^n + 1$ si et seulement si $n \equiv 3\;[6]$.

  **À retenir.** Dès qu’on trouve $a^p \equiv 1\;[n]$, les restes des puissances de $a$ sont périodiques de période $p$ : toute question sur $a^N$ se ramène au reste de $N$ modulo $p$.
---
