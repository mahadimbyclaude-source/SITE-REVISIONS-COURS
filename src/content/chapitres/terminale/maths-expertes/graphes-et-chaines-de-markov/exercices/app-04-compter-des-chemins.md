---
titre: Compter des chemins avec les puissances de la matrice
type: application
notion: Nombre de chemins
difficulte: Moyen
ordre: 4

enonce: |
  On reprend le graphe orienté de sommets $A$, $B$, $C$, $D$ (dans cet ordre), de matrice d’adjacence
  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}.
  $$

  1. Calculer $M^2$. Combien y a-t-il de chemins de longueur $2$ de $C$ à $B$ ? Les écrire.
  2. On donne $M^3 = \begin{pmatrix} 1 & 2 & 1 & 1 \\ 0 & 2 & 1 & 0 \\ 1 & 0 & 2 & 1 \\ 1 & 0 & 0 & 1 \end{pmatrix}$. Combien y a-t-il de chemins de longueur $3$ de $A$ à $B$ ? Les écrire.
  3. Combien y a-t-il de chemins fermés de longueur $3$ partant de $C$ ?
  4. Existe-t-il un chemin de longueur $3$ de $D$ à $B$ ? Le vérifier directement sur le graphe.

indices:
  - |
    Le coefficient ligne $i$, colonne $j$ de $M^n$ est le nombre de chemins de longueur $n$ du $i$-ième au $j$-ième sommet.
  - |
    Un chemin fermé de longueur $3$ partant de $C$ correspond au coefficient diagonal de $M^3$ associé à $C$.

correction: |
  > **1. Démarche.** On calcule $M \times M$, puis on lit le coefficient ligne $C$ (troisième ligne), colonne $B$ (deuxième colonne).

  $$
  M^2 = \begin{pmatrix} 1 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}.
  $$

  Le coefficient vaut $2$ : il y a deux chemins de longueur $2$ de $C$ à $B$, à savoir $C \to A \to B$ et $C \to D \to B$.

  > **2. Démarche.** On lit le coefficient ligne $A$, colonne $B$ de $M^3$, puis on explicite les chemins.

  Il vaut $2$. Pour aller de $A$ à $B$ en trois arcs, l’avant-dernier sommet doit être $A$ ou $D$ (les seuls à avoir un arc vers $B$) : on trouve $A \to C \to A \to B$ et $A \to C \to D \to B$.

  > **3. Démarche.** Coefficient diagonal de $M^3$ pour $C$.

  Il vaut $2$ : ce sont $C \to A \to B \to C$ et $C \to D \to B \to C$.

  > **4. Démarche.** Coefficient ligne $D$, colonne $B$ de $M^3$, puis vérification.

  Il vaut $0$ : aucun chemin de longueur $3$ de $D$ à $B$. En effet, depuis $D$ on va forcément en $B$, puis en $C$, puis en $A$ ou $D$ : on n’atteint jamais $B$ au troisième arc.

  Conclusion : il y a $2$ chemins de longueur $2$ de $C$ à $B$, $2$ chemins de longueur $3$ de $A$ à $B$, $2$ chemins fermés de longueur $3$ depuis $C$, et aucun chemin de longueur $3$ de $D$ à $B$.

  **À retenir.** Les puissances de la matrice d’adjacence comptent les chemins : le coefficient $(i, j)$ de $M^n$ est le nombre de chemins de longueur $n$ de $i$ à $j$, et la diagonale compte les chemins fermés.
---
