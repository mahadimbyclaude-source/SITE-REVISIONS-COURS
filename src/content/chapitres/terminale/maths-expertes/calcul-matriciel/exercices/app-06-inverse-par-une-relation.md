---
titre: Inverse à partir d’une relation polynomiale
type: application
notion: Matrice inverse
difficulte: Moyen
ordre: 6

enonce: |
  Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.

  1. Calculer $A^2$, puis vérifier que $A^2 - 4A + 3I_2 = 0$.
  2. En déduire que $A$ est inversible et exprimer $A^{-1}$ en fonction de $A$ et $I_2$. Donner $A^{-1}$.
  3. Retrouver ce résultat avec le déterminant.
  4. Exprimer $A^3$ en fonction de $A$ et $I_2$, puis calculer $A^3$.

indices:
  - |
    Écris $A^2 - 4A = -3I_2$, puis factorise le membre de gauche par $A$.
  - |
    Pour $A^3$, multiplie la relation $A^2 = 4A - 3I_2$ par $A$, puis remplace à nouveau $A^2$.

correction: |
  > **1. Démarche.** Calcul direct.

  **Étape 1 : carré.**

  $$
  A^2 = \begin{pmatrix} 4 + 1 & 2 + 2 \\ 2 + 2 & 1 + 4 \end{pmatrix} = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}.
  $$

  **Étape 2 : relation.**

  $$
  \begin{aligned}
  A^2 - 4A + 3I_2 &= \begin{pmatrix} 5 - 8 + 3 & 4 - 4 + 0 \\ 4 - 4 + 0 & 5 - 8 + 3 \end{pmatrix} \\
  &= \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.
  \end{aligned}
  $$

  > **2. Démarche.** On isole $I_2$ et on factorise par $A$ pour obtenir $A \times B = I_2$.

  **Étape 1 : faire apparaître $A \times \cdots = I_2$.**

  $$
  \begin{aligned}
  & A^2 - 4A + 3I_2 = 0 \\
  \iff\ & 4A - A^2 = 3I_2 \\
  \iff\ & A(4I_2 - A) = 3I_2 \\
  \iff\ & A \times \frac{1}{3}(4I_2 - A) = I_2.
  \end{aligned}
  $$

  **Étape 2 : inverse.** $A$ est donc inversible, et son inverse est $\dfrac{1}{3}(4I_2 - A)$ :

  $$
  \begin{aligned}
  A^{-1} &= \frac{1}{3}\begin{pmatrix} 4 - 2 & 0 - 1 \\ 0 - 1 & 4 - 2 \end{pmatrix} \\
  &= \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}.
  \end{aligned}
  $$

  > **3. Démarche.** On applique la formule de l’inverse d’une matrice $2 \times 2$.

  **Étape 1 : déterminant.** $\det(A) = 2 \times 2 - 1 \times 1 = 3 \neq 0$ : $A$ est inversible.

  **Étape 2 : formule de l’inverse.** On échange les coefficients de la diagonale, on change le signe des deux autres, puis on divise par le déterminant :

  $$
  A^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}.
  $$

  **Conclusion.** On retrouve le résultat de la question 2.

  > **4. Démarche.** On multiplie la relation par $A$ et on réduit.

  **Étape 1 : expression.** La relation donne $A^2 = 4A - 3I_2$. On l’utilise deux fois :

  $$
  \begin{aligned}
  A^3 &= A \times A^2 \\
  &= A(4A - 3I_2) \\
  &= 4A^2 - 3A \\
  &= 4(4A - 3I_2) - 3A \\
  &= 13A - 12I_2.
  \end{aligned}
  $$

  **Étape 2 : calcul.**

  $$
  A^3 = \begin{pmatrix} 26 - 12 & 13 \\ 13 & 26 - 12 \end{pmatrix} = \begin{pmatrix} 14 & 13 \\ 13 & 14 \end{pmatrix}.
  $$

  *Vérification :* $A^2 A = \begin{pmatrix} 10 + 4 & 5 + 8 \\ 8 + 5 & 4 + 10 \end{pmatrix} = \begin{pmatrix} 14 & 13 \\ 13 & 14 \end{pmatrix}$.

  **À retenir.** Une relation du type $A^2 + aA + bI_n = 0$ avec $b \neq 0$ donne l’inverse de $A$ en factorisant par $A$. Elle permet aussi d’exprimer toutes les puissances de $A$ en fonction de $A$ et $I_n$.
---
