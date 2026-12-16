---
titre: Contrôler un sérum physiologique
type: application
notion: Conductimétrie
difficulte: Moyen
ordre: 4

enonce: |
  L’étiquette d’un sérum physiologique indique $9$ g·L⁻¹ de chlorure de sodium ($M = 58,5$ g·mol⁻¹). Pour le vérifier, on dilue le sérum $50$ fois, puis on mesure la conductivité de solutions étalons de chlorure de sodium :

  | $c$ (mmol·L⁻¹) | $1,0$ | $2,0$ | $3,0$ | $4,0$ | $5,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $\sigma$ (mS·m⁻¹) | $12,6$ | $25,3$ | $37,9$ | $50,6$ | $63,2$ |

  La solution diluée a une conductivité de $40,4$ mS·m⁻¹.

  1. Pourquoi faut-il diluer le sérum ?
  2. Déterminer la relation entre $\sigma$ et $c$.
  3. En déduire la concentration de la solution diluée, puis celle du sérum.
  4. Calculer la concentration en masse du sérum et conclure.

indices:
  - |
    La loi de Kohlrausch n’est valable que pour des solutions diluées.
  - |
    Concentration en masse $= c \times M$.

correction: |
  > **1. Démarche.** Domaine de validité.

  La loi de Kohlrausch, et donc la proportionnalité, ne vaut que pour des solutions diluées ; la concentration du sérum, environ $0,15$ mol·L⁻¹, est trop grande et sort du domaine des étalons.

  > **2. Démarche.** Rapport $\dfrac{\sigma}{c}$.

  $\dfrac{\sigma}{c} \approx 12,64$ mS·m⁻¹ par mmol·L⁻¹ : $\sigma = 12,64\,c$.

  > **3. Démarche.** $c = \dfrac{\sigma}{12,64}$, puis $\times 50$.

  $c_\text{dil} = \dfrac{40,4}{12,64} \approx 3,20$ mmol·L⁻¹, et $c_\text{sérum} = 50 \times 3,20 = 160$ mmol·L⁻¹ $= 0,160$ mol·L⁻¹.

  > **4. Démarche.** $c_m = c \times M$.

  $c_m = 0,160 \times 58,5 \approx 9,4$ g·L⁻¹, en accord avec l’étiquette, compte tenu des incertitudes de mesure (environ $4$ % d’écart).

  **À retenir.** Un dosage par étalonnage conductimétrique se mène comme en spectrophotométrie ; on n’oublie pas le facteur de dilution.
---
