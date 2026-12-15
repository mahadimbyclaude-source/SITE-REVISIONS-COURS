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

  $$
  N^2 = \begin{pmatrix} 0 & 0 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad N^3 = N^2N = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.
  $$

  Pour $k \geq 3$, $N^k = N^3N^{k-3} = 0$. On dit que $N$ est **nilpotente**.

  > **2. Démarche.** Récurrence ; on développe $A^n(I_3 + N)$ et on utilise $N^3 = 0$.

  *Initialisation.* Pour $n = 0$, $I_3 + 0 \times N + 0 \times N^2 = I_3 = A^0$.

  *Hérédité.* Supposons $A^n = I_3 + nN + \dfrac{n(n - 1)}{2}N^2$. Alors

  $$
  A^{n+1} = A^n(I_3 + N) = I_3 + nN + \frac{n(n - 1)}{2}N^2 + N + nN^2 + \frac{n(n - 1)}{2}N^3.
  $$

  Comme $N^3 = 0$ et $\dfrac{n(n - 1)}{2} + n = \dfrac{n(n + 1)}{2}$,

  $$
  A^{n+1} = I_3 + (n + 1)N + \frac{(n + 1)n}{2}N^2,
  $$

  ce qui est la formule au rang $n + 1$.

  *Conclusion.* La formule est vraie pour tout entier naturel $n$.

  > **3. Démarche.** On additionne les trois matrices.

  $$
  A^n = \begin{pmatrix} 1 & 2n & 3n + 2n(n - 1) \\ 0 & 1 & 2n \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2n & 2n^2 + n \\ 0 & 1 & 2n \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  Pour $n = 10$ : $A^{10} = \begin{pmatrix} 1 & 20 & 210 \\ 0 & 1 & 20 \\ 0 & 0 & 1 \end{pmatrix}$.

  > **4. Démarche.** On développe ; $I_3$ et $N$ commutent.

  $(I_3 + N)(I_3 - N + N^2) = I_3 - N + N^2 + N - N^2 + N^3 = I_3 + N^3 = I_3$.

  Donc $A$ est inversible et

  $$
  A^{-1} = I_3 - N + N^2 = \begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}.
  $$

  Pour $n = -1$, la formule de la question 2 donne $I_3 - N + \dfrac{(-1)(-2)}{2}N^2 = I_3 - N + N^2 = A^{-1}$ : elle reste valable. De même, la formule de la question 3 donne pour $n = -1$ les coefficients $-2$ et $2 - 1 = 1$.

  **Partie B.**

  > **5. Démarche.** Calcul direct sur les coefficients diagonaux.

  $M + M'$ a pour coefficients diagonaux $a + a'$ et $d + d'$, donc $\operatorname{tr}(M + M') = (a + d) + (a' + d')$. De même, $kM$ a pour coefficients diagonaux $ka$ et $kd$, donc $\operatorname{tr}(kM) = k(a + d)$.

  > **6. Démarche.** On ne calcule que les coefficients diagonaux des deux produits.

  Avec $M' = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}$ : les coefficients diagonaux de $MM'$ sont $aa' + bc'$ et $cb' + dd'$, ceux de $M'M$ sont $a'a + b'c$ et $c'b + d'd$. Donc

  $$
  \operatorname{tr}(MM') = aa' + bc' + cb' + dd' = \operatorname{tr}(M'M).
  $$

  Pourtant, en général $MM' \neq M'M$ : par exemple, avec $M = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $M' = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$, $MM' = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}$ et $M'M = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}$, qui ont bien la même trace $8$.

  > **7. Démarche.** Par l’absurde, on prend la trace des deux membres.

  Si $MM' - M'M = I_2$, alors par la question 5, $\operatorname{tr}(MM') - \operatorname{tr}(M'M) = \operatorname{tr}(I_2) = 2$. Or, d’après la question 6, le membre de gauche vaut $0$. On obtiendrait $0 = 2$ : c’est impossible.

  Conclusion : $A^n = \begin{pmatrix} 1 & 2n & 2n^2 + n \\ 0 & 1 & 2n \\ 0 & 0 & 1 \end{pmatrix}$, $A^{-1} = I_3 - N + N^2$, et l’équation $MM' - M'M = I_2$ n’a pas de solution.

  **À retenir.** Si $N^3 = 0$, les puissances de $I_n + N$ ne font intervenir que $I_n$, $N$ et $N^2$. Un invariant comme la trace permet de prouver qu’une égalité matricielle est impossible sans calculer les produits.
---
