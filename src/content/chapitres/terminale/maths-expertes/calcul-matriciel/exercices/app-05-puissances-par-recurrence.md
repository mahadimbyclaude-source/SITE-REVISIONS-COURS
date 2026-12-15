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

  $D^n = \begin{pmatrix} 2^n & 0 \\ 0 & (-1)^n \end{pmatrix}$, donc $D^{10} = \begin{pmatrix} 1024 & 0 \\ 0 & 1 \end{pmatrix}$.

  > **2.a. Démarche.** Calcul direct.

  $T^2 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$ et $T^3 = T^2 T = \begin{pmatrix} 1 & 9 \\ 0 & 1 \end{pmatrix}$.

  > **2.b. Démarche.** On conjecture à partir des premiers calculs, puis récurrence.

  Conjecture : $T^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$.

  *Initialisation.* $T^0 = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : la formule est vraie pour $n = 0$.

  *Hérédité.* Supposons la formule vraie au rang $n$. Alors

  $$
  T^{n+1} = T^n T = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3 + 3n \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3(n + 1) \\ 0 & 1 \end{pmatrix}.
  $$

  *Conclusion.* Pour tout entier naturel $n$, $T^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$.

  > **3. Démarche.** Récurrence, en calculant soigneusement le coefficient en haut à droite.

  *Initialisation.* $K^0 = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, qui correspond à la formule pour $n = 0$.

  *Hérédité.* Si $K^n = \begin{pmatrix} 2^n & n2^{n-1} \\ 0 & 2^n \end{pmatrix}$, alors

  $$
  K^{n+1} = K^n K = \begin{pmatrix} 2^{n+1} & 2^n + n2^{n} \\ 0 & 2^{n+1} \end{pmatrix} = \begin{pmatrix} 2^{n+1} & (n + 1)2^{n} \\ 0 & 2^{n+1} \end{pmatrix},
  $$

  ce qui est la formule au rang $n + 1$.

  *Conclusion.* La formule est vraie pour tout entier naturel $n$. Par exemple $K^3 = \begin{pmatrix} 8 & 12 \\ 0 & 8 \end{pmatrix}$.

  Conclusion : $D^n = \begin{pmatrix} 2^n & 0 \\ 0 & (-1)^n \end{pmatrix}$, $T^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$ et $K^n = \begin{pmatrix} 2^n & n2^{n-1} \\ 0 & 2^n \end{pmatrix}$.

  **À retenir.** Pour obtenir $A^n$, on calcule les premières puissances, on conjecture, puis on démontre par récurrence en écrivant $A^{n+1} = A^n A$.
---
