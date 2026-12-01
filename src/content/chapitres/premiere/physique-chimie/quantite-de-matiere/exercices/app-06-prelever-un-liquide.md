---
titre: Prélever un liquide
type: application
notion: Liquides et masse volumique
difficulte: Moyen
ordre: 6

enonce: |
  Données :

  | Liquide | Formule | Masse volumique |
  | --- | --- | --- |
  | cyclohexane | $\mathrm{C_6H_{12}}$ | $0,779$ g·mL⁻¹ |
  | éthanol | $\mathrm{C_2H_6O}$ | $0,789$ g·mL⁻¹ |
  | eau | $\mathrm{H_2O}$ | $1,00$ g·mL⁻¹ |

  Masses molaires atomiques, en g·mol⁻¹ : $\mathrm{H} : 1,0$ ; $\mathrm{C} : 12,0$ ; $\mathrm{O} : 16,0$.

  1. On prélève $25,0$ mL de cyclohexane avec une pipette jaugée. Calculer la masse prélevée, puis la quantité de matière de cyclohexane.
  2. On veut prélever $0,500$ mol d’éthanol. Quel volume faut-il mesurer ?
  3. Calculer le volume occupé par une mole d’eau liquide, puis par une mole d’éthanol liquide. Pourquoi ces deux volumes sont-ils différents, alors qu’une mole de n’importe quel gaz occupe le même volume (à température et pression données) ?

indices:
  - |
    On ne peut pas passer directement d’un volume de liquide à une quantité de matière : on passe par la masse. La masse volumique donne la masse, $m = \rho \times V$, puis $n = \dfrac{m}{M}$.
  - |
    Pour la question 2, fais le chemin inverse : $n$ donne la masse ($m = n \times M$), puis la masse donne le volume ($V = \dfrac{m}{\rho}$). Pour la question 3, compare la façon dont les molécules sont disposées dans un liquide et dans un gaz.

correction: |
  > **1. Démarche.** Pour un liquide mesuré en volume, on raisonne en deux étapes : la masse volumique transforme le volume en masse, puis la masse molaire transforme la masse en quantité de matière. Le volume est en mL et $\rho$ en g·mL⁻¹ : les unités sont cohérentes.

  $$
  m = \rho \times V = 0,779 \times 25,0 \approx 19,5\ \text{g}
  $$

  $M(\mathrm{C_6H_{12}}) = 6 \times 12,0 + 12 \times 1,0 = 84,0$ g·mol⁻¹, donc :

  $$
  n = \frac{m}{M} = \frac{19,475}{84,0} \approx 0,232\ \text{mol}.
  $$

  > **2. Démarche.** On fait le chemin inverse : la quantité de matière donne la masse, puis la masse donne le volume, car $\rho = \dfrac{m}{V}$ donne $V = \dfrac{m}{\rho}$.

  $M(\mathrm{C_2H_6O}) = 46,0$ g·mol⁻¹, donc $m = n \times M = 0,500 \times 46,0 = 23,0$ g, puis :

  $$
  V = \frac{m}{\rho} = \frac{23,0}{0,789} \approx 29,2\ \text{mL}.
  $$

  > **3. Démarche.** Une mole a une masse $M$ ; son volume s’obtient en divisant cette masse par la masse volumique.

  - Eau : $M = 18,0$ g·mol⁻¹, donc $V = \dfrac{18,0}{1,00} = 18,0$ mL.
  - Éthanol : $V = \dfrac{46,0}{0,789} \approx 58,3$ mL.

  Dans un liquide, les molécules sont **en contact** les unes avec les autres : le volume dépend donc de leur taille et de leur arrangement. Une molécule d’éthanol est plus grosse qu’une molécule d’eau, donc une mole d’éthanol occupe plus de place. Dans un gaz au contraire, les molécules sont très éloignées les unes des autres et leur taille ne compte presque pas : c’est pour cela qu’il existe un volume molaire commun à tous les gaz, mais pas aux liquides.

  **À retenir.** Pour un liquide pur, $n = \dfrac{\rho \times V}{M}$, avec $\rho$ et $V$ dans la même unité de volume. Le volume molaire $V_\mathrm{m}$ ne s’utilise que pour les gaz.
---
