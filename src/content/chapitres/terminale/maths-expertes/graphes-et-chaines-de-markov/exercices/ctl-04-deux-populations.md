---
titre: Évolution de deux populations couplées
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - calcul-matriciel
  - Suites et récurrence (spé maths)
ordre: 4

enonce: |
  Deux réserves naturelles voisines abritent une même espèce d’oiseaux. On note $x_n$ et $y_n$ les effectifs (en centaines d’oiseaux) des réserves $1$ et $2$ au début de l’année $n$. Chaque année, $60$ % des oiseaux de chaque réserve y restent, $20$ % migrent vers l’autre réserve, les autres disparaissent ; de plus, $600$ oiseaux arrivent de l’extérieur dans la réserve $1$ et $1200$ dans la réserve $2$. Ainsi, pour tout $n$,
  $$
  x_{n+1} = 0,6x_n + 0,2y_n + 6, \qquad y_{n+1} = 0,2x_n + 0,6y_n + 12,
  $$
  avec $x_0 = y_0 = 20$. On pose $U_n = \begin{pmatrix} x_n \\ y_n \end{pmatrix}$.

  **Partie A. Écriture matricielle et état stable.**

  1. Déterminer les matrices $A$ et $B$ telles que $U_{n+1} = AU_n + B$. Calculer $U_1$ et $U_2$.
  2. Déterminer la matrice colonne $C$ telle que $C = AC + B$. Interpréter $C$.

  **Partie B. Calcul de A puissance n.**

  3. Soit $Q = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Calculer $Q^{-1}$ et vérifier que $Q^{-1}AQ = D$ avec $D = \begin{pmatrix} 0,8 & 0 \\ 0 & 0,4 \end{pmatrix}$.
  4. En déduire que $A = QDQ^{-1}$, puis exprimer $A^n$ en fonction de $n$.

  **Partie C. Expression de U(n) et limite.**

  5. Montrer que $U_n = A^n(U_0 - C) + C$ pour tout entier naturel $n$.
  6. En déduire que $x_n = 40 - 25 \times 0,8^n + 5 \times 0,4^n$ et donner l’expression de $y_n$.
  7. Déterminer les limites de $(x_n)$ et $(y_n)$. Montrer que $(x_n)$ est croissante.

indices:
  - |
    $A = \begin{pmatrix} 0,6 & 0,2 \\ 0,2 & 0,6 \end{pmatrix}$, $B = \begin{pmatrix} 6 \\ 12 \end{pmatrix}$. Pour $C$, résous $(I_2 - A)C = B$ : le déterminant de $I_2 - A$ vaut $0,12$.
  - |
    $Q^{-1} = \dfrac{1}{2}Q$. De $Q^{-1}AQ = D$, on tire $A = QDQ^{-1}$, puis $A^n = QD^nQ^{-1}$ (récurrence).
  - |
    $U_0 - C = \begin{pmatrix} -20 \\ -30 \end{pmatrix}$ et $Q^{-1}(U_0 - C) = \begin{pmatrix} -25 \\ 5 \end{pmatrix}$. Pour la monotonie, étudie le signe de $x_{n+1} - x_n$.

correction: |
  **Partie A.**

  > **1. Démarche.** On lit les coefficients sur les relations de récurrence.

  $$
  A = \begin{pmatrix} 0,6 & 0,2 \\ 0,2 & 0,6 \end{pmatrix}, \qquad B = \begin{pmatrix} 6 \\ 12 \end{pmatrix}.
  $$

  $U_1 = \begin{pmatrix} 12 + 4 + 6 \\ 4 + 12 + 12 \end{pmatrix} = \begin{pmatrix} 22 \\ 28 \end{pmatrix}$ et $U_2 = \begin{pmatrix} 13,2 + 5,6 + 6 \\ 4,4 + 16,8 + 12 \end{pmatrix} = \begin{pmatrix} 24,8 \\ 33,2 \end{pmatrix}$.

  > **2. Démarche.** $C = AC + B \iff (I_2 - A)C = B$ ; on inverse $I_2 - A$.

  $I_2 - A = \begin{pmatrix} 0,4 & -0,2 \\ -0,2 & 0,4 \end{pmatrix}$, de déterminant $0,16 - 0,04 = 0,12 \neq 0$. Donc

  $$
  C = \frac{1}{0,12}\begin{pmatrix} 0,4 & 0,2 \\ 0,2 & 0,4 \end{pmatrix}\begin{pmatrix} 6 \\ 12 \end{pmatrix} = \frac{1}{0,12}\begin{pmatrix} 4,8 \\ 6 \end{pmatrix} = \begin{pmatrix} 40 \\ 50 \end{pmatrix}.
  $$

  Vérification : $AC + B = \begin{pmatrix} 24 + 10 + 6 \\ 8 + 30 + 12 \end{pmatrix} = \begin{pmatrix} 40 \\ 50 \end{pmatrix}$. $C$ est un **état stable** : si les effectifs valaient $4000$ et $5000$ oiseaux, ils resteraient constants.

  **Partie B.**

  > **3. Démarche.** Inverse d’une matrice $2 \times 2$, puis produit en deux étapes.

  $\det(Q) = -1 - 1 = -2$, donc $Q^{-1} = -\dfrac{1}{2}\begin{pmatrix} -1 & -1 \\ -1 & 1 \end{pmatrix} = \dfrac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$.

  $AQ = \begin{pmatrix} 0,8 & 0,4 \\ 0,8 & -0,4 \end{pmatrix}$, puis $Q^{-1}AQ = \dfrac{1}{2}\begin{pmatrix} 1,6 & 0 \\ 0 & 0,8 \end{pmatrix} = \begin{pmatrix} 0,8 & 0 \\ 0 & 0,4 \end{pmatrix} = D$.

  > **4. Démarche.** On multiplie à gauche par $Q$ et à droite par $Q^{-1}$, puis récurrence.

  $QDQ^{-1} = QQ^{-1}AQQ^{-1} = A$. Par récurrence (comme en cours), $A^n = QD^nQ^{-1}$ : si $A^n = QD^nQ^{-1}$, alors $A^{n+1} = QD^nQ^{-1}QDQ^{-1} = QD^{n+1}Q^{-1}$. On obtient

  $$
  A^n = \frac{1}{2}\begin{pmatrix} 0,8^n + 0,4^n & 0,8^n - 0,4^n \\ 0,8^n - 0,4^n & 0,8^n + 0,4^n \end{pmatrix}.
  $$

  **Partie C.**

  > **5. Démarche.** On pose $V_n = U_n - C$ et on montre que $V_{n+1} = AV_n$.

  $V_{n+1} = AU_n + B - (AC + B) = A(U_n - C) = AV_n$, donc $V_n = A^nV_0$ par récurrence, soit $U_n = A^n(U_0 - C) + C$.

  > **6. Démarche.** On calcule $A^n(U_0 - C)$ avec $U_0 - C = \begin{pmatrix} -20 \\ -30 \end{pmatrix}$.

  Première ligne : $\dfrac{1}{2}\left[(0,8^n + 0,4^n)(-20) + (0,8^n - 0,4^n)(-30)\right] = \dfrac{1}{2}\left[-50 \times 0,8^n + 10 \times 0,4^n\right] = -25 \times 0,8^n + 5 \times 0,4^n$.

  Deuxième ligne : $\dfrac{1}{2}\left[(0,8^n - 0,4^n)(-20) + (0,8^n + 0,4^n)(-30)\right] = -25 \times 0,8^n - 5 \times 0,4^n$.

  Donc $x_n = 40 - 25 \times 0,8^n + 5 \times 0,4^n$ et $y_n = 50 - 25 \times 0,8^n - 5 \times 0,4^n$. Contrôle pour $n = 1$ : $40 - 20 + 2 = 22$ et $50 - 20 - 2 = 28$.

  > **7. Démarche.** Limites de suites géométriques, puis signe de la différence de deux termes consécutifs.

  Comme $0,8$ et $0,4$ sont dans $\interoo{0}{1}$, $0,8^n$ et $0,4^n$ tendent vers $0$ : $x_n$ tend vers $40$ et $y_n$ vers $50$. Les effectifs se stabilisent vers $4000$ et $5000$ oiseaux.

  $x_{n+1} - x_n = -25 \times 0,8^n(0,8 - 1) + 5 \times 0,4^n(0,4 - 1) = 5 \times 0,8^n - 3 \times 0,4^n = 0,4^n\left(5 \times 2^n - 3\right)$. Comme $2^n \geq 1$, $5 \times 2^n - 3 \geq 2 > 0$ : $(x_n)$ est croissante.

  Conclusion : $U_n = A^n(U_0 - C) + C$ avec $C = \begin{pmatrix} 40 \\ 50 \end{pmatrix}$ ; $x_n = 40 - 25 \times 0,8^n + 5 \times 0,4^n$ croît vers $40$, et $y_n = 50 - 25 \times 0,8^n - 5 \times 0,4^n$ tend vers $50$.

  **À retenir.** Pour $U_{n+1} = AU_n + B$, on cherche l’état stable $C$, on se ramène à $V_{n+1} = AV_n$, et on calcule $A^n$ grâce à une écriture $A = QDQ^{-1}$. Si les coefficients diagonaux de $D$ sont dans $\interoo{-1}{1}$, la suite converge vers l’état stable.
---
