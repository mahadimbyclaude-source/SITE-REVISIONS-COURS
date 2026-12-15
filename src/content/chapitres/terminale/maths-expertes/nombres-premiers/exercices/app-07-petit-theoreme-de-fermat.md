---
titre: Restes de grandes puissances avec Fermat
type: application
notion: Petit théorème de Fermat
difficulte: Facile
ordre: 7

enonce: |
  À l’aide du petit théorème de Fermat, déterminer :

  1. le reste de la division euclidienne de $3^{100}$ par $7$ ;
  2. le reste de la division euclidienne de $2^{2026}$ par $13$ ;
  3. le reste de la division euclidienne de $5^{2027}$ par $11$ ;
  4. le reste de la division euclidienne de $14^{100}$ par $7$. Pourquoi le petit théorème de Fermat ne s’applique-t-il pas ici ?

indices:
  - |
    Si $p$ est premier et ne divise pas $a$, $a^{p-1} \equiv 1\;[p]$. Divise ensuite l’exposant par $p - 1$.
  - |
    $100 = 6 \times 16 + 4$, $2026 = 12 \times 168 + 10$, $2027 = 10 \times 202 + 7$.

correction: |
  > **1. Démarche.** $7$ est premier et ne divise pas $3$ : $3^6 \equiv 1\;[7]$. On divise l’exposant par $6$.

  $100 = 6 \times 16 + 4$, donc $3^{100} = \left(3^6\right)^{16} \times 3^4 \equiv 3^4 = 81\;[7]$. Or $81 = 7 \times 11 + 4$. Le reste est $4$.

  > **2. Démarche.** $13$ est premier et ne divise pas $2$ : $2^{12} \equiv 1\;[13]$.

  $2026 = 12 \times 168 + 10$, donc $2^{2026} \equiv 2^{10} = 1024\;[13]$. Or $1024 = 13 \times 78 + 10$. Le reste est $10$.

  > **3. Démarche.** $11$ est premier et ne divise pas $5$ : $5^{10} \equiv 1\;[11]$.

  $2027 = 10 \times 202 + 7$, donc $5^{2027} \equiv 5^7\;[11]$. On calcule par étapes : $5^2 = 25 \equiv 3$, $5^4 \equiv 9$, donc $5^7 = 5^4 \times 5^2 \times 5 \equiv 9 \times 3 \times 5 = 135\;[11]$. Or $135 = 11 \times 12 + 3$. Le reste est $3$.

  > **4. Démarche.** On vérifie d’abord l’hypothèse du théorème.

  $14 = 2 \times 7$ est divisible par $7$, donc l’hypothèse « $p$ ne divise pas $a$ » n’est pas satisfaite. D’ailleurs, il n’y a pas besoin de Fermat : $14 \equiv 0\;[7]$, donc $14^{100} \equiv 0\;[7]$. Le reste est $0$.

  Conclusion : les restes sont respectivement $4$, $10$, $3$ et $0$.

  **À retenir.** Avant d’utiliser le petit théorème de Fermat, on vérifie que le module $p$ est premier et qu’il ne divise pas $a$. Ensuite, seul compte le reste de l’exposant dans la division par $p - 1$.
---
