---
titre: Exploiter une droite d’étalonnage
type: application
notion: Dosage par étalonnage
difficulte: Facile
ordre: 6

enonce: |
  Pour doser des ions cuivre, on a mesuré l’absorbance de cinq solutions étalons à $800$ nm.

  <div class="tableau-defilant">

  | $C$ (mmol·L⁻¹) | $10$ | $20$ | $30$ | $40$ | $50$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,12$ | $0,24$ | $0,36$ | $0,48$ | $0,60$ |

  </div>

  1. Montrer que ces mesures vérifient la loi de Beer-Lambert et donner l’équation de la droite d’étalonnage.
  2. Une solution S a une absorbance $A_\mathrm{S} = 0,42$. Déterminer sa concentration.
  3. Une solution T a une absorbance $A_\mathrm{T} = 1,05$. Pourquoi ne peut-on pas utiliser directement la droite ? On dilue T $5$ fois et on mesure $A = 0,21$. Calculer la concentration de T.

indices:
  - |
    Calcule $\dfrac{A}{C}$ pour chaque étalon : s’il est constant, $A = k \times C$.
  - |
    La valeur $1,05$ est en dehors du domaine des étalons ($A \leqslant 0,60$).

correction: |
  > **1. Démarche.** On vérifie que $\dfrac{A}{C}$ est constant, ce qui traduit une droite passant par l’origine.

  Pour chaque étalon, $\dfrac{A}{C} = 0,012$ L·mmol⁻¹ : l’absorbance est proportionnelle à la concentration. La droite d’étalonnage a pour équation $A = 0,012 \times C$, avec $C$ en mmol·L⁻¹.

  > **2. Démarche.** $A_\mathrm{S}$ est dans le domaine des étalons : on calcule $C = \dfrac{A}{k}$.

  $$
  C_\mathrm{S} = \frac{0,42}{0,012} = 35\ \text{mmol·L}^{-1}.
  $$

  > **3. Démarche.** On vérifie d’abord le domaine de validité, puis on utilise la mesure faite après dilution et on multiplie par le facteur de dilution.

  $A_\mathrm{T} = 1,05$ dépasse la plus grande absorbance des étalons ($0,60$) : rien ne garantit que la loi reste valable aussi loin. Après dilution :

  $$
  C_\text{diluée} = \frac{0,21}{0,012} = 17,5\ \text{mmol·L}^{-1}
  \qquad
  C_\mathrm{T} = 5 \times 17,5 \approx 88\ \text{mmol·L}^{-1}.
  $$

  **À retenir.** On lit une concentration sur une droite d’étalonnage seulement à l’intérieur du domaine des étalons. Sinon, on dilue d’un facteur connu et on n’oublie pas de multiplier le résultat par ce facteur.
---
