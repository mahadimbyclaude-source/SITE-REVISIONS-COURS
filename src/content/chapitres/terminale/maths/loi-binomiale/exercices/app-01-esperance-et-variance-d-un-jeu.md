---
titre: Un jeu est-il équitable ?
type: application
notion: Rappels sur les variables aléatoires
difficulte: Facile
ordre: 1

enonce: |
  On lance deux pièces équilibrées. On gagne $5$ € si l’on obtient deux « pile », $1$ € si l’on obtient un seul « pile », et l’on perd $4$ € si l’on n’obtient aucun « pile ». On note $G$ le gain algébrique (positif ou négatif) du joueur.

  1. Déterminer la loi de $G$.
  2. Calculer l’espérance $E(G)$ et interpréter le résultat.
  3. Calculer la variance $V(G)$ et l’écart-type $\sigma(G)$, arrondi au centième.
  4. L’organisateur fait payer $c$ euros par partie. On note $G' = G - c$ le gain du joueur, mise déduite. Pour quelle valeur de $c$ le jeu est-il équitable, c’est-à-dire $E(G') = 0$ ?
  5. L’organisateur double tous les gains et toutes les pertes : le nouveau gain est $2G$. Donner son espérance et son écart-type.

indices:
  - |
    Les quatre issues (pile, pile), (pile, face), (face, pile), (face, face) sont équiprobables. « Un seul pile » correspond à deux issues.
  - |
    $V(G) = E\left(G^2\right) - E(G)^2$. Pour les questions 4 et 5, utilise $E(aX + b) = aE(X) + b$ et $\sigma(aX + b) = |a|\,\sigma(X)$.

correction: |
  > **1. Démarche.** On décrit l’univers (quatre issues équiprobables), puis on regroupe les issues selon la valeur du gain.

  | $g$ | $5$ | $1$ | $-4$ |
  | --- | --- | --- | --- |
  | $P(G = g)$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ |

  > **2. Démarche.** Formule de l’espérance : somme des valeurs pondérées par leurs probabilités.

  $E(G) = 5 \times \dfrac{1}{4} + 1 \times \dfrac{1}{2} - 4 \times \dfrac{1}{4} = 1,25 + 0,5 - 1 = 0,75$.

  Sur un grand nombre de parties, le joueur gagne en moyenne $0,75$ € par partie : le jeu lui est favorable.

  > **3. Démarche.** On calcule $E\left(G^2\right)$ puis on applique la formule de König-Huygens.

  $E\left(G^2\right) = 25 \times \dfrac{1}{4} + 1 \times \dfrac{1}{2} + 16 \times \dfrac{1}{4} = 10,75$, donc $V(G) = 10,75 - 0,75^2 = 10,1875$ et $\sigma(G) = \sqrt{10,1875} \approx 3,19$ €.

  > **4. Démarche.** On utilise la linéarité de l’espérance : $E(G - c) = E(G) - c$.

  $E(G') = 0,75 - c = 0$ si et seulement si $c = 0,75$ € : une mise de $75$ centimes rend le jeu équitable.

  > **5. Démarche.** Multiplier une variable par $2$ multiplie son espérance et son écart-type par $2$ (et sa variance par $4$).

  $E(2G) = 2 \times 0,75 = 1,5$ € et $\sigma(2G) = 2 \times 3,19 \approx 6,38$ €. Le jeu reste favorable, mais devient plus « risqué » : les gains sont plus dispersés.

  **À retenir.** $E(X) = \sum p_i x_i$ et $V(X) = E\left(X^2\right) - E(X)^2$. Un jeu est équitable si l’espérance du gain est nulle. Pour une transformation affine : $E(aX + b) = aE(X) + b$ et $\sigma(aX + b) = |a|\,\sigma(X)$.
---
