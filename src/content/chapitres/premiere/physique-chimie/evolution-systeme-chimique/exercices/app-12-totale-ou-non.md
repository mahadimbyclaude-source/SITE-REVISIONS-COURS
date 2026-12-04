---
titre: Transformation totale ou non ?
type: application
notion: Avancement final
difficulte: Moyen
ordre: 12

enonce: |
  **Situation 1.** Dans un réacteur, on introduit $1,0$ mol de diazote et $3,0$ mol de dihydrogène, qui réagissent selon $\mathrm{N_2} + 3\,\mathrm{H_2} \to 2\,\mathrm{NH_3}$. Quand le système n’évolue plus, on mesure $0,40$ mol d’ammoniac.

  1. Calculer l’avancement maximal.
  2. Calculer l’avancement final $x_\mathrm{f}$ à partir de la mesure.
  3. La transformation est-elle totale ? Donner la composition de l’état final.

  **Situation 2.** On fait réagir $0,010$ mol de zinc avec un excès d’ions $\mathrm{H^+}$ selon $\mathrm{Zn} + 2\,\mathrm{H^+} \to \mathrm{Zn^{2+}} + \mathrm{H_2}$. À la fin, on recueille $240$ mL de dihydrogène ($V_\mathrm{m} = 24,0$ L·mol⁻¹).

  4. La transformation est-elle totale ?

indices:
  - |
    L’avancement maximal se calcule avec les quantités initiales ; l’avancement final se déduit d’une quantité mesurée à la fin : ici $n_\mathrm{f}(\mathrm{NH_3}) = 2x_\mathrm{f}$.
  - |
    La transformation est totale si $x_\mathrm{f} = x_{\max}$. Pour la situation 2, convertis le volume en quantité de matière avec $n = \dfrac{V}{V_\mathrm{m}}$.

correction: |
  > **1. Démarche.** On cherche l’avancement qui épuiserait chaque réactif et on garde le plus petit.

  $\dfrac{1,0}{1} = 1,0$ mol pour le diazote et $\dfrac{3,0}{3} = 1,0$ mol pour le dihydrogène : le mélange est stœchiométrique et $x_{\max} = 1,0$ mol. Si la transformation était totale, il se formerait $2,0$ mol d’ammoniac.

  > **2. Démarche.** La quantité finale d’ammoniac est égale à $2x_\mathrm{f}$ : on en déduit $x_\mathrm{f}$.

  $$
  2x_\mathrm{f} = 0,40
  \quad\text{donc}\quad
  x_\mathrm{f} = 0,20\ \text{mol}.
  $$

  > **3. Démarche.** On compare $x_\mathrm{f}$ et $x_{\max}$, puis on remplace $x$ par $x_\mathrm{f}$ dans le tableau d’avancement.

  $x_\mathrm{f} = 0,20$ mol $< x_{\max} = 1,0$ mol : la transformation n’est **pas totale**. Elle s’arrête alors qu’il reste des deux réactifs :

  - $n(\mathrm{N_2}) = 1,0 - 0,20 = 0,80$ mol ;
  - $n(\mathrm{H_2}) = 3,0 - 3 \times 0,20 = 2,4$ mol ;
  - $n(\mathrm{NH_3}) = 0,40$ mol.

  > **4. Démarche.** On calcule l’avancement maximal (zinc limitant, puisque les ions sont en excès) et l’avancement final à partir du volume mesuré, puis on les compare.

  $x_{\max} = 0,010$ mol. Le gaz recueilli correspond à :

  $$
  n(\mathrm{H_2}) = \frac{0,240}{24,0} = 0,010\ \text{mol} = x_\mathrm{f}.
  $$

  $x_\mathrm{f} = x_{\max}$ : la transformation est totale, tout le zinc a réagi.

  **À retenir.** $x_{\max}$ se calcule à partir de l’état initial, $x_\mathrm{f}$ se mesure à l’état final. Si $x_\mathrm{f} = x_{\max}$, la transformation est totale ; si $x_\mathrm{f} < x_{\max}$, elle s’arrête avant l’épuisement du réactif limitant.
---
