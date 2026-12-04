---
titre: Ne jamais remonter sans souffler
type: application
notion: Loi de Mariotte
difficulte: Moyen
ordre: 8

enonce: |
  Un plongeur respire, grâce à sa bouteille, de l’air à la pression de l’eau qui l’entoure. À $10$ m de profondeur, ses poumons contiennent $6,0$ L d’air.

  Données : $P_\text{atm} = 1,013 \times 10^{5}$ Pa ; $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  1. Calculer la pression de l’eau à $10$ m de profondeur.
  2. Le plongeur remonte en bloquant sa respiration. Quel volume l’air de ses poumons occuperait-il à la surface ? On suppose la température constante.
  3. La capacité maximale des poumons est d’environ $7$ L. Conclure sur le danger.
  4. À l’inverse, un apnéiste (qui plonge sans bouteille) remplit ses poumons de $6,0$ L d’air à la surface. Quel est le volume de cet air à $10$ m de profondeur ?

indices:
  - |
    $P = P_\text{atm} + \rho\,g\,h$.
  - |
    La quantité d’air est fixée et la température constante : $P_1\,V_1 = P_2\,V_2$.

correction: |
  > **1. Démarche.** On applique la loi de la statique des fluides entre la surface et le plongeur.

  $$
  P_1 = P_\text{atm} + \rho\,g\,h = 1,013 \times 10^{5} + 1,0 \times 10^{3} \times 9,81 \times 10 \approx 1,99 \times 10^{5}\ \text{Pa}
  $$

  > **2. Démarche.** La quantité d’air est fixée (respiration bloquée) et la température constante : on applique la loi de Mariotte entre le fond et la surface.

  $$
  V_2 = \frac{P_1\,V_1}{P_2} = \frac{1,99 \times 10^{5} \times 6,0}{1,013 \times 10^{5}} \approx 11,8\ \text{L}
  $$

  > **3. Démarche.** On compare le volume obtenu à la capacité des poumons.

  L’air voudrait occuper près de $12$ L, bien plus que les $7$ L que peuvent contenir les poumons : ceux-ci seraient distendus et pourraient se déchirer (surpression pulmonaire). Le plongeur doit expirer continuellement en remontant.

  > **4. Démarche.** Même loi, en sens inverse : la pression augmente, le volume diminue.

  $$
  V_2 = \frac{P_\text{atm} \times 6,0}{1,99 \times 10^{5}} = \frac{1,013 \times 10^{5} \times 6,0}{1,99 \times 10^{5}} \approx 3,1\ \text{L}
  $$

  Les poumons de l’apnéiste sont comprimés à environ la moitié de leur volume ; à la remontée, ils retrouvent leur volume initial, sans danger.

  **À retenir.** La pression de l’eau augmente avec la profondeur ; d’après la loi de Mariotte, le volume d’une quantité d’air fixée varie en sens inverse. Les variations sont les plus fortes près de la surface : de $10$ m à $0$ m, le volume double.
---
