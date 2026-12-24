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

  **Étape 1 : nombre d’arêtes.** Un graphe complet à $4$ sommets a $\dfrac{4 \times 3}{2} = 6$ arêtes.

  **Étape 2 : matrice.** Deux sommets distincts sont toujours adjacents ($1$ hors de la diagonale), et il n’y a pas de boucle ($0$ sur la diagonale) :

  $$
  M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{pmatrix}.
  $$

  **Étape 3 : lien avec $J$.** $J$ n’a que des $1$. Si l’on enlève $I_4$, on remplace les $1$ de la diagonale par des $0$.

  **Conclusion.** $M = J - I_4$.

  > **2. Démarche.** Chaque coefficient de $J^2$ est le produit d’une ligne de $1$ par une colonne de $1$.

  Chaque coefficient de $J^2$ est le produit d’une ligne de quatre $1$ par une colonne de quatre $1$ : $1 + 1 + 1 + 1 = 4$.

  **Conclusion.** Tous les coefficients de $J^2$ sont égaux à $4$ : $J^2 = 4J$.

  > **3. Démarche.** On développe, ce qui est permis car $J$ et $I_4$ commutent.

  **Étape 1 : développement.** $J$ et $I_4$ commutent, donc l’identité remarquable est valable :

  $$
  \begin{aligned}
  M^2 &= (J - I_4)^2 \\
  &= J^2 - 2J + I_4 \\
  &= 4J - 2J + I_4 \\
  &= 2J + I_4.
  \end{aligned}
  $$

  **Étape 2 : retour à $M$.** $J = M + I_4$, donc :

  $$
  M^2 = 2(M + I_4) + I_4 = 2M + 3I_4.
  $$

  > **4. Démarche.** On interprète les coefficients diagonaux et non diagonaux, puis on compte directement.

  **Étape 1 : matrice.** Avec $M^2 = 2M + 3I_4$ :

  $$
  M^2 = \begin{pmatrix} 3 & 2 & 2 & 2 \\ 2 & 3 & 2 & 2 \\ 2 & 2 & 3 & 2 \\ 2 & 2 & 2 & 3 \end{pmatrix}.
  $$

  **Étape 2 : diagonale.** Il y a $3$ chaînes fermées de longueur $2$ partant d’un sommet.

  *Vérification :* on va vers l’un des $3$ autres sommets, puis on revient.

  **Étape 3 : hors de la diagonale.** Il y a $2$ chaînes de longueur $2$ entre deux sommets distincts.

  *Vérification :* l’étape intermédiaire est l’un des $2$ autres sommets.

  > **5. Démarche.** On multiplie la relation par $M$ et on remplace $M^2$.

  **Étape 1 : calcul de $M^3$.** On remplace deux fois $M^2$ par $2M + 3I_4$ :

  $$
  \begin{aligned}
  M^3 &= M \times M^2 \\
  &= M(2M + 3I_4) \\
  &= 2M^2 + 3M \\
  &= 2(2M + 3I_4) + 3M \\
  &= 7M + 6I_4.
  \end{aligned}
  $$

  **Étape 2 : lecture.** Pour deux sommets distincts, le coefficient de $M$ est $1$ et celui de $I_4$ est $0$ : on obtient $7 \times 1 + 6 \times 0 = 7$.

  **Conclusion.** Il y a $7$ chaînes de longueur $3$ entre deux sommets distincts.

  **À retenir.** Une relation polynomiale sur la matrice d’adjacence permet de calculer ses puissances sans tout recalculer, et donc de compter les chaînes de toutes longueurs.
---
