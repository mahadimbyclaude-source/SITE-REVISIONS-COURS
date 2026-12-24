---
titre: Vocabulaire et coefficients d’une matrice
type: application
notion: Matrices
difficulte: Facile
ordre: 1

enonce: |
  1. Écrire la matrice $A = \left(a_{ij}\right)$ de taille $3 \times 2$ telle que $a_{ij} = 2i - j$.
  2. Écrire la matrice carrée $B = \left(b_{ij}\right)$ d’ordre $3$ telle que $b_{ij} = ij$ si $i < j$, $b_{ii} = 1$, et $b_{ij} = 0$ si $i > j$. Quelle est la nature de $B$ ?
  3. Déterminer les réels $x$ et $y$ tels que
     $$
     \begin{pmatrix} x + y & 3 \\ 1 & x - y \end{pmatrix} = \begin{pmatrix} 7 & 3 \\ 1 & 1 \end{pmatrix}.
     $$
  4. Parmi les matrices suivantes, lesquelles sont diagonales ? triangulaires supérieures ? Laquelle est $I_2$ ?
     $$
     C = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}, \quad D = \begin{pmatrix} 1 & 4 \\ 0 & 3 \end{pmatrix}, \quad E = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad F = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}.
     $$

indices:
  - |
    $i$ est le numéro de ligne, $j$ celui de colonne. Par exemple $a_{21} = 2 \times 2 - 1 = 3$.
  - |
    Deux matrices sont égales si leurs coefficients sont égaux place par place : on obtient un système en $x$ et $y$.

correction: |
  > **1. Démarche.** On calcule chaque coefficient avec la formule, ligne par ligne ($i$ de $1$ à $3$, $j$ de $1$ à $2$).

  **Étape 1 : taille.** $A$ a $3$ lignes ($i = 1$, $2$, $3$) et $2$ colonnes ($j = 1$, $2$).

  **Étape 2 : coefficients.** On calcule $a_{ij} = 2i - j$ :

  | | $j = 1$ | $j = 2$ |
  | --- | --- | --- |
  | $i = 1$ | $2 - 1 = 1$ | $2 - 2 = 0$ |
  | $i = 2$ | $4 - 1 = 3$ | $4 - 2 = 2$ |
  | $i = 3$ | $6 - 1 = 5$ | $6 - 2 = 4$ |

  **Conclusion.**

  $$
  A = \begin{pmatrix} 1 & 0 \\ 3 & 2 \\ 5 & 4 \end{pmatrix}.
  $$

  > **2. Démarche.** On remplit la diagonale ($i = j$), puis le dessus ($i < j$) et le dessous ($i > j$).

  **Étape 1 : diagonale.** $b_{11} = b_{22} = b_{33} = 1$.

  **Étape 2 : au-dessus de la diagonale ($i < j$).** $b_{12} = 1 \times 2 = 2$, $b_{13} = 1 \times 3 = 3$ et $b_{23} = 2 \times 3 = 6$.

  **Étape 3 : au-dessous de la diagonale ($i > j$).** Tous les coefficients sont nuls.

  $$
  B = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 6 \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  **Conclusion.** Tous les coefficients sous la diagonale sont nuls : $B$ est triangulaire supérieure.

  > **3. Démarche.** On identifie les coefficients place par place.

  **Étape 1 : identification.** Deux matrices sont égales si et seulement si leurs coefficients sont égaux place par place. Les coefficients $3$ et $1$ sont déjà égaux. Il reste deux équations.

  **Étape 2 : résolution.** On remplace la seconde équation par la somme des deux :

  $$
  \begin{aligned}
  & \begin{cases} x + y = 7 \\ x - y = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x + y = 7 \\ 2x = 8 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 3 \\ x = 4 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $x = 4$ et $y = 3$.

  > **4. Démarche.** On regarde où sont les coefficients non nuls.

  | Matrice | Diagonale ? | Triangulaire supérieure ? | Raison |
  | --- | --- | --- | --- |
  | $C$ | oui | oui | rien hors de la diagonale |
  | $D$ | non | oui | $4$ est au-dessus de la diagonale |
  | $E$ | oui | oui | rien hors de la diagonale |
  | $F$ | non | non | $1$ est au-dessous de la diagonale |

  **Conclusion.** $C$ et $E$ sont diagonales ; $C$, $D$ et $E$ sont triangulaires supérieures ; $E = I_2$, car sa diagonale ne contient que des $1$.

  **À retenir.** Dans $a_{ij}$, le premier indice repère la ligne et le second la colonne. Deux matrices de même taille sont égales si et seulement si tous leurs coefficients correspondants sont égaux.
---
