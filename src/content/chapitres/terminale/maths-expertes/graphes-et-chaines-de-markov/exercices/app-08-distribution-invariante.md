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

  Avec $\pi = \begin{pmatrix} x & y \end{pmatrix}$, $\pi P = \begin{pmatrix} 0,9x + 0,3y & 0,1x + 0,7y \end{pmatrix}$. L’égalité $\pi P = \pi$ équivaut à $0,9x + 0,3y = x$ (l’autre équation est équivalente). Avec la condition de somme $x + y = 1$, on obtient le système

  $$
  \begin{cases} 0{,}9x + 0{,}3y = x \\ x + y = 1 \end{cases}
  \iff
  \begin{cases} x = 3y \\ 3y + y = 1 \end{cases}
  \iff
  \begin{cases} x = 0{,}75 \\ y = 0{,}25 \end{cases}
  $$

  La distribution invariante est $\begin{pmatrix} 0,75 & 0,25 \end{pmatrix}$.

  > **2. Démarche.** Même méthode.

  $$
  \begin{cases} 0{,}6x + 0{,}2y = x \\ x + y = 1 \end{cases}
  \iff
  \begin{cases} y = 2x \\ x + 2x = 1 \end{cases}
  \iff
  \begin{cases} x = \dfrac{1}{3} \\[4pt] y = \dfrac{2}{3} \end{cases}
  $$

  La distribution invariante est $\begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$.

  > **3. Démarche.** On identifie $a$ (probabilité de quitter le premier état) et $b$ (probabilité de quitter le second), puis $\pi = \begin{pmatrix} \frac{b}{a + b} & \frac{a}{a + b} \end{pmatrix}$.

  Pour $P$ : $a = 0,1$ et $b = 0,3$, donc $\pi = \begin{pmatrix} \frac{0,3}{0,4} & \frac{0,1}{0,4} \end{pmatrix} = \begin{pmatrix} 0,75 & 0,25 \end{pmatrix}$.

  Pour $Q$ : $a = 0,4$ et $b = 0,2$, donc $\pi = \begin{pmatrix} \frac{0,2}{0,6} & \frac{0,4}{0,6} \end{pmatrix} = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$.

  > **4. Démarche.** On traduit $\pi_{n+1} = \pi_nP$ sur le premier coefficient, puis on étudie la suite arithmético-géométrique obtenue.

  $p_{n+1} = 0,9p_n + 0,3(1 - p_n) = 0,6p_n + 0,3$.

  Posons $w_n = p_n - 0,75$. Alors $w_{n+1} = 0,6p_n + 0,3 - 0,75 = 0,6(p_n - 0,75) = 0,6w_n$ : $(w_n)$ est géométrique de raison $0,6$ et de premier terme $w_0 = 0,25$. Donc $p_n = 0,75 + 0,25 \times 0,6^n$.

  Comme $0 < 0,6 < 1$, $0,6^n$ tend vers $0$ : $p_n$ tend vers $0,75$ et $\pi_n$ tend vers la distribution invariante $\begin{pmatrix} 0,75 & 0,25 \end{pmatrix}$.

  Conclusion : les distributions invariantes sont $\begin{pmatrix} 0,75 & 0,25 \end{pmatrix}$ pour $P$ et $\begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$ pour $Q$ ; pour $P$, la distribution $\pi_n$ converge vers $\begin{pmatrix} 0,75 & 0,25 \end{pmatrix}$.

  **À retenir.** Pour une chaîne à deux états, la distribution invariante s’obtient avec une seule équation et la condition de somme $1$. La suite $(p_n)$ est arithmético-géométrique et converge vers le premier coefficient de la distribution invariante.
---
