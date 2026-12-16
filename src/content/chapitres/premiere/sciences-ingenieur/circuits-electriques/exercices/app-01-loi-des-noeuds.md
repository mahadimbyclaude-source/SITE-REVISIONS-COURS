---
titre: La loi des nœuds
type: application
notion: Lois des circuits
difficulte: Facile
ordre: 1

enonce: |
  1. À un nœud arrive un courant de $2,5$ A ; il en part deux courants. L’un vaut $0,8$ A. Calculer l’autre.
  2. À un nœud arrivent deux courants, de $120$ mA et $0,35$ A, et il en part un seul. Calculer son intensité.
  3. Une multiprise, protégée par un fusible de $16$ A, alimente une bouilloire ($8,7$ A), un grille-pain ($4,3$ A) et une lampe ($0,2$ A). Calculer l’intensité dans le câble de la multiprise. Peut-on y brancher en plus un radiateur de $6,5$ A ?

indices:
  - |
    Somme des courants qui arrivent $=$ somme des courants qui partent. Convertir les mA en A avant d’additionner.
  - |
    Les appareils d’une multiprise sont en dérivation : le câble les alimente tous, son courant est la somme de leurs courants.

correction: |
  > **1. Démarche.** Loi des nœuds : $2,5 = 0,8 + I$.

  $I = 2,5 - 0,8 = 1,7$ A.

  > **2. Démarche.** Loi des nœuds, avec des intensités dans la même unité.

  $I = 0,120 + 0,35 = 0,47$ A.

  > **3. Démarche.** Le câble de la multiprise arrive au nœud d’où partent les courants des trois appareils.

  $I = 8,7 + 4,3 + 0,2 = 13,2$ A. Avec le radiateur, on aurait $13,2 + 6,5 = 19,7$ A $> 16$ A : le fusible fondrait. On ne peut pas brancher le radiateur en même temps.

  **À retenir.** La loi des nœuds traduit la conservation de la charge : rien ne s’accumule à un nœud. Des appareils en dérivation s’ajoutent dans le courant du fil principal.
---
