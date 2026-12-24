---
titre: Encadrer une suite récurrente
type: application
notion: Raisonnement par récurrence
difficulte: Moyen
ordre: 3

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = \sqrt{u_n + 2}$.

  1. Calculer $u_1$ et $u_2$ : donner les valeurs exactes, puis des valeurs arrondies au centième.
  2. Montrer par récurrence que, pour tout $n \in \N$, $0 \leq u_n \leq 2$.

indices:
  - |
    Dans l’hérédité, pars de l’encadrement $0 \leq u_n \leq 2$ et construis $u_{n+1}$ étape par étape : ajoute $2$, puis prends la racine carrée.
  - |
    La fonction racine carrée est croissante sur $\interfo{0}{+\infty}$ : elle conserve l’ordre. De $2 \leq u_n + 2 \leq 4$, on déduit $\sqrt{2} \leq u_{n+1} \leq 2$.

correction: |
  > **1. Démarche.** On applique la relation de récurrence deux fois, en gardant les valeurs exactes pour ne pas accumuler les erreurs d’arrondi.

  $$
  \begin{aligned}
  u_1 &= \sqrt{u_0 + 2} \\
  &= \sqrt{1 + 2} \\
  &= \sqrt{3} \approx 1{,}73 \\
  u_2 &= \sqrt{u_1 + 2} \\
  &= \sqrt{\sqrt{3} + 2} \approx 1{,}93
  \end{aligned}
  $$

  > **2. Démarche.** On démontre un encadrement par récurrence. Dans l’hérédité, on part de l’encadrement de $u_n$ et on **reconstruit** $u_{n+1}$ étape par étape : on ajoute $2$, puis on prend la racine carrée.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $0 \leq u_n \leq 2$ ».

  **Étape 2 : initialisation.** $u_0 = 1$, et $0 \leq 1 \leq 2$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq 2$. On ajoute $2$ à chaque membre :

  $$
  2 \leq u_n + 2 \leq 4.
  $$

  La fonction racine carrée est croissante sur $\interfo{0}{+\infty}$ : elle conserve l’ordre.

  $$
  \sqrt{2} \leq \sqrt{u_n + 2} \leq \sqrt{4},
  $$

  c’est-à-dire $\sqrt{2} \leq u_{n+1} \leq 2$. Comme $0 \leq \sqrt{2}$, on obtient $0 \leq u_{n+1} \leq 2$ : $P(n + 1)$ est vraie.

  **Conclusion.** La propriété est vraie au rang $0$ et héréditaire : pour tout $n \in \N$, $0 \leq u_n \leq 2$.

  *Remarque :* cet encadrement montre aussi que la suite est bien définie, car $u_n + 2$ n’est jamais négatif.

  **À retenir.** Pour encadrer $u_{n+1} = f(u_n)$, on applique à l’encadrement les opérations de $f$ dans l’ordre. À chaque étape, on justifie que l’opération conserve l’ordre (fonction croissante, nombre positif…).
---
