---
titre: Calculer une variance de deux façons
type: application
notion: Variance et écart-type
difficulte: Facile
ordre: 8

enonce: |
  Une variable aléatoire $X$ suit la loi suivante :

  | $x_i$ | $1$ | $3$ | $6$ |
  | --- | --- | --- | --- |
  | $P(X = x_i)$ | $0,3$ | $0,4$ | $0,3$ |

  1. Calculer $E(X)$.
  2. Calculer $V(X)$ avec la définition.
  3. Calculer $E\left(X^2\right)$, puis retrouver $V(X)$ avec la formule de König-Huygens.
  4. En déduire $\sigma(X)$, arrondi au centième. Contrôler les résultats avec la calculatrice.

indices:
  - |
    Définition : $V(X) = \sum p_i\big(x_i - E(X)\big)^2$. König-Huygens : $V(X) = E\left(X^2\right) - E(X)^2$, avec $E\left(X^2\right) = \sum p_i\,x_i^2$.
  - |
    Avec $E(X) = 3,3$, les écarts sont $-2,3$, $-0,3$ et $2,7$. Dans $E\left(X^2\right)$, on élève les valeurs au carré, pas les probabilités.

correction: |
  > **1. Démarche.** On pondère chaque valeur par sa probabilité.

  $$
  \begin{aligned}
  E(X) &= 1 \times 0{,}3 + 3 \times 0{,}4 + 6 \times 0{,}3 \\
  &= 0{,}3 + 1{,}2 + 1{,}8 \\
  &= 3{,}3.
  \end{aligned}
  $$

  **Conclusion.** $E(X) = 3{,}3$.

  > **2. Démarche.** On calcule chaque écart à l’espérance, on l’élève au carré, puis on fait la moyenne pondérée de ces carrés.

  **Étape 1 : écarts et carrés.** On range les calculs dans un tableau, avec $E(X) = 3{,}3$ :

  | $x_i$ | $1$ | $3$ | $6$ |
  | --- | --- | --- | --- |
  | $x_i - 3{,}3$ | $-2{,}3$ | $-0{,}3$ | $2{,}7$ |
  | $(x_i - 3{,}3)^2$ | $5{,}29$ | $0{,}09$ | $7{,}29$ |
  | $P(X = x_i)$ | $0{,}3$ | $0{,}4$ | $0{,}3$ |

  **Étape 2 : moyenne pondérée des carrés.**

  $$
  \begin{aligned}
  V(X) &= 0{,}3 \times 5{,}29 + 0{,}4 \times 0{,}09 + 0{,}3 \times 7{,}29 \\
  &= 1{,}587 + 0{,}036 + 2{,}187 \\
  &= 3{,}81.
  \end{aligned}
  $$

  **Conclusion.** $V(X) = 3{,}81$.

  > **3. Démarche.** La formule de König-Huygens évite de calculer les écarts : on calcule la moyenne pondérée des carrés des valeurs, puis on retire le carré de l’espérance.

  **Étape 1 : $E\left(X^2\right)$.** Les carrés des valeurs sont $1^2 = 1$, $3^2 = 9$ et $6^2 = 36$ ; les probabilités ne changent pas :

  $$
  \begin{aligned}
  E\left(X^2\right) &= 1 \times 0{,}3 + 9 \times 0{,}4 + 36 \times 0{,}3 \\
  &= 0{,}3 + 3{,}6 + 10{,}8 \\
  &= 14{,}7.
  \end{aligned}
  $$

  **Étape 2 : variance.** D’après la formule de König-Huygens :

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - \left(E(X)\right)^2 \\
  &= 14{,}7 - 3{,}3^2 \\
  &= 14{,}7 - 10{,}89 \\
  &= 3{,}81.
  \end{aligned}
  $$

  **Conclusion.** On retrouve $V(X) = 3{,}81$.

  > **4. Démarche.** L’écart-type est la racine carrée de la variance.

  $$
  \sigma(X) = \sqrt{V(X)} = \sqrt{3{,}81} \approx 1{,}95.
  $$

  *Contrôle à la calculatrice :* on entre les valeurs dans une liste et les probabilités dans une autre, utilisée comme liste d’effectifs. On lit $\overline{x} = 3{,}3$ et $\sigma_x \approx 1{,}95$.

  **Conclusion.** L’écart-type de $X$ est environ $1{,}95$.

  **À retenir.** Les deux formules de la variance donnent le même résultat ; König-Huygens est souvent plus rapide. Penser à prendre la racine carrée pour obtenir l’écart-type.
---
