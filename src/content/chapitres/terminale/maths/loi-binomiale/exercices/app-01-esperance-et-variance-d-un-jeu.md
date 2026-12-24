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

  **Étape 1 : issues.** Les quatre issues (pile, pile), (pile, face), (face, pile) et (face, face) sont équiprobables, de probabilité $\dfrac{1}{4}$ chacune.

  **Étape 2 : gains.**

  - Deux « pile » : une seule issue, donc $P(G = 5) = \dfrac{1}{4}$.
  - Un seul « pile » : deux issues, donc $P(G = 1) = \dfrac{2}{4} = \dfrac{1}{2}$.
  - Aucun « pile » : une seule issue, donc $P(G = -4) = \dfrac{1}{4}$.

  **Conclusion.**

  | $g$ | $5$ | $1$ | $-4$ |
  | --- | --- | --- | --- |
  | $P(G = g)$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ |

  *Vérification :* $\dfrac{1}{4} + \dfrac{1}{2} + \dfrac{1}{4} = 1$.

  > **2. Démarche.** Formule de l’espérance : somme des valeurs pondérées par leurs probabilités.

  $$
  \begin{aligned}
  E(G) &= 5 \times \frac{1}{4} + 1 \times \frac{1}{2} + (-4) \times \frac{1}{4} \\
  &= 1{,}25 + 0{,}5 - 1 \\
  &= 0{,}75.
  \end{aligned}
  $$

  **Conclusion.** Sur un grand nombre de parties, le joueur gagne en moyenne $0{,}75$ € par partie : le jeu lui est favorable.

  > **3. Démarche.** On calcule $E\left(G^2\right)$ puis on applique la formule de König-Huygens.

  **Étape 1 : espérance du carré.** On élève les valeurs au carré, pas les probabilités :

  $$
  \begin{aligned}
  E\left(G^2\right) &= 5^2 \times \frac{1}{4} + 1^2 \times \frac{1}{2} + (-4)^2 \times \frac{1}{4} \\
  &= 6{,}25 + 0{,}5 + 4 \\
  &= 10{,}75.
  \end{aligned}
  $$

  **Étape 2 : variance.** $V(G) = E\left(G^2\right) - E(G)^2 = 10{,}75 - 0{,}75^2 = 10{,}1875$.

  **Étape 3 : écart-type.** $\sigma(G) = \sqrt{10{,}1875} \approx 3{,}19$.

  **Conclusion.** $V(G) = 10{,}1875$ et $\sigma(G) \approx 3{,}19$ €.

  > **4. Démarche.** On utilise la linéarité de l’espérance : $E(G - c) = E(G) - c$.

  **Étape 1 : espérance de $G'$.** $E(G') = E(G - c) = 0{,}75 - c$.

  **Étape 2 : équation.** $0{,}75 - c = 0 \iff c = 0{,}75$.

  **Conclusion.** Une mise de $0{,}75$ € par partie rend le jeu équitable.

  > **5. Démarche.** Multiplier une variable par $2$ multiplie son espérance et son écart-type par $2$ (et sa variance par $4$).

  **Étape 1 : espérance.** $E(2G) = 2E(G) = 2 \times 0{,}75 = 1{,}5$ €.

  **Étape 2 : écart-type.** $\sigma(2G) = 2\sigma(G) = 2\sqrt{10{,}1875} \approx 6{,}38$ €.

  **Conclusion.** Le jeu reste favorable au joueur, mais il devient plus « risqué » : les gains sont deux fois plus dispersés.

  **À retenir.** $E(X) = \sum p_i x_i$ et $V(X) = E\left(X^2\right) - E(X)^2$. Un jeu est équitable si l’espérance du gain est nulle. Pour une transformation affine : $E(aX + b) = aE(X) + b$ et $\sigma(aX + b) = |a|\,\sigma(X)$.
---
