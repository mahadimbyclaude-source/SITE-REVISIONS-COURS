---
titre: Les pièges du produit matriciel
type: application
notion: Produit matriciel
difficulte: Moyen
ordre: 4

enonce: |
  On pose
  $$
  A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}, \quad N = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \quad M = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}.
  $$

  1. Calculer $AB$ et $BA$. Que constate-t-on ?
  2. Calculer $(A + B)^2$ et $A^2 + 2AB + B^2$. Expliquer la différence.
  3. Calculer $NM$. Que constate-t-on ?
  4. En déduire que $N(I_2 + M) = N$ sans que $M$ soit nulle. Peut-on « simplifier par $N$ » une égalité matricielle ?

indices:
  - |
    $(A + B)^2 = (A + B)(A + B)$ : développe sans échanger l’ordre des facteurs.
  - |
    Pour la question 4, développe $N(I_2 + M) = N + NM$.

correction: |
  > **1. Démarche.** On calcule les deux produits et on compare.

  $$
  AB = \begin{pmatrix} 1 + 6 & 2 \\ 3 & 1 \end{pmatrix} = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}, \qquad BA = \begin{pmatrix} 1 & 2 \\ 3 & 6 + 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}.
  $$

  $AB \neq BA$ : le produit de matrices n’est pas commutatif.

  > **2. Démarche.** On calcule $A + B$ puis son carré, et on compare avec la formule « numérique ».

  $A + B = \begin{pmatrix} 2 & 2 \\ 3 & 2 \end{pmatrix}$, donc $(A + B)^2 = \begin{pmatrix} 4 + 6 & 4 + 4 \\ 6 + 6 & 6 + 4 \end{pmatrix} = \begin{pmatrix} 10 & 8 \\ 12 & 10 \end{pmatrix}$.

  $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ et $B^2 = \begin{pmatrix} 1 & 0 \\ 6 & 1 \end{pmatrix}$, donc $A^2 + 2AB + B^2 = \begin{pmatrix} 1 + 14 + 1 & 4 + 4 + 0 \\ 0 + 6 + 6 & 1 + 2 + 1 \end{pmatrix} = \begin{pmatrix} 16 & 8 \\ 12 & 4 \end{pmatrix}$.

  Les deux résultats diffèrent, car $(A + B)^2 = A^2 + AB + BA + B^2$ et $BA \neq AB$. On vérifie : $A^2 + AB + BA + B^2 = \begin{pmatrix} 1 + 7 + 1 + 1 & 4 + 2 + 2 + 0 \\ 0 + 3 + 3 + 6 & 1 + 1 + 7 + 1 \end{pmatrix} = \begin{pmatrix} 10 & 8 \\ 12 & 10 \end{pmatrix}$.

  > **3. Démarche.** Calcul direct.

  $$
  NM = \begin{pmatrix} 1 - 1 & -1 + 1 \\ 1 - 1 & -1 + 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.
  $$

  Le produit de deux matrices non nulles peut être la matrice nulle.

  > **4. Démarche.** On développe avec la distributivité.

  $N(I_2 + M) = N + NM = N$. On a donc $N(I_2 + M) = NI_2$ avec $I_2 + M \neq I_2$. On ne peut pas simplifier par $N$ : la règle « $NX = NY \Rightarrow X = Y$ » est fausse en général (elle est vraie si $N$ est inversible).

  Conclusion : $AB \neq BA$, $(A + B)^2 \neq A^2 + 2AB + B^2$, et $NM = 0$ avec $N$ et $M$ non nulles ; on ne simplifie pas par une matrice quelconque.

  **À retenir.** Avec les matrices, l’ordre des facteurs compte, et un produit nul n’entraîne pas qu’un facteur soit nul. Les identités remarquables ne sont valables que si les matrices commutent.
---
