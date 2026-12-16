---
titre: Le rendement d’un électrolyseur
type: application
notion: Énergie
difficulte: Moyen
ordre: 7

enonce: |
  Un petit électrolyseur produit du dihydrogène sous une tension $U = 1,8$ V et une intensité $I = 10$ A, pendant $1,0$ h. La combustion d’une mole de dihydrogène libère $286$ kJ. $F = 96\,500$ C·mol⁻¹.

  1. Calculer l’énergie électrique consommée.
  2. Calculer la quantité de dihydrogène produite.
  3. Calculer l’énergie que pourrait libérer la combustion de ce dihydrogène, puis le rendement de l’électrolyseur.
  4. La tension minimale théorique est $1,48$ V. Quel serait le rendement sous cette tension ? Pourquoi les électrolyseurs fonctionnent-ils sous une tension plus élevée ?

indices:
  - |
    $E = U\,I\,\Delta t$.
  - |
    $n(\mathrm{H_2}) = \dfrac{I\,\Delta t}{2F}$.

correction: |
  > **1. Démarche.** $E = U\,I\,\Delta t$.

  $E = 1,8 \times 10 \times 3\,600 \approx 6,5 \times 10^{4}$ J.

  > **2. Démarche.** $Q = 3,6 \times 10^{4}$ C.

  $n(\mathrm{H_2}) = \dfrac{3,6 \times 10^{4}}{2 \times 96\,500} \approx 0,19$ mol.

  > **3. Démarche.** $E_\text{utile} = n \times 286$ kJ.

  $E_\text{utile} \approx 0,187 \times 286 \approx 53$ kJ ; rendement $\approx \dfrac{53}{65} \approx 0,82$.

  > **4. Démarche.** Le rendement est inversement proportionnel à $U$.

  $\dfrac{1,48}{1,8} \approx 0,82$ sous $1,8$ V, et $1$ sous $1,48$ V. Pour que la réaction soit assez rapide, il faut une tension plus grande (résistance de la solution, lenteur des réactions aux électrodes) : l’excès est perdu en chaleur.

  **À retenir.** Le rendement énergétique d’une conversion est le rapport de l’énergie utile à l’énergie reçue ; pour un électrolyseur, il diminue quand la tension de fonctionnement augmente.
---
