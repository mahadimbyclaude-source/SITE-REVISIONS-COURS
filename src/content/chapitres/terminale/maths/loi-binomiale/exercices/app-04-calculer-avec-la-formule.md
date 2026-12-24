---
titre: Calculer avec la formule de la loi binomiale
type: application
notion: Loi binomiale
difficulte: Facile
ordre: 4

enonce: |
  Une variable aléatoire $X$ suit la loi binomiale $\mathcal{B}(5\,;\,0,2)$.

  1. Écrire la formule donnant $P(X = k)$ pour $k \in \{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\}$.
  2. Calculer les valeurs exactes de $P(X = 0)$, $P(X = 1)$, $P(X = 2)$ et $P(X = 5)$.
  3. En déduire $P(X \leq 1)$ et $P(X \geq 2)$.
  4. Calculer $E(X)$ et $V(X)$.
  5. Représenter la loi de $X$ par un diagramme en bâtons, sachant que $P(X = 3) = 0,0512$ et $P(X = 4) = 0,0064$. Quelle est la valeur la plus probable de $X$ ?

indices:
  - |
    $P(X = k) = \dbinom{5}{k} \times 0,2^k \times 0,8^{5 - k}$. Les coefficients de la ligne $5$ du triangle de Pascal sont $1$, $5$, $10$, $10$, $5$, $1$.
  - |
    $P(X \geq 2) = 1 - P(X \leq 1)$. Pour une loi binomiale, $E(X) = np$ et $V(X) = np(1 - p)$.

correction: |
  > **1. Démarche.** On applique la formule avec $n = 5$ et $p = 0{,}2$.

  $1 - p = 1 - 0{,}2 = 0{,}8$, donc pour tout $k$ de $0$ à $5$ :

  $$
  P(X = k) = \binom{5}{k} \times 0{,}2^k \times 0{,}8^{5 - k}.
  $$

  > **2. Démarche.** On calcule chaque terme ; $\dbinom{5}{0} = 1$, $\dbinom{5}{1} = 5$, $\dbinom{5}{2} = 10$, $\dbinom{5}{5} = 1$.

  $$
  \begin{aligned}
  P(X = 0) &= 1 \times 0{,}2^0 \times 0{,}8^5 \\
  &= 0{,}32768 \\
  P(X = 1) &= 5 \times 0{,}2 \times 0{,}8^4 \\
  &= 5 \times 0{,}2 \times 0{,}4096 \\
  &= 0{,}4096 \\
  P(X = 2) &= 10 \times 0{,}2^2 \times 0{,}8^3 \\
  &= 10 \times 0{,}04 \times 0{,}512 \\
  &= 0{,}2048 \\
  P(X = 5) &= 1 \times 0{,}2^5 \times 0{,}8^0 \\
  &= 0{,}00032
  \end{aligned}
  $$

  > **3. Démarche.** On additionne les probabilités des valeurs concernées, puis on passe au complémentaire.

  **Étape 1 : $P(X \leq 1)$.** $\{X \leq 1\}$ réunit $\{X = 0\}$ et $\{X = 1\}$ :

  $$
  \begin{aligned}
  P(X \leq 1) &= 0{,}32768 + 0{,}4096 \\
  &= 0{,}73728.
  \end{aligned}
  $$

  **Étape 2 : $P(X \geq 2)$.** C’est l’événement contraire de $\{X \leq 1\}$ :

  $$
  P(X \geq 2) = 1 - 0{,}73728 = 0{,}26272.
  $$

  > **4. Démarche.** Formules de la loi binomiale.

  $$
  \begin{aligned}
  E(X) &= np \\
  &= 5 \times 0{,}2 \\
  &= 1 \\
  V(X) &= np(1 - p) \\
  &= 5 \times 0{,}2 \times 0{,}8 \\
  &= 0{,}8
  \end{aligned}
  $$

  **Conclusion.** On obtient en moyenne $1$ succès, avec une variance de $0{,}8$.

  > **5. Démarche.** On place les six bâtons et on repère le plus haut.

  **Étape 1 : hauteurs des bâtons.**

  | $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P(X = k)$ | $0{,}32768$ | $0{,}4096$ | $0{,}2048$ | $0{,}0512$ | $0{,}0064$ | $0{,}00032$ |

  La somme de ces probabilités vaut bien $1$.

  **Conclusion.** Le bâton le plus haut est celui de $k = 1$ : c’est la valeur la plus probable. Elle est égale ici à l’espérance.

  **À retenir.** $P(X = k) = \dbinom{n}{k}p^k(1 - p)^{n - k}$ : le coefficient binomial compte les chemins, et $p^k(1 - p)^{n - k}$ est la probabilité de chacun. On contrôle que la somme de toutes les probabilités vaut $1$.
---
