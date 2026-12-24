---
titre: Probabilités cumulées à la calculatrice
type: application
notion: Loi binomiale
difficulte: Moyen
ordre: 6

enonce: |
  Une variable aléatoire $X$ suit la loi binomiale $\mathcal{B}(30\,;\,0,4)$. On donne les valeurs suivantes, arrondies au dix-millième :

  | $k$ | $9$ | $10$ | $12$ | $14$ |
  | --- | --- | --- | --- | --- |
  | $P(X \leq k)$ | $0,1763$ | $0,2915$ | $0,5785$ | $0,8246$ |

  1. Donner $P(X \leq 10)$.
  2. Calculer $P(X \geq 15)$, puis $P(X > 12)$.
  3. Calculer $P(10 \leq X \leq 14)$.
  4. Calculer l’espérance et l’écart-type $\sigma$ de $X$ (au centième). Quels entiers appartiennent à l’intervalle $\interff{E(X) - \sigma}{E(X) + \sigma}$ ? En utilisant la question 3, donner la probabilité que $X$ soit à moins d’un écart-type de son espérance.

indices:
  - |
    Toutes les probabilités demandées s’expriment avec des $P(X \leq k)$ : $P(X \geq k) = 1 - P(X \leq k - 1)$ et $P(X > k) = 1 - P(X \leq k)$.
  - |
    $P(a \leq X \leq b) = P(X \leq b) - P(X \leq a - 1)$ : attention à bien retirer $P(X \leq a - 1)$ et non $P(X \leq a)$.

correction: |
  > **1. Démarche.** Lecture directe du tableau.

  On lit la colonne $k = 10$ : $P(X \leq 10) \approx 0{,}2915$.

  > **2. Démarche.** On passe au complémentaire en faisant attention à la valeur limite : $\{X \geq 15\}$ est le contraire de $\{X \leq 14\}$, et $\{X > 12\}$ celui de $\{X \leq 12\}$.

  **Étape 1 : $P(X \geq 15)$.** $X$ est un entier : le contraire de « $X \geq 15$ » est « $X \leq 14$ ».

  $$
  \begin{aligned}
  P(X \geq 15) &= 1 - P(X \leq 14) \approx 1 - 0{,}8246 \\
  &= 0{,}1754.
  \end{aligned}
  $$

  **Étape 2 : $P(X > 12)$.** Le contraire de « $X > 12$ » est « $X \leq 12$ ».

  $$
  \begin{aligned}
  P(X > 12) &= 1 - P(X \leq 12) \approx 1 - 0{,}5785 \\
  &= 0{,}4215.
  \end{aligned}
  $$

  > **3. Démarche.** On retire de $P(X \leq 14)$ les valeurs inférieures à $10$, c’est-à-dire $P(X \leq 9)$.

  $P(X \leq 14)$ compte les valeurs de $0$ à $14$. On veut garder $10$, donc on retire les valeurs de $0$ à $9$ :

  $$
  \begin{aligned}
  P(10 \leq X \leq 14) &= P(X \leq 14) - P(X \leq 9) \\
  &\approx 0{,}8246 - 0{,}1763 \\
  &\approx 0{,}6483.
  \end{aligned}
  $$

  *Attention :* si on retirait $P(X \leq 10)$, on perdrait la valeur $10$.

  > **4. Démarche.** Formules de l’espérance et de l’écart-type d’une loi binomiale, puis on repère les entiers de l’intervalle.

  **Étape 1 : espérance et écart-type.**

  $$
  \begin{aligned}
  E(X) &= 30 \times 0{,}4 \\
  &= 12 \\
  \sigma(X) &= \sqrt{30 \times 0{,}4 \times 0{,}6} \\
  &= \sqrt{7{,}2} \approx 2{,}68
  \end{aligned}
  $$

  **Étape 2 : intervalle.** $12 - 2{,}68 = 9{,}32$ et $12 + 2{,}68 = 14{,}68$. L’intervalle $\interff{9{,}32}{14{,}68}$ contient les entiers $10$, $11$, $12$, $13$ et $14$.

  **Conclusion.** La probabilité cherchée est $P(10 \leq X \leq 14) \approx 0{,}648$ : environ deux tiers des réalisations tombent à moins d’un écart-type de l’espérance.

  **À retenir.** $P(X \geq k) = 1 - P(X \leq k - 1)$ et $P(a \leq X \leq b) = P(X \leq b) - P(X \leq a - 1)$. Avec une variable à valeurs entières, il faut toujours se demander si la borne est incluse ou non.
---
