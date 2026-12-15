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

  $36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6$. Les diviseurs positifs de $36$ sont $1, 2, 3, 4, 6, 9, 12, 18, 36$.

  Dans $\Z$, il faut ajouter leurs opposés : $\pm 1, \pm 2, \pm 3, \pm 4, \pm 6, \pm 9, \pm 12, \pm 18, \pm 36$ (soit $18$ diviseurs).

  > **2. Démarche.** Même méthode par paires.

  $72 = 1 \times 72 = 2 \times 36 = 3 \times 24 = 4 \times 18 = 6 \times 12 = 8 \times 9$. Cela donne $6$ paires de diviseurs distincts, soit $12$ diviseurs positifs : $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$.

  > **3. Démarche.** On traduit la condition : $n - 2$ appartient à l’ensemble des diviseurs de $7$ dans $\Z$, puis on en déduit $n$.

  Les diviseurs de $7$ dans $\Z$ sont $-7$, $-1$, $1$, $7$. Donc $n - 2 \in \{-7, -1, 1, 7\}$, soit $n \in \{-5, 1, 3, 9\}$.

  > **4. Démarche.** On écrit $a = 6k$ et on fait apparaître les facteurs voulus.

  Si $a = 6k$ avec $k \in \Z$, alors $a = 3 \times (2k)$ avec $2k \in \Z$ : $3 \mid a$. Et $2a = 12k$ : $12 \mid 2a$.

  Conclusion : $36$ a $9$ diviseurs positifs ($18$ dans $\Z$), $72$ en a $12$, les entiers cherchés à la question 3 sont $-5$, $1$, $3$, $9$, et si $6 \mid a$ alors $3 \mid a$ et $12 \mid 2a$.

  **À retenir.** Pour démontrer une divisibilité, on revient à la définition : on écrit $b = ka$ et on exhibe l’entier qui convient. Les diviseurs se cherchent par paires $d \times \dfrac{N}{d} = N$.
---
