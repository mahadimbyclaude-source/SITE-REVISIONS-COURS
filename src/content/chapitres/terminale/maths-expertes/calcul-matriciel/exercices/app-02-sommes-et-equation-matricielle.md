---
titre: Sommes et équation matricielle
type: application
notion: Somme et multiplication par un réel
difficulte: Facile
ordre: 2

enonce: |
  On considère les matrices
  $$
  A = \begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix} \quad \text{et} \quad B = \begin{pmatrix} 1 & 4 \\ -2 & 1 \end{pmatrix}.
  $$

  1. Calculer $A + B$, $2A - 3B$ et $-\dfrac{1}{2}B$.
  2. Déterminer la matrice $X$ telle que $2X + A = B$.
  3. Peut-on calculer $A + C$ avec $C = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{pmatrix}$ ?

indices:
  - |
    On calcule coefficient par coefficient.
  - |
    On résout $2X + A = B$ comme une équation numérique : $2X = B - A$, puis on multiplie par $\dfrac{1}{2}$.

correction: |
  > **1. Démarche.** Somme et multiplication par un réel se font coefficient par coefficient.

  **Somme $A + B$.** On additionne les coefficients place par place :

  $$
  A + B = \begin{pmatrix} 2 + 1 & -1 + 4 \\ 0 - 2 & 3 + 1 \end{pmatrix} = \begin{pmatrix} 3 & 3 \\ -2 & 4 \end{pmatrix}.
  $$

  **Combinaison $2A - 3B$.** On multiplie d’abord chaque matrice par son réel :

  $$
  \begin{aligned}
  2A - 3B &= \begin{pmatrix} 4 & -2 \\ 0 & 6 \end{pmatrix} - \begin{pmatrix} 3 & 12 \\ -6 & 3 \end{pmatrix} \\
  &= \begin{pmatrix} 1 & -14 \\ 6 & 3 \end{pmatrix}.
  \end{aligned}
  $$

  **Produit par $-\dfrac{1}{2}$.** On multiplie chaque coefficient de $B$ par $-0{,}5$ :

  $$
  -\frac{1}{2}B = \begin{pmatrix} -0{,}5 & -2 \\ 1 & -0{,}5 \end{pmatrix}.
  $$

  > **2. Démarche.** On isole $X$ avec les règles de calcul usuelles, valables pour la somme et la multiplication par un réel.

  **Étape 1 : isoler $X$.**

  $$
  \begin{aligned}
  2X + A = B &\iff 2X = B - A \\
  &\iff X = \frac{1}{2}(B - A).
  \end{aligned}
  $$

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  B - A &= \begin{pmatrix} 1 - 2 & 4 + 1 \\ -2 - 0 & 1 - 3 \end{pmatrix} = \begin{pmatrix} -1 & 5 \\ -2 & -2 \end{pmatrix} \\
  X &= \begin{pmatrix} -0{,}5 & 2{,}5 \\ -1 & -1 \end{pmatrix}
  \end{aligned}
  $$

  *Vérification :* $2X + A = \begin{pmatrix} -1 & 5 \\ -2 & -2 \end{pmatrix} + \begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 1 & 4 \\ -2 & 1 \end{pmatrix} = B$.

  > **3. Démarche.** On compare les tailles.

  $A$ est de taille $2 \times 2$, alors que $C$ est de taille $2 \times 3$.

  **Conclusion.** Les deux matrices n’ont pas la même taille : on ne peut pas calculer $A + C$.

  **À retenir.** On ne peut additionner que des matrices de même taille. Les équations du type $kX + A = B$ se résolvent comme des équations du premier degré.
---
