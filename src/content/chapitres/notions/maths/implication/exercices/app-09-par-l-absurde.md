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

  Supposons $4a + 6b = 1$ avec $a$ et $b$ entiers. Le membre de gauche $2(2a + 3b)$ est pair, le membre de droite $1$ est impair : c’est absurde. Il n’existe donc pas de tels entiers.

  > **2. Démarche.** On suppose qu’un triangle a deux angles obtus, et on calcule la somme de ses angles.

  Supposons que deux angles d’un triangle soient obtus : chacun mesure plus de 90°, donc leur somme dépasse 180°, et avec le troisième angle (de mesure positive), la somme des trois angles dépasse 180°. C’est absurde, car elle vaut exactement 180°.

  > **3. Démarche.** On suppose $x > 0$ et on choisit un $\varepsilon$ qui contredit l’hypothèse.

  Supposons $x > 0$. Alors $\varepsilon = \dfrac{x}{2}$ est un réel strictement positif, donc par hypothèse $x \leq \dfrac{x}{2}$, soit $\dfrac{x}{2} \leq 0$, c’est-à-dire $x \leq 0$ : cela contredit $x > 0$. Donc $x \leq 0$.

  **À retenir.** Le raisonnement par l’absurde commence toujours par « Supposons que… » (le contraire de ce qu’on veut démontrer) et se termine par une contradiction clairement identifiée.
---
