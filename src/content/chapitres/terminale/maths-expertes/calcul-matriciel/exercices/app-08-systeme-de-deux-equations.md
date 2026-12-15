---
titre: Résoudre un système de deux équations avec une matrice
type: application
notion: Systèmes linéaires
difficulte: Facile
ordre: 8

enonce: |
  On considère le système
  $$
  (S) : \begin{cases} 3x + 2y = 7 \\ 5x + 4y = 13 \end{cases}
  $$

  1. Écrire $(S)$ sous la forme $AX = Y$, en précisant $A$, $X$ et $Y$.
  2. Justifier que $A$ est inversible et calculer $A^{-1}$.
  3. Résoudre $(S)$.
  4. Sans refaire de calcul d’inverse, résoudre le système $\begin{cases} 3x + 2y = 1 \\ 5x + 4y = -1 \end{cases}$.

indices:
  - |
    $A$ contient les coefficients des inconnues, $X$ les inconnues et $Y$ les seconds membres.
  - |
    Si $A$ est inversible, $AX = Y \iff X = A^{-1}Y$. Pour la question 4, seul $Y$ change.

correction: |
  > **1. Démarche.** On range coefficients, inconnues et seconds membres.

  $$
  A = \begin{pmatrix} 3 & 2 \\ 5 & 4 \end{pmatrix}, \quad X = \begin{pmatrix} x \\ y \end{pmatrix}, \quad Y = \begin{pmatrix} 7 \\ 13 \end{pmatrix}.
  $$

  > **2. Démarche.** Déterminant, puis formule de l’inverse.

  $\det(A) = 12 - 10 = 2 \neq 0$, donc $A$ est inversible et $A^{-1} = \dfrac{1}{2}\begin{pmatrix} 4 & -2 \\ -5 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ -2,5 & 1,5 \end{pmatrix}$.

  > **3. Démarche.** $X = A^{-1}Y$, puis vérification.

  $$
  X = \begin{pmatrix} 2 & -1 \\ -2,5 & 1,5 \end{pmatrix}\begin{pmatrix} 7 \\ 13 \end{pmatrix} = \begin{pmatrix} 14 - 13 \\ -17,5 + 19,5 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}.
  $$

  Vérification : $3 + 4 = 7$ et $5 + 8 = 13$. L’unique solution est $(1\,;\,2)$.

  > **4. Démarche.** Même matrice $A$, nouveau second membre.

  $$
  X = \begin{pmatrix} 2 & -1 \\ -2,5 & 1,5 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 3 \\ -4 \end{pmatrix}.
  $$

  Vérification : $9 - 8 = 1$ et $15 - 16 = -1$. L’unique solution est $(3\,;\,-4)$.

  Conclusion : $(S)$ a pour unique solution $(1\,;\,2)$, et le second système $(3\,;\,-4)$.

  **À retenir.** Une fois $A^{-1}$ connue, on résout tous les systèmes $AX = Y$ de même matrice $A$ par un simple produit $X = A^{-1}Y$.
---
