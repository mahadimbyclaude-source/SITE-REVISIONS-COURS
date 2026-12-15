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

  Ligne $1$ : $2 - 1 = 1$, $2 - 2 = 0$. Ligne $2$ : $4 - 1 = 3$, $4 - 2 = 2$. Ligne $3$ : $6 - 1 = 5$, $6 - 2 = 4$.

  $$
  A = \begin{pmatrix} 1 & 0 \\ 3 & 2 \\ 5 & 4 \end{pmatrix}.
  $$

  > **2. Démarche.** On remplit la diagonale ($i = j$), puis le dessus ($i < j$) et le dessous ($i > j$).

  $$
  B = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 6 \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  Tous les coefficients sous la diagonale sont nuls : $B$ est triangulaire supérieure.

  > **3. Démarche.** On identifie les coefficients place par place.

  L’égalité équivaut à $x + y = 7$ et $x - y = 1$ (les autres coefficients sont déjà égaux). En additionnant, $2x = 8$, donc $x = 4$ et $y = 3$.

  > **4. Démarche.** On regarde où sont les coefficients non nuls.

  $C$ et $E$ sont diagonales (et donc aussi triangulaires supérieures). $D$ est triangulaire supérieure, mais pas diagonale (coefficient $4$). $F$ n’est ni l’une ni l’autre (coefficient $1$ sous la diagonale). $E = I_2$.

  Conclusion : $A$ a pour lignes $(1, 0)$, $(3, 2)$, $(5, 4)$ ; $B$ est triangulaire supérieure ; $x = 4$ et $y = 3$ ; $C$, $E$ sont diagonales, $C$, $D$, $E$ triangulaires supérieures, et $E = I_2$.

  **À retenir.** Dans $a_{ij}$, le premier indice repère la ligne et le second la colonne. Deux matrices de même taille sont égales si et seulement si tous leurs coefficients correspondants sont égaux.
---
