---
titre: Un réseau de liaisons entre cinq villes
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - calcul-matriciel
ordre: 1

enonce: |
  Une compagnie de bus relie cinq villes $A$, $B$, $C$, $D$, $E$. Les liaisons directes, utilisables dans les deux sens, sont : $A$–$B$, $A$–$C$, $B$–$C$, $B$–$D$, $C$–$E$ et $D$–$E$. On modélise ce réseau par un graphe non orienté $G$.

  1. Donner l’ordre de $G$, le degré de chaque sommet, et vérifier la propriété de la somme des degrés.
  2. Le graphe $G$ est-il complet ? Est-il connexe ?
  3. Écrire la matrice d’adjacence $M$ de $G$ (sommets dans l’ordre alphabétique).
  4. On donne
     $$
     M^2 = \begin{pmatrix} 2 & 1 & 1 & 1 & 1 \\ 1 & 3 & 1 & 0 & 2 \\ 1 & 1 & 3 & 2 & 0 \\ 1 & 0 & 2 & 2 & 0 \\ 1 & 2 & 0 & 0 & 2 \end{pmatrix}, \qquad M^3 = \begin{pmatrix} 2 & 4 & 4 & 2 & 2 \\ 4 & 2 & 6 & 5 & 1 \\ 4 & 6 & 2 & 1 & 5 \\ 2 & 5 & 1 & 0 & 4 \\ 2 & 1 & 5 & 4 & 0 \end{pmatrix}.
     $$
     - **a.** Que représentent les coefficients diagonaux de $M^2$ ?
     - **b.** Combien de trajets en exactement trois liaisons vont de $B$ à $C$ ? En écrire quatre.
     - **c.** Que signifie le coefficient nul ligne $D$, colonne $D$ de $M^3$ ?
  5. On appelle distance entre deux villes le nombre minimal de liaisons pour aller de l’une à l’autre. À l’aide de $M$ et $M^2$, montrer que deux villes quelconques sont à distance au plus $2$.

indices:
  - |
    Le coefficient $(i, j)$ de $M^n$ compte les chaînes de longueur $n$ de $i$ à $j$. Une chaîne fermée de longueur $2$ est un aller-retour.
  - |
    Un coefficient diagonal non nul de $M^3$ correspondrait à un triangle. Pour la question 5, il suffit que, pour $i \neq j$, le coefficient de $M$ ou celui de $M^2$ soit non nul.

correction: |
  > **1. Démarche.** On compte les sommets et les liaisons de chaque ville.

  $G$ est d’ordre $5$. Degrés : $A : 2$, $B : 3$, $C : 3$, $D : 2$, $E : 2$. Leur somme vaut $12 = 2 \times 6$, le double du nombre d’arêtes.

  > **2. Démarche.** On cherche deux sommets non adjacents, puis une chaîne passant par tous les sommets.

  $G$ n’est pas complet ($A$ et $D$ ne sont pas adjacents). Il est connexe : la chaîne $A - B - D - E - C$ passe par les cinq sommets, donc deux villes quelconques sont reliées.

  > **3. Démarche.** On met un $1$ pour chaque liaison, dans les deux cases symétriques.

  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 & 0 \end{pmatrix}.
  $$

  > **4.a. Démarche.** On interprète une chaîne fermée de longueur $2$.

  Le coefficient diagonal de $M^2$ pour une ville compte les trajets « aller-retour » en deux liaisons, c’est-à-dire le nombre de voisins : c’est le **degré** de la ville. On retrouve $2, 3, 3, 2, 2$.

  > **4.b. Démarche.** On lit le coefficient ligne $B$, colonne $C$ de $M^3$, puis on cherche des chaînes.

  Il vaut $6$. Par exemple : $B - A - B - C$, $B - C - B - C$, $B - C - A - C$, $B - C - E - C$, $B - D - E - C$, $B - D - B - C$ (ce sont d’ailleurs les six).

  > **4.c. Démarche.** On interprète un coefficient diagonal nul de $M^3$.

  Il n’existe aucun trajet de trois liaisons partant de $D$ et y revenant : $D$ n’appartient à aucun triangle. En effet, ses voisins $B$ et $E$ ne sont pas reliés.

  > **5. Démarche.** Pour deux villes distinctes $i$ et $j$, la distance vaut $1$ si $m_{ij} \neq 0$, et au plus $2$ si le coefficient de $M^2$ est non nul.

  Les couples non adjacents sont $\{A, D\}$, $\{A, E\}$, $\{B, E\}$, $\{C, D\}$. Les coefficients correspondants de $M^2$ valent $1$, $1$, $2$, $2$ : ils sont non nuls, donc ces villes sont reliées par une chaîne de longueur $2$. Toutes les autres paires sont adjacentes. Deux villes quelconques sont donc à distance au plus $2$.

  Conclusion : $G$ est connexe mais pas complet ; il y a $6$ trajets en trois liaisons de $B$ à $C$ ; $D$ n’est dans aucun triangle ; deux villes sont toujours à distance au plus $2$.

  **À retenir.** Les puissances de la matrice d’adjacence comptent les chaînes : la diagonale de $M^2$ donne les degrés, celle de $M^3$ détecte les triangles, et un coefficient non nul de $M^k$ assure une chaîne de longueur $k$.
---
