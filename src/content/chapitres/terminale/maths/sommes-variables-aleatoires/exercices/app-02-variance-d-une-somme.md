---
titre: Variance d’une somme de variables indépendantes
type: application
notion: Somme de variables aléatoires
difficulte: Facile
ordre: 2

enonce: |
  $X$ et $Y$ sont deux variables aléatoires **indépendantes** telles que $E(X) = 3$, $V(X) = 2$, $E(Y) = -1$ et $V(Y) = 5$.

  1. Calculer l’espérance et la variance de chacune des variables suivantes :
     1. $X + Y$ ;
     2. $X - Y$ ;
     3. $2X + 3Y$ ;
     4. $4 - X$.
  2. Un élève écrit : « $V(X + X) = V(X) + V(X) = 4$ ». Quelle est son erreur ? Que vaut réellement $V(X + X)$ ?
  3. Calculer l’écart-type de $X + Y$, et le comparer à la somme des écarts-types de $X$ et de $Y$.

indices:
  - |
    Espérance : linéarité, toujours. Variance : $V(aX + bY) = a^2V(X) + b^2V(Y)$ quand $X$ et $Y$ sont indépendantes, et $V(c - X) = V(X)$ pour une constante $c$.
  - |
    $X$ n’est pas indépendante d’elle-même : $X + X = 2X$, et $V(2X) = 2^2V(X)$.

correction: |
  > **1. Démarche.** Linéarité pour les espérances. Pour les variances, on utilise l’indépendance et la règle « coefficient au carré » ; les constantes ne changent pas la variance.

  1. $E(X + Y) = 3 - 1 = 2$ et $V(X + Y) = 2 + 5 = 7$.
  2. $E(X - Y) = 3 + 1 = 4$ et $V(X - Y) = V(X) + (-1)^2V(Y) = 7$ : les variances s’ajoutent même pour une différence.
  3. $E(2X + 3Y) = 6 - 3 = 3$ et $V(2X + 3Y) = 4 \times 2 + 9 \times 5 = 53$.
  4. $E(4 - X) = 4 - 3 = 1$ et $V(4 - X) = (-1)^2V(X) = 2$.

  > **2. Démarche.** La formule $V(X + Y) = V(X) + V(Y)$ demande que les deux variables soient indépendantes ; on revient à $V(aX) = a^2V(X)$.

  $X$ et $X$ ne sont pas indépendantes (connaître l’une, c’est connaître l’autre). En réalité $X + X = 2X$, donc $V(X + X) = 4V(X) = 8$.

  > **3. Démarche.** L’écart-type est la racine carrée de la variance.

  $\sigma(X + Y) = \sqrt{7} \approx 2,65$, alors que $\sigma(X) + \sigma(Y) = \sqrt{2} + \sqrt{5} \approx 3,65$. Les écarts-types ne s’additionnent pas : ce sont les variances qui s’additionnent (pour des variables indépendantes).

  **À retenir.** $E(aX + bY) = aE(X) + bE(Y)$ toujours ; $V(aX + bY) = a^2V(X) + b^2V(Y)$ si $X$ et $Y$ sont indépendantes. On additionne des variances, jamais des écarts-types.
---
