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

  Les coefficients des inconnues forment $A$, les inconnues forment $X$, et les seconds membres forment $Y$ :

  $$
  A = \begin{pmatrix} 3 & 2 \\ 5 & 4 \end{pmatrix}, \quad X = \begin{pmatrix} x \\ y \end{pmatrix}, \quad Y = \begin{pmatrix} 7 \\ 13 \end{pmatrix}.
  $$

  *Vérification :* $AX = \begin{pmatrix} 3x + 2y \\ 5x + 4y \end{pmatrix}$, donc $AX = Y$ équivaut bien à $(S)$.

  > **2. Démarche.** Déterminant, puis formule de l’inverse.

  **Étape 1 : déterminant.** $\det(A) = 3 \times 4 - 2 \times 5 = 2 \neq 0$ : $A$ est inversible.

  **Étape 2 : inverse.**

  $$
  \begin{aligned}
  A^{-1} &= \frac{1}{2}\begin{pmatrix} 4 & -2 \\ -5 & 3 \end{pmatrix} \\
  &= \begin{pmatrix} 2 & -1 \\ -2{,}5 & 1{,}5 \end{pmatrix}.
  \end{aligned}
  $$

  > **3. Démarche.** $X = A^{-1}Y$, puis vérification.

  **Étape 1 : isoler $X$.** On multiplie $AX = Y$ à gauche par $A^{-1}$ : $X = A^{-1}Y$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  X &= \begin{pmatrix} 2 & -1 \\ -2{,}5 & 1{,}5 \end{pmatrix}\begin{pmatrix} 7 \\ 13 \end{pmatrix} \\
  &= \begin{pmatrix} 14 - 13 \\ -17{,}5 + 19{,}5 \end{pmatrix} \\
  &= \begin{pmatrix} 1 \\ 2 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** $(S)$ a une unique solution : $(1\,;\,2)$.

  *Vérification :* $3 \times 1 + 2 \times 2 = 7$ et $5 \times 1 + 4 \times 2 = 13$.

  > **4. Démarche.** Même matrice $A$, nouveau second membre.

  La matrice $A$ est la même ; seul le second membre change :

  $$
  \begin{aligned}
  X &= \begin{pmatrix} 2 & -1 \\ -2{,}5 & 1{,}5 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} \\
  &= \begin{pmatrix} 2 + 1 \\ -2{,}5 - 1{,}5 \end{pmatrix} \\
  &= \begin{pmatrix} 3 \\ -4 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** Ce système a une unique solution : $(3\,;\,-4)$.

  *Vérification :* $3 \times 3 - 2 \times 4 = 1$ et $5 \times 3 - 4 \times 4 = -1$.

  **À retenir.** Une fois $A^{-1}$ connue, on résout tous les systèmes $AX = Y$ de même matrice $A$ par un simple produit $X = A^{-1}Y$.
---
