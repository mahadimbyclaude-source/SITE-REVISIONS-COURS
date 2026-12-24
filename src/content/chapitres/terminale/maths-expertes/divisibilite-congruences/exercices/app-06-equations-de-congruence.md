---
titre: Résoudre des équations de congruence
type: application
notion: Congruences
difficulte: Moyen
ordre: 6

enonce: |
  Résoudre dans $\Z$ les équations suivantes, d’inconnue $x$.

  1. $3x \equiv 5\;[7]$
  2. $x^2 \equiv 1\;[8]$
  3. $x^2 + x \equiv 0\;[6]$

indices:
  - |
    Le résultat ne dépend que du reste de $x$ : fais un tableau avec tous les restes possibles ($0$ à $6$ pour le modulo $7$, etc.).
  - |
    Pour la question 1, tu peux aussi chercher un entier $a'$ tel que $3a' \equiv 1\;[7]$ et multiplier l’équation par $a'$.

correction: |
  > **1. Démarche.** On teste les $7$ restes possibles de $x$ modulo $7$.

  **Étape 1 : tableau.**

  | $x \equiv \dots\;[7]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $3x \equiv \dots\;[7]$ | $0$ | $3$ | $6$ | $2$ | $5$ | $1$ | $4$ |

  **Étape 2 : lecture.** Le reste $5$ n’apparaît que pour $x \equiv 4\;[7]$.

  **Conclusion.** Les solutions sont les entiers $x = 4 + 7k$, avec $k \in \Z$.

  *Autre méthode :* $3 \times 5 = 15 \equiv 1\;[7]$. Si $3x \equiv 5\;[7]$, on multiplie par $5$ : $15x \equiv 25\;[7]$, donc $x \equiv 4\;[7]$. Réciproquement, $3 \times 4 = 12 \equiv 5\;[7]$.

  > **2. Démarche.** On teste les $8$ restes modulo $8$.

  **Étape 1 : tableau.**

  | $x \equiv \dots\;[8]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $x^2 \equiv \dots\;[8]$ | $0$ | $1$ | $4$ | $1$ | $0$ | $1$ | $4$ | $1$ |

  **Étape 2 : lecture.** Le reste $1$ apparaît pour $x \equiv 1$, $3$, $5$ ou $7\;[8]$ : ce sont exactement les restes impairs.

  **Conclusion.** Les solutions sont les entiers **impairs**. Autrement dit, le carré de tout entier impair est congru à $1$ modulo $8$.

  > **3. Démarche.** On teste les $6$ restes modulo $6$.

  **Étape 1 : tableau.** Par exemple, pour $x \equiv 4$, $16 + 4 = 20 = 3 \times 6 + 2 \equiv 2\;[6]$.

  | $x \equiv \dots\;[6]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $x^2 + x \equiv \dots\;[6]$ | $0$ | $2$ | $0$ | $0$ | $2$ | $0$ |

  **Conclusion.** Les solutions sont les entiers $x$ tels que $x \equiv 0$, $2$, $3$ ou $5\;[6]$.

  **À retenir.** Modulo $n$, il n’y a que $n$ cas à examiner : un tableau de congruences résout toute équation de congruence. L’ensemble des solutions s’écrit avec les restes : « $x \equiv r\;[n]$ », c’est-à-dire $x = r + kn$.
---
