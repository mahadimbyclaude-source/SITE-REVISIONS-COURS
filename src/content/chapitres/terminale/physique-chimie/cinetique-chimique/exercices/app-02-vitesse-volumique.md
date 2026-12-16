---
titre: Calculer une vitesse volumique
type: application
notion: Vitesse volumique
difficulte: Moyen
ordre: 2

enonce: |
  On suit la formation du diiode $\mathrm{I_2}$ au cours d’une transformation lente, à volume constant :

  | $t$ (min) | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $15$ | $20$ | $30$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $[\mathrm{I_2}]$ (mmol·L⁻¹) | $0$ | $3,3$ | $5,5$ | $7,0$ | $8,0$ | $8,7$ | $9,5$ | $9,8$ | $10,0$ |

  1. Donner la définition de la vitesse volumique d’apparition du diiode.
  2. Estimer cette vitesse au début (entre $0$ et $2$ min), puis vers $t = 9$ min (entre $8$ et $10$ min).
  3. Comment évolue la vitesse ? Pourquoi ?
  4. La tangente à la courbe en $t = 0$ passe par le point ($5,0$ min ; $10$ mmol·L⁻¹). En déduire la vitesse initiale exacte. Pourquoi diffère-t-elle de l’estimation de la question 2 ?

indices:
  - |
    $v_\text{app} = \dfrac{\mathrm{d}[\mathrm{I_2}]}{\mathrm{d}t}$, approchée par $\dfrac{\Delta [\mathrm{I_2}]}{\Delta t}$ sur un petit intervalle.
  - |
    La pente de la tangente en $t = 0$ vaut $\dfrac{10 - 0}{5,0 - 0}$.

correction: |
  > **1. Démarche.** Définition.

  $v_\text{app}(\mathrm{I_2}) = \dfrac{\mathrm{d}[\mathrm{I_2}]}{\mathrm{d}t}$ : la pente de la tangente à la courbe $[\mathrm{I_2}] = f(t)$.

  > **2. Démarche.** $\dfrac{\Delta [\mathrm{I_2}]}{\Delta t}$.

  Entre $0$ et $2$ min : $\dfrac{3,3}{2} \approx 1,7$ mmol·L⁻¹·min⁻¹. Entre $8$ et $10$ min : $\dfrac{0,7}{2} \approx 0,35$ mmol·L⁻¹·min⁻¹.

  > **3. Démarche.** On compare.

  La vitesse diminue au cours du temps : les réactifs s’épuisent, et leurs concentrations, qui sont un facteur cinétique, diminuent.

  > **4. Démarche.** Pente de la tangente.

  $v_0 = \dfrac{10}{5,0} = 2,0$ mmol·L⁻¹·min⁻¹. L’estimation sur $[0 \,;\, 2]$ min est une vitesse moyenne, plus faible car la vitesse diminue déjà pendant ces deux minutes.

  **À retenir.** La vitesse volumique est une dérivée : la pente de la tangente. Un taux de variation sur un intervalle n’en donne qu’une valeur moyenne.
---
