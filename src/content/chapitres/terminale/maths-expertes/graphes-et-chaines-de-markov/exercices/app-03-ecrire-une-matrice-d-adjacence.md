---
titre: Écrire et lire une matrice d’adjacence
type: application
notion: Matrice d’adjacence
difficulte: Facile
ordre: 3

enonce: |
  1. Un graphe orienté a pour sommets $A$, $B$, $C$, $D$ et pour arcs $A \to B$, $A \to C$, $B \to C$, $C \to A$, $C \to D$, $D \to B$. Écrire sa matrice d’adjacence $M$, les sommets étant rangés dans l’ordre alphabétique.
  2. Comment lit-on, sur $M$, le nombre d’arcs qui partent d’un sommet ? qui arrivent à un sommet ?
  3. Un graphe non orienté de sommets $1, 2, 3, 4$ a pour matrice d’adjacence
     $$
     N = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \end{pmatrix}.
     $$
     Donner la liste de ses arêtes et le degré de chaque sommet. Pourquoi $N$ est-elle symétrique ?

indices:
  - |
    Le coefficient ligne $i$, colonne $j$ vaut $1$ s’il y a un arc du $i$-ième sommet vers le $j$-ième, $0$ sinon.
  - |
    Les arcs qui partent de $i$ se lisent sur la ligne $i$, ceux qui arrivent en $j$ sur la colonne $j$.

correction: |
  > **1. Démarche.** On remplit la matrice ligne par ligne : la ligne d’un sommet indique vers quels sommets partent ses arcs.

  **Étape 1 : règle.** Le coefficient de la ligne $i$ et de la colonne $j$ est $1$ s’il y a un arc du sommet $i$ vers le sommet $j$, et $0$ sinon.

  **Étape 2 : ligne par ligne.**

  | Départ | Arrivées | Ligne de $M$ |
  | --- | --- | --- |
  | $A$ | $B$, $C$ | $0$, $1$, $1$, $0$ |
  | $B$ | $C$ | $0$, $0$, $1$, $0$ |
  | $C$ | $A$, $D$ | $1$, $0$, $0$, $1$ |
  | $D$ | $B$ | $0$, $1$, $0$, $0$ |

  **Conclusion.**

  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}.
  $$

  > **2. Démarche.** On interprète la somme d’une ligne et celle d’une colonne.

  **Arcs qui partent.** La ligne $i$ contient un $1$ par arc partant du sommet $i$ : la somme de la ligne $i$ est le nombre d’arcs qui en partent.

  **Arcs qui arrivent.** La colonne $j$ contient un $1$ par arc arrivant au sommet $j$ : la somme de la colonne $j$ est le nombre d’arcs qui y arrivent.

  *Exemple :* la ligne de $A$ a pour somme $2$ (deux arcs partent de $A$), et la colonne de $B$ a pour somme $2$ (deux arcs arrivent en $B$, depuis $A$ et $D$).

  > **3. Démarche.** On lit les $1$ au-dessus de la diagonale (chaque arête apparaît deux fois dans la matrice).

  **Étape 1 : arêtes.** On lit les $1$ au-dessus de la diagonale, car chaque arête apparaît deux fois dans la matrice : $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$ et $\{2, 4\}$.

  **Étape 2 : degrés.** Ce sont les sommes des lignes :

  | Sommet | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- |
  | Degré | $3$ | $2$ | $1$ | $2$ |

  *Vérification :* $3 + 2 + 1 + 2 = 8 = 2 \times 4$, et il y a bien $4$ arêtes.

  **Étape 3 : symétrie.** Une arête $\{i, j\}$ relie $i$ à $j$ et aussi $j$ à $i$, donc $n_{ij} = n_{ji}$.

  **Conclusion.** $N$ est symétrique parce que le graphe n’est pas orienté.

  **À retenir.** Dans une matrice d’adjacence, la ligne $i$ décrit ce qui part du sommet $i$ et la colonne $j$ ce qui arrive au sommet $j$. Celle d’un graphe non orienté est symétrique.
---
