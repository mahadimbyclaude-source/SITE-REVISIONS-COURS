---
titre: Une suite de matrices colonnes
type: application
notion: Suites de matrices colonnes
difficulte: Moyen
ordre: 10

enonce: |
  On considère les matrices $A = \begin{pmatrix} 0,2 & 0,4 \\ 0,4 & 0,2 \end{pmatrix}$ et $B = \begin{pmatrix} 3 \\ 3 \end{pmatrix}$, et la suite de matrices colonnes $(U_n)$ définie par $U_0 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ et $U_{n+1} = AU_n + B$.

  1. Calculer $U_1$ et $U_2$.
  2. Déterminer la matrice colonne $C$ telle que $C = AC + B$.
  3. On pose $V_n = U_n - C$. Montrer que $V_{n+1} = AV_n$, puis que $V_n = A^nV_0$.
  4. On admet que, pour tout entier naturel $n$, $A^n = \dfrac{1}{2}\begin{pmatrix} 0,6^n + (-0,2)^n & 0,6^n - (-0,2)^n \\ 0,6^n - (-0,2)^n & 0,6^n + (-0,2)^n \end{pmatrix}$. En déduire $U_n$ en fonction de $n$, puis la limite de chaque coefficient de $U_n$.

indices:
  - |
    $C = \begin{pmatrix} c \\ c \end{pmatrix}$ par symétrie : on obtient $c = 0,6c + 3$. Sinon, résous le système $(I_2 - A)C = B$.
  - |
    $V_0 = -C$. Le produit de $A^n$ par une colonne dont les deux coefficients sont égaux fait apparaître la somme des coefficients d’une ligne.

correction: |
  > **1. Démarche.** On applique la relation de récurrence.

  $U_1 = A \times 0 + B = \begin{pmatrix} 3 \\ 3 \end{pmatrix}$, puis $U_2 = AU_1 + B = \begin{pmatrix} 0,6 + 1,2 + 3 \\ 1,2 + 0,6 + 3 \end{pmatrix} = \begin{pmatrix} 4,8 \\ 4,8 \end{pmatrix}$.

  > **2. Démarche.** On écrit $C = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$ et on résout le système.

  $C = AC + B$ équivaut à un système. On remplace la deuxième équation par sa différence avec la première ($L_2 \leftarrow L_1 - L_2$) :

  $$
  \begin{cases} c_1 = 0{,}2c_1 + 0{,}4c_2 + 3 \\ c_2 = 0{,}4c_1 + 0{,}2c_2 + 3 \end{cases}
  \iff
  \begin{cases} 0{,}8c_1 - 0{,}4c_2 = 3 \\ -0{,}4c_1 + 0{,}8c_2 = 3 \end{cases}
  \iff
  \begin{cases} 0{,}8c_1 - 0{,}4c_2 = 3 \\ 1{,}2c_1 - 1{,}2c_2 = 0 \end{cases}
  \iff
  \begin{cases} 0{,}4c_1 = 3 \\ c_2 = c_1 \end{cases}
  $$

  Donc $c_1 = c_2 = c$ avec $c = 7,5$.

  $$
  C = \begin{pmatrix} 7,5 \\ 7,5 \end{pmatrix}.
  $$

  > **3. Démarche.** On soustrait membre à membre les égalités $U_{n+1} = AU_n + B$ et $C = AC + B$.

  $V_{n+1} = U_{n+1} - C = AU_n + B - AC - B = A(U_n - C) = AV_n$. Par une récurrence immédiate (comme pour une suite géométrique), $V_n = A^nV_0$.

  > **4. Démarche.** $V_0 = U_0 - C = -C$ ; on calcule $A^nV_0$, puis $U_n = V_n + C$.

  Chaque ligne de $A^n$ a pour somme $\dfrac{1}{2} \times 2 \times 0,6^n = 0,6^n$. Comme $V_0 = \begin{pmatrix} -7,5 \\ -7,5 \end{pmatrix}$, on obtient $V_n = \begin{pmatrix} -7,5 \times 0,6^n \\ -7,5 \times 0,6^n \end{pmatrix}$, donc

  $$
  U_n = \begin{pmatrix} 7,5 - 7,5 \times 0,6^n \\ 7,5 - 7,5 \times 0,6^n \end{pmatrix}.
  $$

  Contrôle : pour $n = 1$, $7,5 - 4,5 = 3$ ; pour $n = 2$, $7,5 - 2,7 = 4,8$.

  Comme $0 < 0,6 < 1$, $0,6^n$ tend vers $0$ : les deux coefficients de $U_n$ tendent vers $7,5$, c’est-à-dire $U_n$ tend vers $C$.

  Conclusion : $C = \begin{pmatrix} 7,5 \\ 7,5 \end{pmatrix}$, $U_n = \begin{pmatrix} 7,5(1 - 0,6^n) \\ 7,5(1 - 0,6^n) \end{pmatrix}$, et $U_n$ tend vers $C$.

  **À retenir.** Pour une suite $U_{n+1} = AU_n + B$, on cherche l’état stable $C = AC + B$ ; la suite $V_n = U_n - C$ vérifie $V_{n+1} = AV_n$, donc $U_n = A^n(U_0 - C) + C$.
---
