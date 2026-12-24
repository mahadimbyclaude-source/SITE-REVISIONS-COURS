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

  **Étape 1 : calcul de $M^2$.**

  $$
  M^2 = \begin{pmatrix} 1 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}.
  $$

  Par exemple, la ligne $C$ de $M$ est $1$, $0$, $0$, $1$, et la colonne $B$ est $1$, $0$, $0$, $1$ : le coefficient est $1 \times 1 + 0 \times 0 + 0 \times 0 + 1 \times 1 = 2$.

  **Étape 2 : lecture.** Le coefficient de la ligne $C$ et de la colonne $B$ est $2$.

  **Conclusion.** Il y a $2$ chemins de longueur $2$ de $C$ à $B$ : $C \to A \to B$ et $C \to D \to B$.

  > **2. Démarche.** On lit le coefficient ligne $A$, colonne $B$ de $M^3$, puis on explicite les chemins.

  **Étape 1 : lecture.** Le coefficient de la ligne $A$ et de la colonne $B$ de $M^3$ est $2$.

  **Étape 2 : recherche des chemins.** Les seuls arcs qui arrivent en $B$ partent de $A$ et de $D$. L’avant-dernier sommet est donc $A$ ou $D$, et on y arrive depuis $C$.

  **Conclusion.** Il y a $2$ chemins de longueur $3$ de $A$ à $B$ : $A \to C \to A \to B$ et $A \to C \to D \to B$.

  > **3. Démarche.** Coefficient diagonal de $M^3$ pour $C$.

  **Étape 1 : lecture.** Un chemin fermé partant de $C$ revient en $C$ : on lit le coefficient de la ligne $C$ et de la colonne $C$ de $M^3$, qui est $2$.

  **Conclusion.** Il y en a $2$ : $C \to A \to B \to C$ et $C \to D \to B \to C$.

  > **4. Démarche.** Coefficient ligne $D$, colonne $B$ de $M^3$, puis vérification.

  **Étape 1 : lecture.** Le coefficient de la ligne $D$ et de la colonne $B$ de $M^3$ est $0$ : il n’y a pas de tel chemin.

  **Étape 2 : vérification sur le graphe.** Depuis $D$, le seul arc va en $B$. Depuis $B$, le seul arc va en $C$. Depuis $C$, on va en $A$ ou en $D$. Après trois arcs, on est donc en $A$ ou en $D$, jamais en $B$.

  **Conclusion.** Il n’existe aucun chemin de longueur $3$ de $D$ à $B$.

  **À retenir.** Les puissances de la matrice d’adjacence comptent les chemins : le coefficient $(i, j)$ de $M^n$ est le nombre de chemins de longueur $n$ de $i$ à $j$, et la diagonale compte les chemins fermés.
---
