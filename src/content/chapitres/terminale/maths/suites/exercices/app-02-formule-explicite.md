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
  > **1. Démarche.** On calcule les termes un par un. La relation contient $n$ : c’est le rang du terme de départ.

  - Avec $n = 0$ : $u_1 = u_0 + 2 \times 0 + 3 = 1 + 0 + 3 = 4$.
  - Avec $n = 1$ : $u_2 = u_1 + 2 \times 1 + 3 = 4 + 2 + 3 = 9$.
  - Avec $n = 2$ : $u_3 = u_2 + 2 \times 2 + 3 = 9 + 4 + 3 = 16$.

  > **2. Démarche.** On cherche un lien entre chaque terme et son rang. Les nombres $1$, $4$, $9$, $16$ sont des carrés parfaits.

  $$
  \begin{aligned}
  u_0 &= 1 = 1^2 \\
  u_1 &= 4 = 2^2 \\
  u_2 &= 9 = 3^2 \\
  u_3 &= 16 = 4^2
  \end{aligned}
  $$

  Au rang $n$, on trouve le carré de $n + 1$.

  **Conclusion.** On conjecture que $u_n = (n + 1)^2$ pour tout $n \in \N$.

  > **3. Démarche.** Quatre exemples ne prouvent rien : on démontre la conjecture par récurrence, en utilisant la relation $u_{n+1} = u_n + 2n + 3$.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $u_n = (n + 1)^2$ ».

  **Étape 2 : initialisation.** $u_0 = 1$ et $(0 + 1)^2 = 1$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $u_n = (n + 1)^2$. On veut montrer que $u_{n+1} = \left((n + 1) + 1\right)^2 = (n + 2)^2$.

  $$
  \begin{aligned}
  u_{n+1} &= u_n + 2n + 3 \\
  &= (n + 1)^2 + 2n + 3 && \text{(hypothèse)} \\
  &= n^2 + 2n + 1 + 2n + 3 \\
  &= n^2 + 4n + 4 \\
  &= (n + 2)^2.
  \end{aligned}
  $$

  Donc $P(n + 1)$ est vraie.

  **Conclusion.** La propriété est vraie au rang $0$ et héréditaire : pour tout $n \in \N$, $u_n = (n + 1)^2$.

  **À retenir.** Une conjecture vient de l’observation ; une démonstration vient d’un raisonnement valable pour tout $n$. La récurrence est l’outil naturel quand la suite est elle-même définie par récurrence.
---
