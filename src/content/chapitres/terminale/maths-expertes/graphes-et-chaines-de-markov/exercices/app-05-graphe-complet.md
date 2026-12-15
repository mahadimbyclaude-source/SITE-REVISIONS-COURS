---
titre: Le graphe complet à quatre sommets
type: application
notion: Matrice d’adjacence
difficulte: Moyen
ordre: 5

enonce: |
  On note $K$ le graphe complet non orienté à $4$ sommets, et $J$ la matrice carrée d’ordre $4$ dont tous les coefficients valent $1$.

  1. Combien $K$ a-t-il d’arêtes ? Écrire sa matrice d’adjacence $M$ et vérifier que $M = J - I_4$.
  2. Calculer $J^2$ en fonction de $J$.
  3. En déduire que $M^2 = 2M + 3I_4$.
  4. Interpréter les coefficients de $M^2$ en termes de chaînes de longueur $2$, et vérifier directement.
  5. En déduire $M^3$ en fonction de $M$ et $I_4$, puis le nombre de chaînes de longueur $3$ entre deux sommets distincts.

indices:
  - |
    Chaque coefficient de $J^2$ est la somme de quatre produits $1 \times 1$. Pour la question 3, développe $(J - I_4)^2$ : $J$ et $I_4$ commutent.
  - |
    $M^3 = M \times M^2 = M(2M + 3I_4)$, puis remplace encore $M^2$.

correction: |
  > **1. Démarche.** Formule du nombre d’arêtes d’un graphe complet, puis matrice.

  $K$ a $\dfrac{4 \times 3}{2} = 6$ arêtes. Deux sommets distincts sont toujours adjacents et il n’y a pas de boucle, donc

  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{pmatrix} = J - I_4.
  $$

  > **2. Démarche.** Chaque coefficient de $J^2$ est le produit d’une ligne de $1$ par une colonne de $1$.

  Chaque coefficient vaut $1 + 1 + 1 + 1 = 4$, donc $J^2 = 4J$.

  > **3. Démarche.** On développe, ce qui est permis car $J$ et $I_4$ commutent.

  $M^2 = (J - I_4)^2 = J^2 - 2J + I_4 = 4J - 2J + I_4 = 2J + I_4$. Comme $J = M + I_4$, on obtient $M^2 = 2(M + I_4) + I_4 = 2M + 3I_4$.

  > **4. Démarche.** On interprète les coefficients diagonaux et non diagonaux, puis on compte directement.

  $M^2 = \begin{pmatrix} 3 & 2 & 2 & 2 \\ 2 & 3 & 2 & 2 \\ 2 & 2 & 3 & 2 \\ 2 & 2 & 2 & 3 \end{pmatrix}$.

  - Il y a $3$ chaînes fermées de longueur $2$ partant d’un sommet : on va vers l’un des $3$ autres sommets et on revient.
  - Il y a $2$ chaînes de longueur $2$ entre deux sommets distincts $i$ et $j$ : on passe par l’un des $2$ sommets autres que $i$ et $j$.

  > **5. Démarche.** On multiplie la relation par $M$ et on remplace $M^2$.

  $M^3 = M(2M + 3I_4) = 2M^2 + 3M = 2(2M + 3I_4) + 3M = 7M + 6I_4$.

  Pour deux sommets distincts, le coefficient de $M$ vaut $1$ et celui de $I_4$ vaut $0$ : il y a $7$ chaînes de longueur $3$. (Sur la diagonale, on trouve $6$.)

  Conclusion : $K$ a $6$ arêtes, $M^2 = 2M + 3I_4$, $M^3 = 7M + 6I_4$, et deux sommets distincts sont reliés par $2$ chaînes de longueur $2$ et $7$ chaînes de longueur $3$.

  **À retenir.** Une relation polynomiale sur la matrice d’adjacence permet de calculer ses puissances sans tout recalculer, et donc de compter les chaînes de toutes longueurs.
---
