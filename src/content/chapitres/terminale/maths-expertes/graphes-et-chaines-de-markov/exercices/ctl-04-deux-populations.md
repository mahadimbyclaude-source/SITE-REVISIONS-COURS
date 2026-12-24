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

  **Étape 1 : matrices.** On lit les coefficients dans les relations de récurrence :

  $$
  A = \begin{pmatrix} 0{,}6 & 0{,}2 \\ 0{,}2 & 0{,}6 \end{pmatrix}, \qquad B = \begin{pmatrix} 6 \\ 12 \end{pmatrix}.
  $$

  **Étape 2 : $U_1$.** $x_0 = y_0 = 20$ :

  $$
  U_1 = \begin{pmatrix} 12 + 4 + 6 \\ 4 + 12 + 12 \end{pmatrix} = \begin{pmatrix} 22 \\ 28 \end{pmatrix}.
  $$

  **Étape 3 : $U_2$.**

  $$
  U_2 = \begin{pmatrix} 13{,}2 + 5{,}6 + 6 \\ 4{,}4 + 16{,}8 + 12 \end{pmatrix} = \begin{pmatrix} 24{,}8 \\ 33{,}2 \end{pmatrix}.
  $$

  > **2. Démarche.** $C = AC + B \iff (I_2 - A)C = B$ ; on inverse $I_2 - A$.

  **Étape 1 : isoler $C$.** $C = AC + B \iff C - AC = B \iff (I_2 - A)C = B$.

  **Étape 2 : inverser $I_2 - A$.** $I_2 - A = \begin{pmatrix} 0{,}4 & -0{,}2 \\ -0{,}2 & 0{,}4 \end{pmatrix}$. Son déterminant est $0{,}16 - 0{,}04 = 0{,}12 \neq 0$ : elle est inversible.

  **Étape 3 : calcul.**

  $$
  \begin{aligned}
  C &= \frac{1}{0{,}12}\begin{pmatrix} 0{,}4 & 0{,}2 \\ 0{,}2 & 0{,}4 \end{pmatrix}\begin{pmatrix} 6 \\ 12 \end{pmatrix} \\
  &= \frac{1}{0{,}12}\begin{pmatrix} 4{,}8 \\ 6 \end{pmatrix} \\
  &= \begin{pmatrix} 40 \\ 50 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** $C$ est un **état stable** : avec $4\,000$ oiseaux dans la réserve $1$ et $5\,000$ dans la réserve $2$, les effectifs resteraient constants.

  *Vérification :* $AC + B = \begin{pmatrix} 24 + 10 + 6 \\ 8 + 30 + 12 \end{pmatrix} = \begin{pmatrix} 40 \\ 50 \end{pmatrix}$.

  **Partie B.**

  > **3. Démarche.** Inverse d’une matrice $2 \times 2$, puis produit en deux étapes.

  **Étape 1 : inverse de $Q$.** $\det(Q) = 1 \times (-1) - 1 \times 1 = -2 \neq 0$ :

  $$
  Q^{-1} = -\frac{1}{2}\begin{pmatrix} -1 & -1 \\ -1 & 1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.
  $$

  **Étape 2 : produit $AQ$.**

  $$
  \begin{aligned}
  AQ &= \begin{pmatrix} 0{,}6 + 0{,}2 & 0{,}6 - 0{,}2 \\ 0{,}2 + 0{,}6 & 0{,}2 - 0{,}6 \end{pmatrix} \\
  &= \begin{pmatrix} 0{,}8 & 0{,}4 \\ 0{,}8 & -0{,}4 \end{pmatrix}.
  \end{aligned}
  $$

  **Étape 3 : produit $Q^{-1}AQ$.**

  $$
  \begin{aligned}
  Q^{-1}AQ &= \frac{1}{2}\begin{pmatrix} 0{,}8 + 0{,}8 & 0{,}4 - 0{,}4 \\ 0{,}8 - 0{,}8 & 0{,}4 + 0{,}4 \end{pmatrix} \\
  &= \begin{pmatrix} 0{,}8 & 0 \\ 0 & 0{,}4 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** $Q^{-1}AQ = D$.

  > **4. Démarche.** On multiplie à gauche par $Q$ et à droite par $Q^{-1}$, puis récurrence.

  **Étape 1 : isoler $A$.** On multiplie $D = Q^{-1}AQ$ à gauche par $Q$ et à droite par $Q^{-1}$ :

  $$
  QDQ^{-1} = \left(QQ^{-1}\right)A\left(QQ^{-1}\right) = A.
  $$

  **Étape 2 : récurrence.** Pour $n = 0$, $QD^0Q^{-1} = QQ^{-1} = I_2 = A^0$. Si $A^n = QD^nQ^{-1}$, alors :

  $$
  \begin{aligned}
  A^{n+1} &= QD^n\left(Q^{-1}Q\right)DQ^{-1} \\
  &= QD^{n+1}Q^{-1}.
  \end{aligned}
  $$

  Donc $A^n = QD^nQ^{-1}$ pour tout entier naturel $n$.

  **Étape 3 : calcul.** $D^n = \begin{pmatrix} 0{,}8^n & 0 \\ 0 & 0{,}4^n \end{pmatrix}$, donc $QD^n = \begin{pmatrix} 0{,}8^n & 0{,}4^n \\ 0{,}8^n & -0{,}4^n \end{pmatrix}$. On multiplie par $Q^{-1}$ :

  $$
  A^n = \frac{1}{2}\begin{pmatrix} 0{,}8^n + 0{,}4^n & 0{,}8^n - 0{,}4^n \\ 0{,}8^n - 0{,}4^n & 0{,}8^n + 0{,}4^n \end{pmatrix}.
  $$

  **Partie C.**

  > **5. Démarche.** On pose $V_n = U_n - C$ et on montre que $V_{n+1} = AV_n$.

  **Étape 1 : suite auxiliaire.** On pose $V_n = U_n - C$ :

  $$
  \begin{aligned}
  V_{n+1} &= U_{n+1} - C \\
  &= (AU_n + B) - (AC + B) \\
  &= A(U_n - C) \\
  &= AV_n.
  \end{aligned}
  $$

  **Étape 2 : récurrence.** $V_0 = A^0V_0$, et si $V_n = A^nV_0$, alors $V_{n+1} = A \times A^nV_0 = A^{n+1}V_0$. Donc $V_n = A^nV_0$ pour tout $n$.

  **Conclusion.** $U_n = V_n + C = A^n(U_0 - C) + C$.

  > **6. Démarche.** On calcule $A^n(U_0 - C)$ avec $U_0 - C = \begin{pmatrix} -20 \\ -30 \end{pmatrix}$.

  **Étape 1 : $U_0 - C$.** $U_0 - C = \begin{pmatrix} 20 - 40 \\ 20 - 50 \end{pmatrix} = \begin{pmatrix} -20 \\ -30 \end{pmatrix}$.

  **Étape 2 : première ligne de $A^n(U_0 - C)$.**

  $$
  \begin{aligned}
  &\ \frac{1}{2}\Big(-20(0{,}8^n + 0{,}4^n) - 30(0{,}8^n - 0{,}4^n)\Big) \\
  =&\ \frac{1}{2}\left(-50 \times 0{,}8^n + 10 \times 0{,}4^n\right) \\
  =&\ -25 \times 0{,}8^n + 5 \times 0{,}4^n.
  \end{aligned}
  $$

  **Étape 3 : seconde ligne.**

  $$
  \begin{aligned}
  &\ \frac{1}{2}\Big(-20(0{,}8^n - 0{,}4^n) - 30(0{,}8^n + 0{,}4^n)\Big) \\
  =&\ \frac{1}{2}\left(-50 \times 0{,}8^n - 10 \times 0{,}4^n\right) \\
  =&\ -25 \times 0{,}8^n - 5 \times 0{,}4^n.
  \end{aligned}
  $$

  **Conclusion.** On ajoute $C$ :

  $$
  \begin{aligned}
  x_n &= 40 - 25 \times 0{,}8^n + 5 \times 0{,}4^n \\
  y_n &= 50 - 25 \times 0{,}8^n - 5 \times 0{,}4^n
  \end{aligned}
  $$

  *Vérification :* pour $n = 1$, $40 - 20 + 2 = 22$ et $50 - 20 - 2 = 28$.

  > **7. Démarche.** Limites de suites géométriques, puis signe de la différence de deux termes consécutifs.

  **Étape 1 : limites.** $0 < 0{,}8 < 1$ et $0 < 0{,}4 < 1$, donc $0{,}8^n$ et $0{,}4^n$ tendent vers $0$. Ainsi $x_n$ tend vers $40$ et $y_n$ vers $50$ : les effectifs se stabilisent vers $4\,000$ et $5\,000$ oiseaux.

  **Étape 2 : différence de deux termes consécutifs.** $0{,}8^{n+1} - 0{,}8^n = -0{,}2 \times 0{,}8^n$ et $0{,}4^{n+1} - 0{,}4^n = -0{,}6 \times 0{,}4^n$ :

  $$
  \begin{aligned}
  x_{n+1} - x_n &= -25 \times (-0{,}2) \times 0{,}8^n + 5 \times (-0{,}6) \times 0{,}4^n \\
  &= 5 \times 0{,}8^n - 3 \times 0{,}4^n \\
  &= 0{,}4^n\left(5 \times 2^n - 3\right).
  \end{aligned}
  $$

  À la dernière ligne, on a utilisé $0{,}8^n = (2 \times 0{,}4)^n = 2^n \times 0{,}4^n$.

  **Étape 3 : signe.** $2^n \geq 1$, donc $5 \times 2^n - 3 \geq 2 > 0$. De plus $0{,}4^n > 0$.

  **Conclusion.** Pour tout $n$, $x_{n+1} - x_n > 0$ : la suite $(x_n)$ est croissante, et elle tend vers $40$.

  **À retenir.** Pour $U_{n+1} = AU_n + B$, on cherche l’état stable $C$, on se ramène à $V_{n+1} = AV_n$, et on calcule $A^n$ grâce à une écriture $A = QDQ^{-1}$. Si les coefficients diagonaux de $D$ sont dans $\interoo{-1}{1}$, la suite converge vers l’état stable.
---
