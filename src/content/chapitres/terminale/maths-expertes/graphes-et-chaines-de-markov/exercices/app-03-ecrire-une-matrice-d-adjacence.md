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

  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}.
  $$

  Par exemple, la ligne de $C$ contient des $1$ dans les colonnes de $A$ et $D$, car les arcs issus de $C$ sont $C \to A$ et $C \to D$.

  > **2. Démarche.** On interprète la somme d’une ligne et celle d’une colonne.

  La somme des coefficients de la ligne $i$ est le nombre d’arcs qui partent du sommet $i$. La somme des coefficients de la colonne $j$ est le nombre d’arcs qui arrivent au sommet $j$. Ici, par exemple, deux arcs partent de $A$ et deux arcs arrivent en $B$ (depuis $A$ et $D$).

  > **3. Démarche.** On lit les $1$ au-dessus de la diagonale (chaque arête apparaît deux fois dans la matrice).

  Les arêtes sont $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 4\}$. Les degrés (sommes des lignes) sont : $\deg(1) = 3$, $\deg(2) = 2$, $\deg(3) = 1$, $\deg(4) = 2$. La somme $8$ est bien le double du nombre d’arêtes.

  $N$ est symétrique car une arête $\{i, j\}$ relie $i$ à $j$ et $j$ à $i$ : $n_{ij} = n_{ji}$.

  Conclusion : la matrice $M$ est donnée ci-dessus ; le graphe de matrice $N$ a les arêtes $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 4\}$ et les degrés $3, 2, 1, 2$.

  **À retenir.** Dans une matrice d’adjacence, la ligne $i$ décrit ce qui part du sommet $i$ et la colonne $j$ ce qui arrive au sommet $j$. Celle d’un graphe non orienté est symétrique.
---
