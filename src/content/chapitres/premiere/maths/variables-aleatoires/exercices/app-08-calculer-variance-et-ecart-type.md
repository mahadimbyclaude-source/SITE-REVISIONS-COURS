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

  $E(X) = 1 \times 0,3 + 3 \times 0,4 + 6 \times 0,3 = 0,3 + 1,2 + 1,8 = 3,3$.

  > **2. Démarche.** On calcule chaque écart à l’espérance, on l’élève au carré, puis on fait la moyenne pondérée de ces carrés.

  $$
  V(X) = 0,3 \times (1 - 3,3)^2 + 0,4 \times (3 - 3,3)^2 + 0,3 \times (6 - 3,3)^2 = 0,3 \times 5,29 + 0,4 \times 0,09 + 0,3 \times 7,29,
  $$

  soit $V(X) = 1,587 + 0,036 + 2,187 = 3,81$.

  > **3. Démarche.** La formule de König-Huygens évite de calculer les écarts : on calcule la moyenne pondérée des carrés des valeurs, puis on retire le carré de l’espérance.

  $$
  E\left(X^2\right) = 0,3 \times 1 + 0,4 \times 9 + 0,3 \times 36 = 0,3 + 3,6 + 10,8 = 14,7,
  $$

  donc $V(X) = 14,7 - 3,3^2 = 14,7 - 10,89 = 3,81$. On retrouve le même résultat.

  > **4. Démarche.** L’écart-type est la racine carrée de la variance.

  $\sigma(X) = \sqrt{3,81} \approx 1,95$. Avec la calculatrice (valeurs dans une liste, probabilités dans une autre, utilisée comme effectifs), on lit $\overline{x} = 3,3$ et $\sigma_x \approx 1,95$.

  **À retenir.** Les deux formules de la variance donnent le même résultat ; König-Huygens est souvent plus rapide. Penser à prendre la racine carrée pour obtenir l’écart-type.
---
