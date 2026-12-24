---
titre: Puissances d’une matrice à l’aide d’une matrice diagonale
type: application
notion: Puissances d’une matrice
difficulte: Moyen
ordre: 10

enonce: |
  On considère
  $$
  A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}, \quad P = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}, \quad D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}.
  $$

  1. Montrer que $P$ est inversible et calculer $P^{-1}$.
  2. Vérifier que $A = PDP^{-1}$.
  3. Démontrer par récurrence que, pour tout entier naturel $n$, $A^n = PD^nP^{-1}$.
  4. En déduire les coefficients de $A^n$ en fonction de $n$. Contrôler avec $n = 1$.

indices:
  - |
    $\det(P) = 1 - 2 = -1$. Pour la question 2, calcule d’abord $PD$, puis $(PD)P^{-1}$.
  - |
    Hérédité : $A^{n+1} = A^n A = PD^nP^{-1}PDP^{-1}$, et $P^{-1}P = I_2$.

correction: |
  > **1. Démarche.** Déterminant puis formule de l’inverse.

  **Étape 1 : déterminant.** $\det(P) = 1 \times 1 - 2 \times 1 = -1 \neq 0$ : $P$ est inversible.

  **Étape 2 : inverse.**

  $$
  P^{-1} = \frac{1}{-1}\begin{pmatrix} 1 & -2 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}.
  $$

  > **2. Démarche.** On calcule le produit en deux étapes.

  **Étape 1 : produit $PD$.**

  $$
  PD = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 2 & 6 \\ 2 & 3 \end{pmatrix}.
  $$

  **Étape 2 : produit par $P^{-1}$.**

  $$
  \begin{aligned}
  PDP^{-1} &= \begin{pmatrix} 2 & 6 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix} \\
  &= \begin{pmatrix} -2 + 6 & 4 - 6 \\ -2 + 3 & 4 - 3 \end{pmatrix} \\
  &= \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** $PDP^{-1} = A$.

  > **3. Démarche.** Récurrence ; le cœur est la simplification $P^{-1}P = I_2$.

  **Étape 1 : initialisation.** Pour $n = 0$, $PD^0P^{-1} = PI_2P^{-1} = PP^{-1} = I_2 = A^0$ : l’égalité est vraie.

  **Étape 2 : hérédité.** On suppose que $A^n = PD^nP^{-1}$ pour un certain entier $n$ :

  $$
  \begin{aligned}
  A^{n+1} &= A^n A \\
  &= PD^nP^{-1} \times PDP^{-1} \\
  &= PD^n\left(P^{-1}P\right)DP^{-1} \\
  &= PD^nI_2DP^{-1} \\
  &= PD^{n+1}P^{-1}.
  \end{aligned}
  $$

  L’égalité est vraie au rang $n + 1$.

  **Conclusion.** Pour tout entier naturel $n$, $A^n = PD^nP^{-1}$.

  > **4. Démarche.** $D^n$ est diagonale ; on effectue les deux produits.

  **Étape 1 : puissance de $D$.** $D$ est diagonale : $D^n = \begin{pmatrix} 2^n & 0 \\ 0 & 3^n \end{pmatrix}$.

  **Étape 2 : produit $PD^n$.**

  $$
  PD^n = \begin{pmatrix} 2^n & 2 \times 3^n \\ 2^n & 3^n \end{pmatrix}.
  $$

  **Étape 3 : produit par $P^{-1}$.** On utilise $2 \times 2^n = 2^{n+1}$ :

  $$
  A^n = \begin{pmatrix} -2^n + 2 \times 3^n & 2^{n+1} - 2 \times 3^n \\ -2^n + 3^n & 2^{n+1} - 3^n \end{pmatrix}.
  $$

  *Vérification :* pour $n = 1$, on obtient $\begin{pmatrix} -2 + 6 & 4 - 6 \\ -2 + 3 & 4 - 3 \end{pmatrix} = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix} = A$.

  **À retenir.** Si $A = PDP^{-1}$ avec $D$ diagonale, alors $A^n = PD^nP^{-1}$ : les produits intermédiaires $P^{-1}P$ se simplifient, et $D^n$ se calcule directement.
---
