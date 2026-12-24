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

  **Étape 1 : premiers entre eux.** Les seuls diviseurs positifs de $17$ sont $1$ et $17$, et $17$ ne divise pas $5$. Donc $\operatorname{PGCD}(5\,;\,17) = 1$.

  **Étape 2 : inverse.** On cherche un multiple de $5$ qui dépasse de $1$ un multiple de $17$ :

  $$
  5 \times 7 = 35 = 2 \times 17 + 1 \equiv 1\;[17].
  $$

  **Conclusion.** $a' = 7$ convient.

  > **2. Démarche.** On multiplie par l’inverse $7$, puis on vérifie la réciproque.

  **Étape 1 : condition nécessaire.** On suppose que $5x \equiv 3\;[17]$ et on multiplie par $7$ :

  $$
  35x \equiv 21\;[17].
  $$

  Or $35 \equiv 1$ et $21 \equiv 4\;[17]$, donc $x \equiv 4\;[17]$.

  **Étape 2 : réciproque.** Si $x \equiv 4\;[17]$, alors $5x \equiv 20 \equiv 3\;[17]$.

  **Conclusion.** Les solutions sont les entiers $x = 4 + 17k$, avec $k \in \Z$.

  > **3. Démarche.** On peut multiplier par $7$, ou simplifier directement par $5$ grâce au théorème de Gauss.

  **Étape 1 : définition de la congruence.** $5x \equiv 10\;[17]$ signifie que $17$ divise $5x - 10 = 5(x - 2)$.

  **Étape 2 : théorème de Gauss.** $17 \mid 5(x - 2)$ et $\operatorname{PGCD}(17\,;\,5) = 1$, donc $17 \mid x - 2$. La réciproque est immédiate : si $17 \mid x - 2$, alors $17 \mid 5(x - 2)$.

  **Conclusion.** Les solutions sont les entiers $x = 2 + 17k$, avec $k \in \Z$. On a pu simplifier par $5$ parce que $5$ est premier avec le module $17$.

  > **4. Démarche.** $2$ n’est pas premier avec $6$ : la simplification n’est pas justifiée. On fait un tableau.

  **Étape 1 : simplification impossible.** $\operatorname{PGCD}(2\,;\,6) = 2 \neq 1$ : le théorème de Gauss ne s’applique pas.

  **Étape 2 : tableau.**

  | $x \equiv \dots\;[6]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $2x \equiv \dots\;[6]$ | $0$ | $2$ | $4$ | $0$ | $2$ | $4$ |

  **Étape 3 : lecture.** Les solutions sont les entiers tels que $x \equiv 1\;[6]$ ou $x \equiv 4\;[6]$. Ces deux cas se regroupent en $x \equiv 1\;[3]$.

  **Conclusion.** Les solutions sont les entiers $x = 1 + 3k$, avec $k \in \Z$. Simplifier par $2$ aurait donné seulement $x \equiv 1\;[6]$, et on aurait perdu des solutions comme $x = 4$ : $2 \times 4 = 8 \equiv 2\;[6]$.

  **À retenir.** On peut diviser une congruence modulo $n$ par un entier premier avec $n$ (c’est le théorème de Gauss), ou multiplier par son inverse modulo $n$. Sinon, on revient au tableau de congruences.
---
