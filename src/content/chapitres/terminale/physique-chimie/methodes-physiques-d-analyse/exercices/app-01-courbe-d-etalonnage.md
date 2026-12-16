---
titre: Tracer et exploiter une courbe d’étalonnage
type: application
notion: Spectrophotométrie
difficulte: Facile
ordre: 1

enonce: |
  On mesure, à $800$ nm, l’absorbance de solutions étalons de sulfate de cuivre :

  | $C$ (mmol·L⁻¹) | $2,0$ | $4,0$ | $6,0$ | $8,0$ | $10,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,12$ | $0,24$ | $0,36$ | $0,48$ | $0,60$ |

  1. Les mesures vérifient-elles la loi de Beer-Lambert ? Déterminer le coefficient $k$ tel que $A = k\,C$.
  2. Une solution inconnue a une absorbance de $0,42$. Calculer sa concentration.
  3. Une autre solution donne $A = 1,9$. Peut-on utiliser la courbe ? Que faire ?

indices:
  - |
    Calculer le rapport $\dfrac{A}{C}$ pour chaque étalon.
  - |
    La loi n’est vérifiée que dans le domaine des étalons, et pour des solutions diluées.

correction: |
  > **1. Démarche.** On calcule $\dfrac{A}{C}$.

  Le rapport vaut $0,060$ L·mmol⁻¹ pour tous les étalons : $A$ est proportionnelle à $C$, la loi est vérifiée, avec $k = 0,060$ L·mmol⁻¹.

  > **2. Démarche.** $C = \dfrac{A}{k}$.

  $C = \dfrac{0,42}{0,060} = 7,0$ mmol·L⁻¹.

  > **3. Démarche.** On compare au domaine d’étalonnage.

  Non : $1,9$ est en dehors du domaine ($A \leq 0,60$), et la proportionnalité n’est plus garantie. On dilue la solution (par exemple $5$ fois), on mesure son absorbance, puis on multiplie la concentration trouvée par $5$.

  **À retenir.** Une courbe d’étalonnage ne s’utilise que dans le domaine des étalons ; au-delà, on dilue.
---
