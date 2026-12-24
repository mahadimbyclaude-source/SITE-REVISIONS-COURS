---
titre: Diviseurs et multiples
type: application
notion: Divisibilité
difficulte: Facile
ordre: 1

enonce: |
  1. Donner la liste des diviseurs positifs de $36$, puis celle de ses diviseurs dans $\Z$.
  2. Combien l’entier $72$ a-t-il de diviseurs positifs ?
  3. Déterminer tous les entiers relatifs $n$ tels que $n - 2$ divise $7$.
  4. Soit $a$ un entier tel que $6 \mid a$. Montrer que $3 \mid a$ et que $12 \mid 2a$.

indices:
  - |
    Cherche les diviseurs par paires : si $d \mid 36$, alors $\dfrac{36}{d}$ divise aussi $36$. Dans $\Z$, les opposés des diviseurs sont aussi des diviseurs.
  - |
    Pour la question 3, $n - 2$ doit être un des diviseurs de $7$ dans $\Z$ : $-7$, $-1$, $1$, $7$.

correction: |
  > **1. Démarche.** On cherche les produits $d \times d' = 36$ avec $d \leq d'$, ce qui donne les diviseurs par paires.

  **Étape 1 : paires de diviseurs.**

  $$
  \begin{aligned}
  36 &= 1 \times 36 \\
  &= 2 \times 18 \\
  &= 3 \times 12 \\
  &= 4 \times 9 \\
  &= 6 \times 6
  \end{aligned}
  $$

  Le nombre $5$ ne divise pas $36$, et après $6 \times 6$ les paires se répètent dans l’autre sens.

  **Étape 2 : diviseurs positifs.** $1$, $2$, $3$, $4$, $6$, $9$, $12$, $18$ et $36$.

  **Étape 3 : diviseurs dans $\Z$.** On ajoute leurs opposés : $-1$, $-2$, $-3$, $-4$, $-6$, $-9$, $-12$, $-18$ et $-36$.

  **Conclusion.** $36$ a $9$ diviseurs positifs et $18$ diviseurs dans $\Z$.

  > **2. Démarche.** Même méthode par paires.

  **Étape 1 : paires de diviseurs.**

  $$
  \begin{aligned}
  72 &= 1 \times 72 = 2 \times 36 = 3 \times 24 \\
  &= 4 \times 18 = 6 \times 12 = 8 \times 9
  \end{aligned}
  $$

  **Étape 2 : comptage.** Il y a $6$ paires de diviseurs distincts, donc $6 \times 2 = 12$ diviseurs.

  **Conclusion.** $72$ a $12$ diviseurs positifs : $1$, $2$, $3$, $4$, $6$, $8$, $9$, $12$, $18$, $24$, $36$ et $72$.

  > **3. Démarche.** On traduit la condition : $n - 2$ appartient à l’ensemble des diviseurs de $7$ dans $\Z$, puis on en déduit $n$.

  **Étape 1 : diviseurs de $7$ dans $\Z$.** Ce sont $-7$, $-1$, $1$ et $7$.

  **Étape 2 : valeurs de $n$.** $n - 2$ est l’un de ces nombres, et $n = (n - 2) + 2$ :

  | $n - 2$ | $-7$ | $-1$ | $1$ | $7$ |
  | --- | --- | --- | --- | --- |
  | $n$ | $-5$ | $1$ | $3$ | $9$ |

  **Conclusion.** Les entiers cherchés sont $-5$, $1$, $3$ et $9$.

  > **4. Démarche.** On écrit $a = 6k$ et on fait apparaître les facteurs voulus.

  **Étape 1 : définition.** $6 \mid a$, donc il existe $k \in \Z$ tel que $a = 6k$.

  **Étape 2 : divisibilité par $3$.** $a = 6k = 3 \times (2k)$, avec $2k \in \Z$. Donc $3 \mid a$.

  **Étape 3 : divisibilité de $2a$ par $12$.** $2a = 2 \times 6k = 12k$, avec $k \in \Z$. Donc $12 \mid 2a$.

  **À retenir.** Pour démontrer une divisibilité, on revient à la définition : on écrit $b = ka$ et on exhibe l’entier qui convient. Les diviseurs se cherchent par paires $d \times \dfrac{N}{d} = N$.
---
