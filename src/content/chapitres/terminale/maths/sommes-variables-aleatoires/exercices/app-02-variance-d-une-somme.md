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

  **1.a.** $X$ et $Y$ sont indépendantes, donc les variances s’ajoutent :

  $$
  \begin{aligned}
  E(X + Y) &= 3 + (-1) = 2 \\
  V(X + Y) &= 2 + 5 = 7
  \end{aligned}
  $$

  **1.b.** $X - Y = X + (-1) \times Y$, et $(-1)^2 = 1$ :

  $$
  \begin{aligned}
  E(X - Y) &= 3 - (-1) \\
  &= 4 \\
  V(X - Y) &= V(X) + (-1)^2\,V(Y) \\
  &= 2 + 5 \\
  &= 7
  \end{aligned}
  $$

  Les variances s’ajoutent même pour une différence.

  **1.c.** Les coefficients sont élevés au carré dans la variance :

  $$
  \begin{aligned}
  E(2X + 3Y) &= 2 \times 3 + 3 \times (-1) \\
  &= 3 \\
  V(2X + 3Y) &= 2^2 \times 2 + 3^2 \times 5 \\
  &= 53
  \end{aligned}
  $$

  **1.d.** La constante $4$ ne change pas la variance :

  $$
  \begin{aligned}
  E(4 - X) &= 4 - 3 = 1 \\
  V(4 - X) &= (-1)^2 \times 2 = 2
  \end{aligned}
  $$

  > **2. Démarche.** La formule $V(X + Y) = V(X) + V(Y)$ demande que les deux variables soient indépendantes ; on revient à $V(aX) = a^2V(X)$.

  **Étape 1 : l’erreur.** La formule $V(X + Y) = V(X) + V(Y)$ demande que les deux variables soient indépendantes. Or $X$ et $X$ ne le sont pas : si l’on connaît l’une, on connaît l’autre.

  **Étape 2 : calcul correct.** $X + X = 2X$, donc $V(X + X) = V(2X) = 2^2\,V(X) = 4 \times 2 = 8$.

  **Conclusion.** L’élève a oublié la condition d’indépendance. En réalité, $V(X + X) = 8$.

  > **3. Démarche.** L’écart-type est la racine carrée de la variance.

  **Étape 1 : écart-type de la somme.** $\sigma(X + Y) = \sqrt{V(X + Y)} = \sqrt{7} \approx 2{,}65$.

  **Étape 2 : somme des écarts-types.** $\sigma(X) + \sigma(Y) = \sqrt{2} + \sqrt{5} \approx 1{,}41 + 2{,}24 \approx 3{,}65$.

  **Conclusion.** $\sigma(X + Y) < \sigma(X) + \sigma(Y)$ : les écarts-types ne s’additionnent pas. Ce sont les variances qui s’additionnent, pour des variables indépendantes.

  **À retenir.** $E(aX + bY) = aE(X) + bE(Y)$ toujours ; $V(aX + bY) = a^2V(X) + b^2V(Y)$ si $X$ et $Y$ sont indépendantes. On additionne des variances, jamais des écarts-types.
---
