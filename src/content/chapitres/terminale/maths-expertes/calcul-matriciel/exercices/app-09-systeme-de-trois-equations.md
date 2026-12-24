---
titre: Un système de trois équations à trois inconnues
type: application
notion: Systèmes linéaires
difficulte: Moyen
ordre: 9

enonce: |
  On considère les matrices
  $$
  A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 6 \end{pmatrix} \quad \text{et} \quad B = \begin{pmatrix} 3 & -3 & 1 \\ -3 & 5 & -2 \\ 1 & -2 & 1 \end{pmatrix}.
  $$

  1. Calculer $AB$. Que peut-on en déduire ?
  2. En déduire la solution du système
     $$
     \begin{cases} x + y + z = 6 \\ x + 2y + 3z = 14 \\ x + 3y + 6z = 25 \end{cases}
     $$
  3. Une fonction polynôme $f$ de degré au plus $2$, $f(t) = a + bt + ct^2$, vérifie $f(1) = 3$, $f(2) = 6$ et $f(3) = 11$. Écrire un système vérifié par $a$, $b$, $c$, puis le résoudre par différences successives des équations.

indices:
  - |
    Si $AB = I_3$, alors $A$ est inversible et $A^{-1} = B$. Le système s’écrit $AX = Y$ avec $Y = \begin{pmatrix} 6 \\ 14 \\ 25 \end{pmatrix}$.
  - |
    Pour la question 3, le système est $a + b + c = 3$, $a + 2b + 4c = 6$, $a + 3b + 9c = 11$ ; on peut aussi le résoudre par combinaisons.

correction: |
  > **1. Démarche.** On calcule les neuf coefficients du produit.

  **Étape 1 : produit.**

  $$
  \begin{aligned}
  AB &= \begin{pmatrix} 3 - 3 + 1 & -3 + 5 - 2 & 1 - 2 + 1 \\ 3 - 6 + 3 & -3 + 10 - 6 & 1 - 4 + 3 \\ 3 - 9 + 6 & -3 + 15 - 12 & 1 - 6 + 6 \end{pmatrix} \\
  &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** $AB = I_3$, donc $A$ est inversible et $A^{-1} = B$.

  > **2. Démarche.** Le système s’écrit $AX = Y$ ; on calcule $X = BY$, puis on vérifie.

  **Étape 1 : écriture matricielle.** Le système s’écrit $AX = Y$, avec $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$ et $Y = \begin{pmatrix} 6 \\ 14 \\ 25 \end{pmatrix}$. Donc $X = A^{-1}Y = BY$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  X &= \begin{pmatrix} 3 & -3 & 1 \\ -3 & 5 & -2 \\ 1 & -2 & 1 \end{pmatrix}\begin{pmatrix} 6 \\ 14 \\ 25 \end{pmatrix} \\
  &= \begin{pmatrix} 18 - 42 + 25 \\ -18 + 70 - 50 \\ 6 - 28 + 25 \end{pmatrix} \\
  &= \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}.
  \end{aligned}
  $$

  **Conclusion.** Le système a une unique solution : $(1\,;\,2\,;\,3)$.

  *Vérification :* $1 + 2 + 3 = 6$, $1 + 4 + 9 = 14$ et $1 + 6 + 18 = 25$.

  > **3. Démarche.** On traduit les trois conditions, puis on résout par différences successives.

  **Étape 1 : système.** $f(1) = a + b + c$, $f(2) = a + 2b + 4c$ et $f(3) = a + 3b + 9c$.

  **Étape 2 : résolution.** On remplace $L_3$ par $L_3 - L_2$ et $L_2$ par $L_2 - L_1$, pour éliminer $a$. Puis on soustrait les deux nouvelles équations, pour éliminer $b$ :

  $$
  \begin{aligned}
  &\ \begin{cases} a + b + c = 3 \\ a + 2b + 4c = 6 \\ a + 3b + 9c = 11 \end{cases} \\
  \iff&\ \begin{cases} a + b + c = 3 \\ b + 3c = 3 \\ b + 5c = 5 \end{cases} \\
  \iff&\ \begin{cases} a + b + c = 3 \\ b + 3c = 3 \\ 2c = 2 \end{cases} \\
  \iff&\ \begin{cases} a = 2 \\ b = 0 \\ c = 1 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $a = 2$, $b = 0$ et $c = 1$ : $f(t) = 2 + t^2$.

  *Vérification :* $f(1) = 3$, $f(2) = 6$ et $f(3) = 11$.

  **À retenir.** Pour montrer qu’une matrice donnée $B$ est l’inverse de $A$, il suffit de vérifier $AB = I_n$. La résolution du système $AX = Y$ se réduit alors au produit $BY$.
---
