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

  - $\det(A) = 6 - 5 = 1$ : $A$ est inversible et $A^{-1} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$. Contrôle : $AA^{-1} = \begin{pmatrix} 6 - 5 & -15 + 15 \\ 2 - 2 & -5 + 6 \end{pmatrix} = I_2$.
  - $\det(B) = 6 + 4 = 10$ : $B$ est inversible et $B^{-1} = \dfrac{1}{10}\begin{pmatrix} 3 & 1 \\ -4 & 2 \end{pmatrix} = \begin{pmatrix} 0,3 & 0,1 \\ -0,4 & 0,2 \end{pmatrix}$.
  - $\det(C) = 36 - 36 = 0$ : $C$ n’est pas inversible. (Ses colonnes sont proportionnelles : la deuxième vaut $\dfrac{2}{3}$ de la première.)
  - $\det(D) = 4 - 6 = -2$ : $D$ est inversible et $D^{-1} = -\dfrac{1}{2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ 1,5 & -0,5 \end{pmatrix}$.

  > **Démarche pour M.** $M$ n’est pas inversible si et seulement si son déterminant est nul.

  $\det(M) = m(m - 3) - 4 = m^2 - 3m - 4 = (m + 1)(m - 4)$. Il est nul pour $m = -1$ ou $m = 4$.

  Conclusion : $A$, $B$, $D$ sont inversibles, d’inverses respectifs $\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$, $\dfrac{1}{10}\begin{pmatrix} 3 & 1 \\ -4 & 2 \end{pmatrix}$, $\begin{pmatrix} -2 & 1 \\ 1,5 & -0,5 \end{pmatrix}$ ; $C$ ne l’est pas ; $M$ n’est pas inversible exactement pour $m = -1$ et $m = 4$.

  **À retenir.** Une matrice $2 \times 2$ est inversible si et seulement si son déterminant $ad - bc$ est non nul. On contrôle toujours un inverse en calculant un produit.
---
