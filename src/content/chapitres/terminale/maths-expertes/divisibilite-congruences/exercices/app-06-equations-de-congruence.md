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

  | $x \equiv \dots\;[7]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $3x \equiv \dots\;[7]$ | $0$ | $3$ | $6$ | $2$ | $5$ | $1$ | $4$ |

  Seul le reste $4$ convient. Autre méthode : $3 \times 5 = 15 \equiv 1\;[7]$ ; en multipliant par $5$, $3x \equiv 5 \Rightarrow 15x \equiv 25$, soit $x \equiv 4\;[7]$, et réciproquement $3 \times 4 = 12 \equiv 5\;[7]$.

  Les solutions sont les entiers $x = 4 + 7k$, $k \in \Z$.

  > **2. Démarche.** On teste les $8$ restes modulo $8$.

  | $x \equiv \dots\;[8]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $x^2 \equiv \dots\;[8]$ | $0$ | $1$ | $4$ | $1$ | $0$ | $1$ | $4$ | $1$ |

  Les restes $1$, $3$, $5$, $7$ conviennent : les solutions sont exactement les entiers **impairs**. Le carré de tout entier impair est congru à $1$ modulo $8$.

  > **3. Démarche.** On teste les $6$ restes modulo $6$.

  | $x \equiv \dots\;[6]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $x^2 + x \equiv \dots\;[6]$ | $0$ | $2$ | $0$ | $0$ | $2$ | $0$ |

  Par exemple, pour $x \equiv 4$ : $16 + 4 = 20 \equiv 2\;[6]$. Les solutions sont les entiers $x$ tels que $x \equiv 0$, $2$, $3$ ou $5\;[6]$.

  Conclusion : $x \equiv 4\;[7]$ ; $x$ impair ; $x \equiv 0, 2, 3$ ou $5\;[6]$.

  **À retenir.** Modulo $n$, il n’y a que $n$ cas à examiner : un tableau de congruences résout toute équation de congruence. L’ensemble des solutions s’écrit avec les restes : « $x \equiv r\;[n]$ », c’est-à-dire $x = r + kn$.
---
