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

  **Calcul de $U_1$.** $U_0$ est nulle, donc $AU_0$ aussi :

  $$
  U_1 = AU_0 + B = \begin{pmatrix} 3 \\ 3 \end{pmatrix}.
  $$

  **Calcul de $U_2$.**

  $$
  \begin{aligned}
  U_2 &= AU_1 + B \\
  &= \begin{pmatrix} 0{,}2 \times 3 + 0{,}4 \times 3 + 3 \\ 0{,}4 \times 3 + 0{,}2 \times 3 + 3 \end{pmatrix} \\
  &= \begin{pmatrix} 4{,}8 \\ 4{,}8 \end{pmatrix}.
  \end{aligned}
  $$

  > **2. Démarche.** On écrit $C = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$ et on résout le système.

  **Étape 1 : système.** On pose $C = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$. L’égalité $C = AC + B$ s’écrit :

  $$
  \begin{aligned}
  & \begin{cases} c_1 = 0{,}2c_1 + 0{,}4c_2 + 3 \\ c_2 = 0{,}4c_1 + 0{,}2c_2 + 3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 0{,}8c_1 - 0{,}4c_2 = 3 \\ -0{,}4c_1 + 0{,}8c_2 = 3 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : résolution.** On remplace la seconde équation par $L_1 - L_2$ :

  $$
  \begin{aligned}
  & \begin{cases} 0{,}8c_1 - 0{,}4c_2 = 3 \\ 1{,}2c_1 - 1{,}2c_2 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 0{,}4c_1 = 3 \\ c_2 = c_1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} c_1 = 7{,}5 \\ c_2 = 7{,}5 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $C = \begin{pmatrix} 7{,}5 \\ 7{,}5 \end{pmatrix}$.

  *Vérification :* $0{,}2 \times 7{,}5 + 0{,}4 \times 7{,}5 + 3 = 1{,}5 + 3 + 3 = 7{,}5$.

  > **3. Démarche.** On soustrait membre à membre les égalités $U_{n+1} = AU_n + B$ et $C = AC + B$.

  **Étape 1 : relation.** On remplace $U_{n+1}$ par $AU_n + B$ et $C$ par $AC + B$ :

  $$
  \begin{aligned}
  V_{n+1} &= U_{n+1} - C \\
  &= (AU_n + B) - (AC + B) \\
  &= AU_n - AC \\
  &= A(U_n - C) \\
  &= AV_n.
  \end{aligned}
  $$

  **Étape 2 : récurrence.** Pour $n = 0$, $A^0V_0 = I_2V_0 = V_0$ : la formule est vraie. Si $V_n = A^nV_0$, alors $V_{n+1} = AV_n = A \times A^nV_0 = A^{n+1}V_0$.

  **Conclusion.** Pour tout entier naturel $n$, $V_n = A^nV_0$.

  > **4. Démarche.** $V_0 = U_0 - C = -C$ ; on calcule $A^nV_0$, puis $U_n = V_n + C$.

  **Étape 1 : $V_0$.** $V_0 = U_0 - C = \begin{pmatrix} -7{,}5 \\ -7{,}5 \end{pmatrix}$.

  **Étape 2 : calcul de $V_n$.** Les deux coefficients de $V_0$ sont égaux : chaque coefficient de $A^nV_0$ est la somme d’une ligne de $A^n$, multipliée par $-7{,}5$. Or la somme d’une ligne de $A^n$ est :

  $$
  \frac{1}{2}\Big(0{,}6^n + (-0{,}2)^n + 0{,}6^n - (-0{,}2)^n\Big) = 0{,}6^n.
  $$

  Donc $V_n = \begin{pmatrix} -7{,}5 \times 0{,}6^n \\ -7{,}5 \times 0{,}6^n \end{pmatrix}$.

  **Étape 3 : calcul de $U_n$.** $U_n = V_n + C$ :

  $$
  U_n = \begin{pmatrix} 7{,}5 - 7{,}5 \times 0{,}6^n \\ 7{,}5 - 7{,}5 \times 0{,}6^n \end{pmatrix}.
  $$

  *Vérification :* pour $n = 1$, $7{,}5 - 4{,}5 = 3$ ; pour $n = 2$, $7{,}5 - 2{,}7 = 4{,}8$.

  **Étape 4 : limite.** $0 < 0{,}6 < 1$, donc $0{,}6^n$ tend vers $0$.

  **Conclusion.** Les deux coefficients de $U_n$ tendent vers $7{,}5$ : $U_n$ tend vers $C$.

  **À retenir.** Pour une suite $U_{n+1} = AU_n + B$, on cherche l’état stable $C = AC + B$ ; la suite $V_n = U_n - C$ vérifie $V_{n+1} = AV_n$, donc $U_n = A^n(U_0 - C) + C$.
---
