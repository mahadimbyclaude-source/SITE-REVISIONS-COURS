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

  **Étape 1 : ordre.** Il y a cinq villes : $G$ est d’ordre $5$.

  **Étape 2 : degrés.**

  | Ville | $A$ | $B$ | $C$ | $D$ | $E$ |
  | --- | --- | --- | --- | --- | --- |
  | Voisins | $B$, $C$ | $A$, $C$, $D$ | $A$, $B$, $E$ | $B$, $E$ | $C$, $D$ |
  | Degré | $2$ | $3$ | $3$ | $2$ | $2$ |

  **Étape 3 : somme.** $2 + 3 + 3 + 2 + 2 = 12 = 2 \times 6$.

  **Conclusion.** La somme des degrés est bien le double du nombre d’arêtes ($6$ liaisons).

  > **2. Démarche.** On cherche deux sommets non adjacents, puis une chaîne passant par tous les sommets.

  **Étape 1 : complet ?** $A$ et $D$ ne sont pas adjacents : $G$ n’est pas complet.

  **Étape 2 : connexe ?** La chaîne $A - B - D - E - C$ passe par les cinq sommets : deux villes quelconques sont reliées par une chaîne.

  **Conclusion.** $G$ est connexe, mais il n’est pas complet.

  > **3. Démarche.** On met un $1$ pour chaque liaison, dans les deux cases symétriques.

  On met un $1$ pour chaque liaison, dans les deux cases symétriques, car les bus roulent dans les deux sens :

  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 & 0 \end{pmatrix}.
  $$

  *Vérification :* $M$ est symétrique, et les sommes des lignes sont les degrés : $2$, $3$, $3$, $2$ et $2$.

  > **4.a. Démarche.** On interprète une chaîne fermée de longueur $2$.

  **Étape 1 : interprétation.** Un coefficient diagonal de $M^2$ compte les trajets de deux liaisons qui partent d’une ville et y reviennent.

  **Étape 2 : comptage.** Un tel trajet est un aller-retour vers une ville voisine : il y en a autant que de voisins.

  **Conclusion.** Les coefficients diagonaux de $M^2$ sont les **degrés** des villes : $2$, $3$, $3$, $2$ et $2$.

  > **4.b. Démarche.** On lit le coefficient ligne $B$, colonne $C$ de $M^3$, puis on cherche des chaînes.

  **Étape 1 : lecture.** Le coefficient de la ligne $B$ et de la colonne $C$ de $M^3$ est $6$.

  **Conclusion.** Il y a $6$ trajets de trois liaisons de $B$ à $C$. Les voici tous (quatre suffisaient) :

  - $B - A - B - C$ ;
  - $B - C - B - C$ ;
  - $B - D - B - C$ ;
  - $B - C - A - C$ ;
  - $B - C - E - C$ ;
  - $B - D - E - C$.

  > **4.c. Démarche.** On interprète un coefficient diagonal nul de $M^3$.

  **Étape 1 : interprétation.** Aucun trajet de trois liaisons ne part de $D$ pour y revenir.

  **Conclusion.** $D$ n’appartient à aucun triangle. En effet, ses deux voisins, $B$ et $E$, ne sont pas reliés entre eux.

  > **5. Démarche.** Pour deux villes distinctes $i$ et $j$, la distance vaut $1$ si $m_{ij} \neq 0$, et au plus $2$ si le coefficient de $M^2$ est non nul.

  **Étape 1 : villes adjacentes.** Si $m_{ij} = 1$, la distance entre les deux villes est $1$.

  **Étape 2 : villes non adjacentes.** On lit le coefficient correspondant de $M^2$ :

  | Couple | $\{A, D\}$ | $\{A, E\}$ | $\{B, E\}$ | $\{C, D\}$ |
  | --- | --- | --- | --- | --- |
  | Coefficient de $M^2$ | $1$ | $1$ | $2$ | $2$ |

  Ces coefficients ne sont pas nuls : il existe dans chaque cas un trajet de deux liaisons, donc la distance est $2$.

  **Conclusion.** Deux villes quelconques sont à distance au plus $2$.

  **À retenir.** Les puissances de la matrice d’adjacence comptent les chaînes : la diagonale de $M^2$ donne les degrés, celle de $M^3$ détecte les triangles, et un coefficient non nul de $M^k$ assure une chaîne de longueur $k$.
---
