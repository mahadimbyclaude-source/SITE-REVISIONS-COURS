---
titre: Conjecturer puis démontrer une formule explicite
type: application
notion: Raisonnement par récurrence
difficulte: Facile
ordre: 2

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = u_n + 2n + 3$.

  1. Calculer $u_1$, $u_2$ et $u_3$.
  2. Conjecturer une expression de $u_n$ en fonction de $n$.
  3. Démontrer cette conjecture par récurrence.

indices:
  - |
    Les valeurs obtenues sont des carrés parfaits. Ce sont les carrés de quels entiers, en fonction de $n$ ?
  - |
    On conjecture $u_n = (n + 1)^2$. Dans l’hérédité, remplace $u_n$ par $(n + 1)^2$ dans la relation $u_{n+1} = u_n + 2n + 3$, puis développe.

correction: |
  **1.** On applique la relation de récurrence :

  $$
  u_1 = 1 + 0 + 3 = 4, \qquad u_2 = 4 + 2 + 3 = 9, \qquad u_3 = 9 + 4 + 3 = 16.
  $$

  **2.** On a $u_0 = 1 = 1^2$, $u_1 = 4 = 2^2$, $u_2 = 9 = 3^2$ et $u_3 = 16 = 4^2$. On conjecture que, pour tout $n \in \N$, $u_n = (n + 1)^2$.

  **3.** Pour tout $n \in \N$, on note $P(n)$ : $u_n = (n + 1)^2$.

  **Initialisation.** $u_0 = 1$ et $(0 + 1)^2 = 1$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $u_n = (n + 1)^2$. Alors :

  $$
  u_{n+1} = u_n + 2n + 3 = (n + 1)^2 + 2n + 3 = n^2 + 2n + 1 + 2n + 3 = n^2 + 4n + 4 = (n + 2)^2.
  $$

  Comme $n + 2 = (n + 1) + 1$, c’est exactement $P(n+1)$.

  **Conclusion.** La propriété est initialisée et héréditaire : pour tout $n \in \N$, $u_n = (n + 1)^2$.
---
