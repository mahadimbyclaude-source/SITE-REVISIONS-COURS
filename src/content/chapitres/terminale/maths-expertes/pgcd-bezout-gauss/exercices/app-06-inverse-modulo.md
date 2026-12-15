---
titre: Inverse modulo n et équation de congruence
type: application
notion: Théorème de Gauss
difficulte: Moyen
ordre: 6

enonce: |
  1. Justifier que $5$ et $17$ sont premiers entre eux, puis trouver un entier $a'$ entre $0$ et $16$ tel que $5a' \equiv 1\;[17]$.
  2. En déduire les solutions dans $\Z$ de l’équation $5x \equiv 3\;[17]$.
  3. Résoudre de même $5x \equiv 10\;[17]$. Pourquoi a-t-on le droit de « simplifier par $5$ » ?
  4. Expliquer pourquoi on ne peut pas simplifier par $2$ dans $2x \equiv 2\;[6]$, et résoudre cette équation.

indices:
  - |
    $17$ est premier. Pour trouver $a'$, cherche un multiple de $5$ qui vaut $1$ de plus qu’un multiple de $17$ : $18$, $35$, $52$…
  - |
    Si $5a' \equiv 1\;[17]$, multiplie l’équation $5x \equiv 3$ par $a'$. Pour la question 4, teste les restes de $0$ à $5$.

correction: |
  > **1. Démarche.** $17$ est un nombre premier qui ne divise pas $5$ : leur PGCD vaut $1$. On cherche ensuite un multiple de $5$ congru à $1$ modulo $17$.

  Les seuls diviseurs positifs de $17$ sont $1$ et $17$, et $17 \nmid 5$, donc $\operatorname{PGCD}(5\,;\,17) = 1$. On a $5 \times 7 = 35 = 2 \times 17 + 1$, donc $5 \times 7 \equiv 1\;[17]$ : $a' = 7$.

  > **2. Démarche.** On multiplie par l’inverse $7$, puis on vérifie la réciproque.

  Si $5x \equiv 3\;[17]$, alors $35x \equiv 21\;[17]$, soit $x \equiv 21 \equiv 4\;[17]$. Réciproquement, si $x \equiv 4$, alors $5x \equiv 20 \equiv 3\;[17]$.

  Les solutions sont les entiers $x = 4 + 17k$, $k \in \Z$.

  > **3. Démarche.** On peut multiplier par $7$, ou simplifier directement par $5$ grâce au théorème de Gauss.

  $5x \equiv 10\;[17]$ s’écrit $17 \mid 5(x - 2)$. Comme $\operatorname{PGCD}(17\,;\,5) = 1$, le théorème de Gauss donne $17 \mid x - 2$. Les solutions sont les $x = 2 + 17k$. On a pu simplifier par $5$ parce que $5$ est premier avec le module $17$.

  > **4. Démarche.** $2$ n’est pas premier avec $6$ : la simplification n’est pas justifiée. On fait un tableau.

  | $x \equiv \dots\;[6]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $2x \equiv \dots\;[6]$ | $0$ | $2$ | $4$ | $0$ | $2$ | $4$ |

  Les solutions sont les $x \equiv 1$ ou $4\;[6]$, c’est-à-dire les $x \equiv 1\;[3]$. « Simplifier par $2$ » aurait donné seulement $x \equiv 1\;[6]$ et fait perdre les solutions $x \equiv 4\;[6]$ (par exemple $x = 4$ : $2 \times 4 = 8 \equiv 2\;[6]$).

  Conclusion : l’inverse de $5$ modulo $17$ est $7$ ; $5x \equiv 3\;[17] \iff x \equiv 4\;[17]$ ; $5x \equiv 10\;[17] \iff x \equiv 2\;[17]$ ; et $2x \equiv 2\;[6] \iff x \equiv 1\;[3]$.

  **À retenir.** On peut diviser une congruence modulo $n$ par un entier premier avec $n$ (c’est le théorème de Gauss), ou multiplier par son inverse modulo $n$. Sinon, on revient au tableau de congruences.
---
