---
titre: Un sirop trop coloré
type: application
notion: Spectrophotométrie
difficulte: Moyen
ordre: 10

enonce: |
  Un sirop de menthe contient le colorant bleu brillant E133 ($M = 793$ g·mol⁻¹), dont le coefficient d’absorption molaire vaut $\varepsilon = 1,3 \times 10^{5}$ L·mol⁻¹·cm⁻¹ à $630$ nm. On utilise une cuve de $1,0$ cm.

  1. Le sirop pur sature le spectrophotomètre. Pourquoi ?
  2. On dilue le sirop $20$ fois ; l’absorbance à $630$ nm vaut alors $0,55$. Calculer la concentration du colorant dans la solution diluée, puis dans le sirop.
  3. En déduire la concentration en masse du colorant dans le sirop, en mg·L⁻¹.
  4. Quelle absorbance aurait eue le sirop pur, si la loi restait valable ? Commenter.

indices:
  - |
    $C = \dfrac{A}{\varepsilon\,\ell}$, puis multiplier par le facteur de dilution.
  - |
    Une absorbance de $2$ signifie que seulement $1$ % de la lumière est transmise.

correction: |
  > **1. Démarche.** On estime l’ordre de grandeur de l’absorbance.

  Le colorant est très absorbant ($\varepsilon$ élevé) : l’absorbance du sirop pur est trop grande, presque toute la lumière est absorbée et l’appareil ne peut plus la mesurer.

  > **2. Démarche.** $C_\text{dil} = \dfrac{A}{\varepsilon\,\ell}$, puis $\times 20$.

  $C_\text{dil} = \dfrac{0,55}{1,3 \times 10^{5}} \approx 4,2 \times 10^{-6}$ mol·L⁻¹ et $C = 20 \times C_\text{dil} \approx 8,5 \times 10^{-5}$ mol·L⁻¹.

  > **3. Démarche.** $c_m = C \times M$.

  $c_m \approx 8,5 \times 10^{-5} \times 793 \approx 6,7 \times 10^{-2}$ g·L⁻¹ $= 67$ mg·L⁻¹.

  > **4. Démarche.** $A = 20 \times 0,55$.

  $A = 11$ : seule une fraction $10^{-11}$ de la lumière traverserait la cuve, ce qui est impossible à mesurer. Il fallait bien diluer.

  **À retenir.** Pour une espèce très absorbante, on dilue jusqu’à obtenir une absorbance mesurable (inférieure à $1,5$ environ), puis on remonte à la concentration initiale.
---
