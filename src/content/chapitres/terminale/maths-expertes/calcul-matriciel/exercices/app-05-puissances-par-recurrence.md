---
titre: Puissances d’une matrice par récurrence
type: application
notion: Puissances d’une matrice
difficulte: Moyen
ordre: 5

enonce: |
  1. Soit $D = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}$. Donner $D^n$ pour tout entier naturel $n$, puis $D^{10}$.
  2. Soit $T = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$.
     - **a.** Calculer $T^2$ et $T^3$.
     - **b.** Conjecturer l’expression de $T^n$ pour tout entier naturel $n$, puis la démontrer par récurrence.
  3. Soit $K = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. Montrer par récurrence que, pour tout entier naturel $n$, $K^n = \begin{pmatrix} 2^n & n2^{n-1} \\ 0 & 2^n \end{pmatrix}$ (pour $n = 0$, on lit $n2^{n-1} = 0$).

indices:
  - |
    Une matrice diagonale s’élève à la puissance $n$ coefficient par coefficient sur la diagonale.
  - |
    Pour l’hérédité, écris $T^{n+1} = T^n \times T$ en utilisant l’hypothèse de récurrence. Pour $K$, le coefficient en haut à droite de $K^{n+1}$ vaut $2^n \times 1 + n2^{n-1} \times 2$.

correction: |
  > **1. Démarche.** Puissance d’une matrice diagonale.

  Pour une matrice diagonale, on élève chaque coefficient de la diagonale à la puissance $n$ :

  $$
  D^n = \begin{pmatrix} 2^n & 0 \\ 0 & (-1)^n \end{pmatrix}.
  $$

  Pour $n = 10$, $2^{10} = 1\,024$ et $(-1)^{10} = 1$ :

  $$
  D^{10} = \begin{pmatrix} 1\,024 & 0 \\ 0 & 1 \end{pmatrix}.
  $$

  > **2.a. Démarche.** Calcul direct.

  $$
  \begin{aligned}
  T^2 &= \begin{pmatrix} 1 & 3 \\
  0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\
  0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3 + 3 \\
  0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 6 \\
  0 & 1 \end{pmatrix} \\
  T^3 &= T^2 T \\
  &= \begin{pmatrix} 1 & 6 \\
  0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\
  0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 9 \\
  0 & 1 \end{pmatrix}
  \end{aligned}
  $$

  > **2.b. Démarche.** On conjecture à partir des premiers calculs, puis récurrence.

  **Étape 1 : conjecture.** Le coefficient en haut à droite prend les valeurs $3$, $6$, $9$. On conjecture que $T^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$.

  **Étape 2 : initialisation.** Pour $n = 0$, $T^0 = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : la formule est vraie.

  **Étape 3 : hérédité.** On suppose la formule vraie pour un certain entier $n$ :

  $$
  \begin{aligned}
  T^{n+1} &= T^n T \\
  &= \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix} \\
  &= \begin{pmatrix} 1 & 3 + 3n \\ 0 & 1 \end{pmatrix} \\
  &= \begin{pmatrix} 1 & 3(n + 1) \\ 0 & 1 \end{pmatrix}.
  \end{aligned}
  $$

  La formule est vraie au rang $n + 1$.

  **Conclusion.** Pour tout entier naturel $n$, $T^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$.

  > **3. Démarche.** Récurrence, en calculant soigneusement le coefficient en haut à droite.

  **Étape 1 : initialisation.** Pour $n = 0$, $K^0 = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, et la formule donne bien $2^0 = 1$ sur la diagonale et $0$ ailleurs.

  **Étape 2 : hérédité.** On suppose la formule vraie pour un certain entier $n$. Le coefficient en haut à droite de $K^n K$ est $2^n \times 1 + n2^{n-1} \times 2 = 2^n + n2^n$ :

  $$
  \begin{aligned}
  K^{n+1} &= \begin{pmatrix} 2^n & n2^{n-1} \\ 0 & 2^n \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix} \\
  &= \begin{pmatrix} 2^{n+1} & 2^n + n2^n \\ 0 & 2^{n+1} \end{pmatrix} \\
  &= \begin{pmatrix} 2^{n+1} & (n + 1)2^n \\ 0 & 2^{n+1} \end{pmatrix}.
  \end{aligned}
  $$

  C’est la formule au rang $n + 1$.

  **Conclusion.** La formule est vraie pour tout entier naturel $n$.

  *Exemple :* $K^3 = \begin{pmatrix} 8 & 3 \times 4 \\ 0 & 8 \end{pmatrix} = \begin{pmatrix} 8 & 12 \\ 0 & 8 \end{pmatrix}$.

  **À retenir.** Pour obtenir $A^n$, on calcule les premières puissances, on conjecture, puis on démontre par récurrence en écrivant $A^{n+1} = A^n A$.
---
