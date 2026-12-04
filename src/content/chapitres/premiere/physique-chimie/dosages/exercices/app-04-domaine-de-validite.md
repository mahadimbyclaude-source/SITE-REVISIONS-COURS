---
titre: Jusqu’où la loi est-elle valable ?
type: application
notion: Loi de Beer-Lambert
difficulte: Moyen
ordre: 4

enonce: |
  On mesure l’absorbance de solutions d’un colorant de concentrations croissantes.

  <div class="tableau-defilant">

  | $C$ (mmol·L⁻¹) | $0,50$ | $1,0$ | $1,5$ | $2,0$ | $3,0$ | $4,0$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,24$ | $0,48$ | $0,72$ | $0,96$ | $1,30$ | $1,52$ |

  </div>

  1. Calculer le rapport $\dfrac{A}{C}$ pour chaque solution.
  2. Dans quel domaine de concentrations la loi de Beer-Lambert est-elle vérifiée ? Donner la valeur de $k$ dans ce domaine.
  3. Une solution inconnue de ce colorant a une absorbance de $1,45$. Peut-on en déduire sa concentration avec la loi $A = k \times C$ ? Que faut-il faire ?
  4. On dilue cette solution $4$ fois ; l’absorbance devient $0,60$. Calculer la concentration de la solution inconnue.

indices:
  - |
    Si la loi est vérifiée, le rapport $\dfrac{A}{C}$ est constant : c’est le coefficient $k$.
  - |
    Après dilution, on calcule la concentration de la solution diluée avec $C = \dfrac{A}{k}$, puis on multiplie par le facteur de dilution.

correction: |
  > **1. Démarche.** On divise chaque absorbance par la concentration correspondante.

  Les rapports valent $0,48$ ; $0,48$ ; $0,48$ ; $0,48$ ; puis $\dfrac{1,30}{3,0} \approx 0,43$ et $\dfrac{1,52}{4,0} = 0,38$ (en L·mmol⁻¹).

  > **2. Démarche.** La loi est vérifiée tant que le rapport reste constant.

  Le rapport est constant jusqu’à $2,0$ mmol·L⁻¹ : la loi de Beer-Lambert est vérifiée pour $C \leqslant 2,0$ mmol·L⁻¹, avec $k = 0,48$ L·mmol⁻¹. Au-delà, l’absorbance augmente moins vite que la concentration : la solution n’est plus assez diluée.

  > **3. Démarche.** On regarde si l’absorbance mesurée est dans le domaine où la loi s’applique.

  $A = 1,45$ est au-delà de $0,96$, la plus grande absorbance du domaine de validité : la loi $A = k \times C$ ne s’applique pas, le calcul donnerait une valeur fausse. Il faut **diluer** la solution d’un facteur connu, puis refaire la mesure.

  > **4. Démarche.** On calcule la concentration de la solution diluée, qui est dans le domaine de validité, puis on multiplie par $4$.

  $$
  C_\text{diluée} = \frac{0,60}{0,48} = 1,25\ \text{mmol·L}^{-1}
  \qquad
  C = 4 \times 1,25 = 5,0\ \text{mmol·L}^{-1}.
  $$

  Le calcul direct aurait donné $\dfrac{1,45}{0,48} \approx 3,0$ mmol·L⁻¹, valeur nettement trop faible.

  **À retenir.** La loi de Beer-Lambert n’est valable que pour des solutions diluées : on vérifie que l’absorbance mesurée est dans le domaine des étalons, sinon on dilue.
---
