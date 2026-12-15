---
titre: Puissances d’une matrice et suites récurrentes
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - calcul-matriciel
  - Suites et récurrence (spé maths)
ordre: 2

enonce: |
  On considère la matrice
  $$
  A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.
  $$

  1. Calculer $A^2$ et montrer que $A^2 = A + 2I_3$.
  2. En déduire que $A$ est inversible et donner $A^{-1}$.
  3. Montrer par récurrence que, pour tout entier naturel $n$, il existe deux réels $a_n$ et $b_n$ tels que $A^n = a_nA + b_nI_3$, avec $a_0 = 0$, $b_0 = 1$ et, pour tout $n$,
     $$
     a_{n+1} = a_n + b_n, \qquad b_{n+1} = 2a_n.
     $$
  4. Calculer $a_n$ et $b_n$ pour $n \leq 4$, puis écrire $A^4$.
  5. On pose, pour tout entier naturel $n$, $u_n = 2a_n + b_n$ et $v_n = a_n - b_n$.
     - **a.** Montrer que $(u_n)$ est géométrique de raison $2$ et que $(v_n)$ est géométrique de raison $-1$.
     - **b.** En déduire $a_n$ et $b_n$ en fonction de $n$, puis les coefficients de $A^n$.

indices:
  - |
    De $A^2 - A = 2I_3$, on tire $A \times \dfrac{1}{2}(A - I_3) = I_3$.
  - |
    Pour l’hérédité, $A^{n+1} = (a_nA + b_nI_3)A = a_nA^2 + b_nA$ ; remplace $A^2$ par $A + 2I_3$.
  - |
    $u_{n+1} = 2(a_n + b_n) + 2a_n = 4a_n + 2b_n$ : compare à $u_n$. Ensuite $u_n + v_n = 3a_n$.

correction: |
  > **1. Démarche.** Calcul direct.

  $$
  A^2 = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix} = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix} + \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} = A + 2I_3.
  $$

  > **2. Démarche.** On isole $I_3$ et on factorise par $A$.

  $A^2 - A = 2I_3$, donc $A(A - I_3) = 2I_3$, soit $A \times \dfrac{1}{2}(A - I_3) = I_3$. Donc $A$ est inversible et

  $$
  A^{-1} = \frac{1}{2}(A - I_3) = \frac{1}{2}\begin{pmatrix} -1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{pmatrix}.
  $$

  > **3. Démarche.** Récurrence ; la relation $A^2 = A + 2I_3$ ramène $A^{n+1}$ à une combinaison de $A$ et $I_3$.

  *Initialisation.* $A^0 = I_3 = 0 \times A + 1 \times I_3$ : $a_0 = 0$, $b_0 = 1$.

  *Hérédité.* Si $A^n = a_nA + b_nI_3$, alors

  $$
  A^{n+1} = A^nA = a_nA^2 + b_nA = a_n(A + 2I_3) + b_nA = (a_n + b_n)A + 2a_nI_3.
  $$

  On obtient la forme voulue au rang $n + 1$ avec $a_{n+1} = a_n + b_n$ et $b_{n+1} = 2a_n$.

  *Conclusion.* La propriété est vraie pour tout entier naturel $n$.

  > **4. Démarche.** On applique les relations de récurrence.

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- | --- |
  | $a_n$ | $0$ | $1$ | $1$ | $3$ | $5$ |
  | $b_n$ | $1$ | $0$ | $2$ | $2$ | $6$ |

  Donc $A^4 = 5A + 6I_3 = \begin{pmatrix} 6 & 5 & 5 \\ 5 & 6 & 5 \\ 5 & 5 & 6 \end{pmatrix}$. (On retrouve $A^2 = A + 2I_3$ pour $n = 2$.)

  > **5.a. Démarche.** On exprime $u_{n+1}$ et $v_{n+1}$ à l’aide des relations de récurrence.

  $u_{n+1} = 2a_{n+1} + b_{n+1} = 2(a_n + b_n) + 2a_n = 4a_n + 2b_n = 2(2a_n + b_n) = 2u_n$.

  $v_{n+1} = a_{n+1} - b_{n+1} = a_n + b_n - 2a_n = -a_n + b_n = -v_n$.

  $(u_n)$ est géométrique de raison $2$ et de premier terme $u_0 = 1$ ; $(v_n)$ est géométrique de raison $-1$ et de premier terme $v_0 = -1$.

  > **5.b. Démarche.** On exprime $u_n$ et $v_n$, puis on « inverse » les définitions pour retrouver $a_n$ et $b_n$.

  $u_n = 2^n$ et $v_n = -(-1)^n$. Comme $u_n + v_n = 3a_n$,

  $$
  a_n = \frac{2^n - (-1)^n}{3}, \qquad b_n = u_n - 2a_n = \frac{2^n + 2(-1)^n}{3}.
  $$

  Contrôle : $a_4 = \dfrac{16 - 1}{3} = 5$ et $b_4 = \dfrac{16 + 2}{3} = 6$.

  Comme $A^n = a_nA + b_nI_3$, les coefficients diagonaux de $A^n$ valent $b_n = \dfrac{2^n + 2(-1)^n}{3}$, et tous les autres valent $a_n = \dfrac{2^n - (-1)^n}{3}$.

  Conclusion : $A^2 = A + 2I_3$, $A^{-1} = \dfrac{1}{2}(A - I_3)$, et $A^n$ a pour coefficients diagonaux $\dfrac{2^n + 2(-1)^n}{3}$ et pour autres coefficients $\dfrac{2^n - (-1)^n}{3}$.

  **À retenir.** Une relation polynomiale vérifiée par $A$ permet d’écrire $A^n$ comme combinaison de $A$ et $I_n$ ; les coefficients obéissent à des suites récurrentes, que l’on étudie avec des suites auxiliaires géométriques.
---
