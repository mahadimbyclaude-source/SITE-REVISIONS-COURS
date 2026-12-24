---
titre: Inverser des matrices carrées d’ordre 2
type: application
notion: Matrice inverse
difficulte: Facile
ordre: 7

enonce: |
  Pour chacune des matrices suivantes, calculer le déterminant, dire si elle est inversible et, le cas échéant, donner son inverse.
  $$
  A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}, \quad B = \begin{pmatrix} 2 & -1 \\ 4 & 3 \end{pmatrix}, \quad C = \begin{pmatrix} 6 & 4 \\ 9 & 6 \end{pmatrix}, \quad D = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}.
  $$

  Pour finir, déterminer les réels $m$ pour lesquels $M = \begin{pmatrix} m & 2 \\ 2 & m - 3 \end{pmatrix}$ n’est pas inversible.

indices:
  - |
    Pour $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, le déterminant est $ad - bc$ ; s’il est non nul, l’inverse est $\dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
  - |
    Pour $M$, résous l’équation du second degré $m(m - 3) - 4 = 0$.

correction: |
  > **Démarche.** Pour chaque matrice : déterminant, puis formule de l’inverse (échanger $a$ et $d$, changer le signe de $b$ et $c$, diviser par le déterminant). On vérifie un produit pour contrôler.

  **Matrice $A$.** $\det(A) = 3 \times 2 - 5 \times 1 = 1 \neq 0$ : $A$ est inversible.

  $$
  A^{-1} = \frac{1}{1}\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}.
  $$

  *Vérification :* $AA^{-1} = \begin{pmatrix} 6 - 5 & -15 + 15 \\ 2 - 2 & -5 + 6 \end{pmatrix} = I_2$.

  **Matrice $B$.** $\det(B) = 2 \times 3 - (-1) \times 4 = 10 \neq 0$ : $B$ est inversible.

  $$
  B^{-1} = \frac{1}{10}\begin{pmatrix} 3 & 1 \\ -4 & 2 \end{pmatrix} = \begin{pmatrix} 0{,}3 & 0{,}1 \\ -0{,}4 & 0{,}2 \end{pmatrix}.
  $$

  **Matrice $C$.** $\det(C) = 6 \times 6 - 4 \times 9 = 36 - 36 = 0$ : $C$ n’est pas inversible.

  *Remarque :* ses colonnes sont proportionnelles, car la deuxième est égale à $\dfrac{2}{3}$ de la première.

  **Matrice $D$.** $\det(D) = 1 \times 4 - 2 \times 3 = -2 \neq 0$ : $D$ est inversible.

  $$
  D^{-1} = -\frac{1}{2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ 1{,}5 & -0{,}5 \end{pmatrix}.
  $$

  > **Démarche pour M.** $M$ n’est pas inversible si et seulement si son déterminant est nul.

  **Étape 1 : déterminant.**

  $$
  \begin{aligned}
  \det(M) &= m(m - 3) - 2 \times 2 \\
  &= m^2 - 3m - 4 \\
  &= (m + 1)(m - 4).
  \end{aligned}
  $$

  **Étape 2 : produit nul.** $m + 1 = 0$ ou $m - 4 = 0$.

  **Conclusion.** $M$ n’est pas inversible si et seulement si $m = -1$ ou $m = 4$.

  **À retenir.** Une matrice $2 \times 2$ est inversible si et seulement si son déterminant $ad - bc$ est non nul. On contrôle toujours un inverse en calculant un produit.
---
