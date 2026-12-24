---
titre: Chercher une distribution invariante
type: application
notion: Distribution invariante
difficulte: Moyen
ordre: 8

enonce: |
  1. Déterminer la distribution invariante de la chaîne de Markov de matrice de transition $P = \begin{pmatrix} 0,9 & 0,1 \\ 0,3 & 0,7 \end{pmatrix}$.
  2. Même question avec $Q = \begin{pmatrix} 0,6 & 0,4 \\ 0,2 & 0,8 \end{pmatrix}$.
  3. Retrouver ces deux résultats à l’aide de la formule du cours pour une chaîne à deux états.
  4. Pour la matrice $P$, on note $\pi_n = \begin{pmatrix} p_n & 1 - p_n \end{pmatrix}$, avec $p_0 = 1$. Montrer que $p_{n+1} = 0,6p_n + 0,3$, puis que $p_n = 0,75 + 0,25 \times 0,6^n$. Que se passe-t-il quand $n$ tend vers $+\infty$ ?

indices:
  - |
    Écris $\pi = \begin{pmatrix} x & y \end{pmatrix}$, traduis $\pi P = \pi$ par une équation, et n’oublie pas $x + y = 1$.
  - |
    Pour la question 4, la suite $(p_n - 0,75)$ est géométrique de raison $0,6$.

correction: |
  > **1. Démarche.** On résout $\pi P = \pi$ avec la condition de somme.

  **Étape 1 : produit.** On pose $\pi = \begin{pmatrix} x & y \end{pmatrix}$. Alors $\pi P = \begin{pmatrix} 0{,}9x + 0{,}3y & 0{,}1x + 0{,}7y \end{pmatrix}$.

  **Étape 2 : système.** Les deux équations de $\pi P = \pi$ sont équivalentes : on en garde une, et on ajoute $x + y = 1$. La première donne $0{,}3y = 0{,}1x$, donc $x = 3y$ :

  $$
  \begin{aligned}
  & \begin{cases} 0{,}9x + 0{,}3y = x \\ x + y = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 3y \\ 4y = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 0{,}75 \\ y = 0{,}25 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** La distribution invariante est $\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}$.

  > **2. Démarche.** Même méthode.

  **Étape 1 : système.** Avec $\pi = \begin{pmatrix} x & y \end{pmatrix}$, le premier coefficient de $\pi Q$ est $0{,}6x + 0{,}2y$. L’équation $0{,}6x + 0{,}2y = x$ donne $0{,}2y = 0{,}4x$, donc $y = 2x$ :

  $$
  \begin{aligned}
  & \begin{cases} 0{,}6x + 0{,}2y = x \\ x + y = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 2x \\ 3x = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = \dfrac{1}{3} \\[4pt] y = \dfrac{2}{3} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** La distribution invariante est $\begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$.

  > **3. Démarche.** On identifie $a$ (probabilité de quitter le premier état) et $b$ (probabilité de quitter le second), puis $\pi = \begin{pmatrix} \frac{b}{a + b} & \frac{a}{a + b} \end{pmatrix}$.

  $a$ est la probabilité de quitter le premier état, et $b$ celle de quitter le second :

  | Matrice | $a$ | $b$ | $\dfrac{b}{a + b}$ | $\dfrac{a}{a + b}$ |
  | --- | --- | --- | --- | --- |
  | $P$ | $0{,}1$ | $0{,}3$ | $\dfrac{0{,}3}{0{,}4} = 0{,}75$ | $\dfrac{0{,}1}{0{,}4} = 0{,}25$ |
  | $Q$ | $0{,}4$ | $0{,}2$ | $\dfrac{0{,}2}{0{,}6} = \dfrac{1}{3}$ | $\dfrac{0{,}4}{0{,}6} = \dfrac{2}{3}$ |

  **Conclusion.** On retrouve les deux distributions invariantes.

  > **4. Démarche.** On traduit $\pi_{n+1} = \pi_nP$ sur le premier coefficient, puis on étudie la suite arithmético-géométrique obtenue.

  **Étape 1 : relation de récurrence.** On lit le premier coefficient de $\pi_{n+1} = \pi_nP$ :

  $$
  \begin{aligned}
  p_{n+1} &= 0{,}9p_n + 0{,}3(1 - p_n) \\
  &= 0{,}9p_n + 0{,}3 - 0{,}3p_n \\
  &= 0{,}6p_n + 0{,}3.
  \end{aligned}
  $$

  **Étape 2 : suite auxiliaire.** On pose $w_n = p_n - 0{,}75$ :

  $$
  \begin{aligned}
  w_{n+1} &= 0{,}6p_n + 0{,}3 - 0{,}75 \\
  &= 0{,}6p_n - 0{,}45 \\
  &= 0{,}6(p_n - 0{,}75) \\
  &= 0{,}6w_n.
  \end{aligned}
  $$

  $(w_n)$ est géométrique de raison $0{,}6$ et de premier terme $w_0 = 1 - 0{,}75 = 0{,}25$. Donc $w_n = 0{,}25 \times 0{,}6^n$, et :

  $$
  p_n = 0{,}75 + 0{,}25 \times 0{,}6^n.
  $$

  **Étape 3 : limite.** $0 < 0{,}6 < 1$, donc $0{,}6^n$ tend vers $0$ et $p_n$ tend vers $0{,}75$.

  **Conclusion.** Quand $n$ tend vers $+\infty$, $\pi_n$ tend vers la distribution invariante $\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}$.

  **À retenir.** Pour une chaîne à deux états, la distribution invariante s’obtient avec une seule équation et la condition de somme $1$. La suite $(p_n)$ est arithmético-géométrique et converge vers le premier coefficient de la distribution invariante.
---
