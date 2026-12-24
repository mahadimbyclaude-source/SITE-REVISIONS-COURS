---
titre: Raisonner par l’absurde
type: application
notion: Raisonnements
difficulte: Moyen
ordre: 9

enonce: |
  Démontrer chaque résultat par l’absurde.

  1. Il n’existe pas d’entiers relatifs $a$ et $b$ tels que $4a + 6b = 1$.
  2. Un triangle ne peut pas avoir deux angles obtus.
  3. Soit $x$ un réel tel que, pour tout réel $\varepsilon > 0$, $x \leq \varepsilon$. Alors $x \leq 0$.

indices:
  - |
    On suppose le contraire de ce qu’on veut montrer, et on cherche une contradiction. Question 1 : regarde la parité des deux membres.
  - |
    Question 2 : la somme des angles d’un triangle vaut 180°. Question 3 : si $x > 0$, essaie $\varepsilon = \dfrac{x}{2}$.

correction: |
  > **1. Démarche.** On suppose qu’il existe de tels entiers, et on compare la parité des deux membres.

  **Étape 1 : supposition.** On suppose qu’il existe des entiers relatifs $a$ et $b$ tels que $4a + 6b = 1$.

  **Étape 2 : contradiction.** Le membre de gauche s’écrit $2(2a + 3b)$ : il est pair. Le membre de droite est $1$ : il est impair. Un nombre ne peut pas être à la fois pair et impair : c’est absurde.

  **Conclusion.** Il n’existe pas de tels entiers.

  > **2. Démarche.** On suppose qu’un triangle a deux angles obtus, et on calcule la somme de ses angles.

  **Étape 1 : supposition.** On suppose qu’un triangle a deux angles obtus.

  **Étape 2 : contradiction.** Chacun de ces angles mesure plus de $90°$, donc leur somme dépasse $180°$. Avec le troisième angle, la somme des trois angles dépasse encore $180°$. Or elle est égale à $180°$ : c’est absurde.

  **Conclusion.** Un triangle ne peut pas avoir deux angles obtus.

  > **3. Démarche.** On suppose $x > 0$ et on choisit un $\varepsilon$ qui contredit l’hypothèse.

  **Étape 1 : supposition.** On suppose que $x > 0$.

  **Étape 2 : choix de $\varepsilon$.** L’hypothèse est vraie pour tout réel $\varepsilon > 0$. On l’applique à $\varepsilon = \dfrac{x}{2}$, qui est bien strictement positif :

  $$
  \begin{aligned}
  x \leq \frac{x}{2} &\iff x - \frac{x}{2} \leq 0 \\
  &\iff \frac{x}{2} \leq 0 \\
  &\iff x \leq 0.
  \end{aligned}
  $$

  **Étape 3 : contradiction.** On a supposé $x > 0$ : c’est absurde.

  **Conclusion.** $x \leq 0$.

  **À retenir.** Le raisonnement par l’absurde commence toujours par « Supposons que… » (le contraire de ce qu’on veut démontrer) et se termine par une contradiction clairement identifiée.
---
