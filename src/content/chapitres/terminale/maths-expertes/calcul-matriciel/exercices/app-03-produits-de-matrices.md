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

  Le produit de deux matrices existe si le nombre de colonnes de la première est égal au nombre de lignes de la seconde.

  | Produit | Tailles | Existe ? | Taille du résultat |
  | --- | --- | --- | --- |
  | $AB$ | $(2 \times 3)$ par $(3 \times 2)$ | oui | $2 \times 2$ |
  | $BA$ | $(3 \times 2)$ par $(2 \times 3)$ | oui | $3 \times 3$ |
  | $CX$ | $(2 \times 2)$ par $(2 \times 1)$ | oui | $2 \times 1$ |
  | $XC$ | $(2 \times 1)$ par $(2 \times 2)$ | non | — |

  **Conclusion.** On ne peut pas calculer $XC$ : $X$ a $1$ colonne et $C$ a $2$ lignes.

  > **2. Démarche.** On calcule chaque coefficient « ligne fois colonne ».

  **Produit $AB$.** Le coefficient de la ligne $1$ et de la colonne $1$ est $1 \times 2 + 2 \times 1 + (-1) \times 3 = 1$. De même pour les autres :

  $$
  \begin{aligned}
  AB &= \begin{pmatrix} 2 + 2 - 3 & 0 - 2 - 4 \\ 0 + 3 + 3 & 0 - 3 + 4 \end{pmatrix} \\
  &= \begin{pmatrix} 1 & -6 \\ 6 & 1 \end{pmatrix}.
  \end{aligned}
  $$

  **Produit $BA$.**

  $$
  \begin{aligned}
  BA &= \begin{pmatrix} 2 + 0 & 4 + 0 & -2 + 0 \\ 1 - 0 & 2 - 3 & -1 - 1 \\ 3 + 0 & 6 + 12 & -3 + 4 \end{pmatrix} \\
  &= \begin{pmatrix} 2 & 4 & -2 \\ 1 & -1 & -2 \\ 3 & 18 & 1 \end{pmatrix}.
  \end{aligned}
  $$

  > **3. Démarche.** Même méthode ; $C^2 = C \times C$.

  **Produit $CX$.**

  $$
  CX = \begin{pmatrix} 1 \times 2 + (-2) \times (-1) \\ 3 \times 2 + 0 \times (-1) \end{pmatrix} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}.
  $$

  **Carré $C^2$.** C’est le produit $C \times C$, et non le carré de chaque coefficient :

  $$
  \begin{aligned}
  C^2 &= \begin{pmatrix} 1 - 6 & -2 + 0 \\ 3 + 0 & -6 + 0 \end{pmatrix} \\
  &= \begin{pmatrix} -5 & -2 \\ 3 & -6 \end{pmatrix}.
  \end{aligned}
  $$

  **À retenir.** Avant tout calcul de produit, on vérifie la compatibilité des tailles et on prévoit la taille du résultat. $AB$ et $BA$ peuvent même ne pas avoir la même taille.
---
