---
titre: Matrice nilpotente et trace
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - calcul-matriciel
ordre: 4

enonce: |
  **Partie A. Une matrice nilpotente.**

  On considère
  $$
  N = \begin{pmatrix} 0 & 2 & 3 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix} \quad \text{et} \quad A = I_3 + N.
  $$

  1. Calculer $N^2$ et $N^3$. En déduire $N^k$ pour tout entier $k \geq 3$.
  2. Démontrer par récurrence que, pour tout entier naturel $n$,
     $$
     A^n = I_3 + nN + \frac{n(n - 1)}{2}N^2.
     $$
  3. En déduire les coefficients de $A^n$ en fonction de $n$, puis donner $A^{10}$.
  4. Calculer $(I_3 + N)(I_3 - N + N^2)$. En déduire que $A$ est inversible et donner $A^{-1}$. La formule de la question 2 est-elle encore valable pour $n = -1$ ?

  **Partie B. La trace.**

  Pour une matrice carrée $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, on appelle **trace** de $M$ le nombre $\operatorname{tr}(M) = a + d$ (somme des coefficients diagonaux).

  5. Montrer que, pour toutes matrices carrées $M$ et $M'$ d’ordre $2$ et tout réel $k$, $\operatorname{tr}(M + M') = \operatorname{tr}(M) + \operatorname{tr}(M')$ et $\operatorname{tr}(kM) = k\operatorname{tr}(M)$.
  6. Montrer que $\operatorname{tr}(MM') = \operatorname{tr}(M'M)$, alors que $MM'$ et $M'M$ sont en général différentes.
  7. En déduire qu’il n’existe aucun couple de matrices carrées $(M, M')$ d’ordre $2$ telles que $MM' - M'M = I_2$.

indices:
  - |
    Pour l’hérédité de la question 2, $A^{n+1} = A^n(I_3 + N)$ ; développe et utilise $N^3 = 0$. Vérifie que $\dfrac{n(n - 1)}{2} + n = \dfrac{(n + 1)n}{2}$.
  - |
    Pour la question 4, développe : de nombreux termes se simplifient et il reste $I_3 + N^3$.
  - |
    Pour la question 6, écris $M' = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}$ et calcule seulement les coefficients diagonaux des deux produits. Pour la question 7, calcule la trace des deux membres.

correction: |
  **Partie A.**

  > **1. Démarche.** Calcul direct, puis récurrence immédiate.

  **Étape 1 : $N^2$.** Le seul coefficient non nul est celui de la ligne $1$ et de la colonne $3$ : $0 \times 3 + 2 \times 2 + 3 \times 0 = 4$.

  $$
  N^2 = \begin{pmatrix} 0 & 0 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.
  $$

  **Étape 2 : $N^3$.** Seul le $4$ de la ligne $1$ de $N^2$ peut intervenir, et il multiplie la ligne $3$ de $N$, qui est nulle :

  $$
  N^3 = N^2 \times N = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.
  $$

  **Conclusion.** Pour tout $k \geq 3$, $N^k = N^3 \times N^{k-3} = 0$. On dit que $N$ est **nilpotente**.

  > **2. Démarche.** Récurrence ; on développe $A^n(I_3 + N)$ et on utilise $N^3 = 0$.

  **Étape 1 : initialisation.** Pour $n = 0$, $I_3 + 0 \times N + 0 \times N^2 = I_3 = A^0$ : la formule est vraie.

  **Étape 2 : hérédité.** On suppose la formule vraie pour un certain entier $n$. On multiplie par $A = I_3 + N$ et on développe :

  $$
  \begin{aligned}
  A^{n+1} &= A^n(I_3 + N) \\
  &= I_3 + nN + \frac{n(n - 1)}{2}N^2 \\
  &\quad + N + nN^2 + \frac{n(n - 1)}{2}N^3.
  \end{aligned}
  $$

  Or $N^3 = 0$, et :

  $$
  \begin{aligned}
  \frac{n(n - 1)}{2} + n &= \frac{n^2 - n + 2n}{2} \\
  &= \frac{(n + 1)n}{2}.
  \end{aligned}
  $$

  Donc :

  $$
  A^{n+1} = I_3 + (n + 1)N + \frac{(n + 1)n}{2}N^2.
  $$

  C’est la formule au rang $n + 1$.

  **Conclusion.** La formule est vraie pour tout entier naturel $n$.

  > **3. Démarche.** On additionne les trois matrices.

  **Étape 1 : coefficients.** Le seul coefficient délicat est celui de la ligne $1$ et de la colonne $3$ :

  $$
  \begin{aligned}
  3n + \frac{n(n - 1)}{2} \times 4 &= 3n + 2n(n - 1) \\
  &= 2n^2 + n.
  \end{aligned}
  $$

  Donc :

  $$
  A^n = \begin{pmatrix} 1 & 2n & 2n^2 + n \\ 0 & 1 & 2n \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  **Étape 2 : cas $n = 10$.** $2n = 20$ et $2n^2 + n = 200 + 10 = 210$ :

  $$
  A^{10} = \begin{pmatrix} 1 & 20 & 210 \\ 0 & 1 & 20 \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  > **4. Démarche.** On développe ; $I_3$ et $N$ commutent.

  **Étape 1 : développement.**

  $$
  \begin{aligned}
  &\ (I_3 + N)(I_3 - N + N^2) \\
  =&\ I_3 - N + N^2 + N - N^2 + N^3 \\
  =&\ I_3 + N^3 \\
  =&\ I_3.
  \end{aligned}
  $$

  **Étape 2 : inverse.** $A$ est donc inversible, et :

  $$
  A^{-1} = I_3 - N + N^2 = \begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  **Étape 3 : cas $n = -1$.** La formule de la question 2 donnerait :

  $$
  I_3 - N + \frac{(-1) \times (-2)}{2}N^2 = I_3 - N + N^2.
  $$

  **Conclusion.** C’est bien $A^{-1}$ : la formule est encore valable pour $n = -1$.

  **Partie B.**

  > **5. Démarche.** Calcul direct sur les coefficients diagonaux.

  On note $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ et $M' = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}$.

  **Somme.** Les coefficients diagonaux de $M + M'$ sont $a + a'$ et $d + d'$ :

  $$
  \begin{aligned}
  \operatorname{tr}(M + M') &= (a + a') + (d + d') \\
  &= (a + d) + (a' + d') \\
  &= \operatorname{tr}(M) + \operatorname{tr}(M').
  \end{aligned}
  $$

  **Produit par un réel.** Les coefficients diagonaux de $kM$ sont $ka$ et $kd$ :

  $$
  \begin{aligned}
  \operatorname{tr}(kM) &= ka + kd \\
  &= k(a + d) \\
  &= k\operatorname{tr}(M).
  \end{aligned}
  $$

  > **6. Démarche.** On ne calcule que les coefficients diagonaux des deux produits.

  **Étape 1 : coefficients diagonaux.**

  | Produit | Ligne $1$, colonne $1$ | Ligne $2$, colonne $2$ |
  | --- | --- | --- |
  | $MM'$ | $aa' + bc'$ | $cb' + dd'$ |
  | $M'M$ | $a'a + b'c$ | $c'b + d'd$ |

  **Étape 2 : traces.** Les deux sommes sont formées des mêmes quatre termes :

  $$
  \begin{aligned}
  \operatorname{tr}(MM') &= aa' + bc' + cb' + dd' \\
  &= \operatorname{tr}(M'M).
  \end{aligned}
  $$

  **Étape 3 : exemple.** Avec $M = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $M' = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$ :

  $$
  \begin{aligned}
  MM' &= \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix} \\
  M'M &= \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}
  \end{aligned}
  $$

  **Conclusion.** Ces deux produits sont différents, mais ils ont la même trace, $8$.

  > **7. Démarche.** Par l’absurde, on prend la trace des deux membres.

  **Étape 1 : supposition.** On suppose qu’il existe $M$ et $M'$ telles que $MM' - M'M = I_2$. On prend la trace des deux membres.

  **Étape 2 : premier membre.** D’après les questions 5 et 6 :

  $$
  \begin{aligned}
  \operatorname{tr}(MM' - M'M) &= \operatorname{tr}(MM') - \operatorname{tr}(M'M) \\
  &= 0.
  \end{aligned}
  $$

  **Étape 3 : second membre.** $\operatorname{tr}(I_2) = 1 + 1 = 2$.

  **Conclusion.** On obtiendrait $0 = 2$ : c’est impossible. Il n’existe aucun couple $(M, M')$ tel que $MM' - M'M = I_2$.

  **À retenir.** Si $N^3 = 0$, les puissances de $I_n + N$ ne font intervenir que $I_n$, $N$ et $N^2$. Un invariant comme la trace permet de prouver qu’une égalité matricielle est impossible sans calculer les produits.
---
