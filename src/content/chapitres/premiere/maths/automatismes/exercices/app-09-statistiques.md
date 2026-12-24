---
titre: Moyenne, médiane et quartiles
type: application
notion: Statistiques
difficulte: Moyen
ordre: 9

enonce: |
  On considère la série : $4$ ; $7$ ; $7$ ; $8$ ; $10$ ; $12$ ; $15$.

  1. Calculer la moyenne.
  2. Déterminer la médiane.
  3. Déterminer $Q_1$ et $Q_3$ puis l’écart interquartile.

indices:
  - |
    Piste générale : la série contient $7$ valeurs, déjà rangées dans l’ordre croissant.
  - |
    Plus précis : $Q_1$ est la plus petite valeur telle qu’au moins $25\ \%$ des données soient inférieures ou égales : le rang est $\left\lceil 0{,}25 \times 7 \right\rceil = 2$. Pour $Q_3$, le rang est $\left\lceil 0{,}75 \times 7 \right\rceil = 6$.

correction: |
  > **1. Démarche.** La moyenne est la somme de toutes les valeurs, divisée par leur nombre.

  La série compte $7$ valeurs, de somme $4 + 7 + 7 + 8 + 10 + 12 + 15 = 63$. Donc

  $$
  \bar{x} = \frac{63}{7} = 9.
  $$

  **Conclusion.** La moyenne est $9$. La valeur $7$ apparaît deux fois : elle est comptée deux fois.

  > **2. Démarche.** La médiane partage la série **ordonnée** en deux moitiés. Avec un nombre impair de valeurs, c’est la valeur du milieu.

  La série est déjà rangée dans l’ordre croissant. Il y a $7$ valeurs, et $\dfrac{7 + 1}{2} = 4$ : la médiane est la $4^{\text{e}}$ valeur. Il y a bien $3$ valeurs avant elle et $3$ valeurs après.

  **Conclusion.** La médiane est $8$.

  > **3. Démarche.** $Q_1$ est la plus petite valeur telle qu’au moins $25\ \%$ des valeurs lui soient inférieures ou égales. Pour $Q_3$, c’est $75\ \%$. On calcule le rang, puis on arrondit à l’entier **supérieur**.

  **Étape 1 : $Q_1$.** $0{,}25 \times 7 = 1{,}75$. On arrondit à $2$ : $Q_1$ est la $2^{\text{e}}$ valeur, donc $Q_1 = 7$.

  **Étape 2 : $Q_3$.** $0{,}75 \times 7 = 5{,}25$. On arrondit à $6$ : $Q_3$ est la $6^{\text{e}}$ valeur, donc $Q_3 = 12$.

  **Étape 3 : écart interquartile.**

  $$
  Q_3 - Q_1 = 12 - 7 = 5.
  $$

  **Conclusion.** $Q_1 = 7$, $Q_3 = 12$ et l’écart interquartile est $5$ : la moitié centrale des valeurs s’étale sur $5$ unités.

  **À retenir.** Avant de chercher la médiane ou les quartiles, on range les valeurs dans l’ordre croissant. Ici, la moyenne ($9$) est plus grande que la médiane ($8$), car la grande valeur $15$ tire la moyenne vers le haut.
---
