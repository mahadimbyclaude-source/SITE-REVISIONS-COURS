---
titre: Calculer des produits de matrices
type: application
notion: Produit matriciel
difficulte: Facile
ordre: 3

enonce: |
  On considère
  $$
  A = \begin{pmatrix} 1 & 2 & -1 \\ 0 & 3 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 2 & 0 \\ 1 & -1 \\ 3 & 4 \end{pmatrix}, \quad C = \begin{pmatrix} 1 & -2 \\ 3 & 0 \end{pmatrix}, \quad X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}.
  $$

  1. Donner la taille de chacune des matrices $AB$, $BA$, $CX$. Peut-on calculer $XC$ ?
  2. Calculer $AB$ et $BA$.
  3. Calculer $CX$ et $C^2$.

indices:
  - |
    Un produit $(n \times p)(p \times q)$ existe et a pour taille $n \times q$.
  - |
    Le coefficient ligne $i$, colonne $j$ du produit s’obtient en multipliant la ligne $i$ de la première matrice par la colonne $j$ de la seconde.

correction: |
  > **1. Démarche.** On compare le nombre de colonnes du premier facteur au nombre de lignes du second.

  - $A$ est $2 \times 3$ et $B$ est $3 \times 2$ : $AB$ est $2 \times 2$.
  - $B$ est $3 \times 2$ et $A$ est $2 \times 3$ : $BA$ est $3 \times 3$.
  - $C$ est $2 \times 2$ et $X$ est $2 \times 1$ : $CX$ est $2 \times 1$.
  - $X$ est $2 \times 1$ et $C$ est $2 \times 2$ : $1 \neq 2$, le produit $XC$ n’existe pas.

  > **2. Démarche.** On calcule chaque coefficient « ligne fois colonne ».

  $$
  AB = \begin{pmatrix} 2 + 2 - 3 & 0 - 2 - 4 \\ 0 + 3 + 3 & 0 - 3 + 4 \end{pmatrix} = \begin{pmatrix} 1 & -6 \\ 6 & 1 \end{pmatrix}.
  $$

  $$
  BA = \begin{pmatrix} 2 & 4 & -2 \\ 1 & 2 - 3 & -1 - 1 \\ 3 & 6 + 12 & -3 + 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 & -2 \\ 1 & -1 & -2 \\ 3 & 18 & 1 \end{pmatrix}.
  $$

  > **3. Démarche.** Même méthode ; $C^2 = C \times C$.

  $$
  CX = \begin{pmatrix} 2 + 2 \\ 6 + 0 \end{pmatrix} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}, \qquad C^2 = \begin{pmatrix} 1 - 6 & -2 + 0 \\ 3 + 0 & -6 + 0 \end{pmatrix} = \begin{pmatrix} -5 & -2 \\ 3 & -6 \end{pmatrix}.
  $$

  Conclusion : $AB = \begin{pmatrix} 1 & -6 \\ 6 & 1 \end{pmatrix}$ est $2 \times 2$, $BA$ est $3 \times 3$, $CX = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$, $C^2 = \begin{pmatrix} -5 & -2 \\ 3 & -6 \end{pmatrix}$, et $XC$ n’existe pas.

  **À retenir.** Avant tout calcul de produit, on vérifie la compatibilité des tailles et on prévoit la taille du résultat. $AB$ et $BA$ peuvent même ne pas avoir la même taille.
---
