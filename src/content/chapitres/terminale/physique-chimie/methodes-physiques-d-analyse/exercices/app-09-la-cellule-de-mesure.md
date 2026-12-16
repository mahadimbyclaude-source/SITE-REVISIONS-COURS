---
titre: La cellule de mesure
type: application
notion: Conductimétrie
difficulte: Moyen
ordre: 9

enonce: |
  Une cellule conductimétrique est formée de deux plaques de surface $S = 1,0$ cm², distantes de $L = 1,0$ cm. Plongée dans une solution de chlorure de sodium, elle mesure une conductance $G = 1,26$ mS.

  Données : $\lambda(\mathrm{Na^+}) = 5,01$ mS·m²·mol⁻¹ ; $\lambda(\mathrm{Cl^-}) = 7,63$ mS·m²·mol⁻¹.

  1. Calculer la conductivité de la solution, en S·m⁻¹.
  2. En déduire la concentration de la solution, en mol·L⁻¹.
  3. On rapproche les plaques à $0,50$ cm. Que devient la conductance ? La conductivité ?

indices:
  - |
    $G = \sigma\,\dfrac{S}{L}$, avec $S$ en m² et $L$ en m.
  - |
    La conductivité caractérise la solution ; la conductance dépend aussi de la cellule.

correction: |
  > **1. Démarche.** $\sigma = G\,\dfrac{L}{S}$, avec $S = 1,0 \times 10^{-4}$ m² et $L = 1,0 \times 10^{-2}$ m.

  $\sigma = 1,26 \times 10^{-3} \times \dfrac{1,0 \times 10^{-2}}{1,0 \times 10^{-4}} = 0,126$ S·m⁻¹.

  > **2. Démarche.** $c = \dfrac{\sigma}{\lambda(\mathrm{Na^+}) + \lambda(\mathrm{Cl^-})}$.

  $c = \dfrac{126 \text{ mS·m}^{-1}}{12,64 \text{ mS·m}^2\text{·mol}^{-1}} \approx 10,0$ mol·m⁻³ $= 1,0 \times 10^{-2}$ mol·L⁻¹.

  > **3. Démarche.** $G$ est inversement proportionnelle à $L$.

  La conductance double ($2,52$ mS) ; la conductivité, propre à la solution, ne change pas.

  **À retenir.** La conductance dépend de la cellule ($\dfrac{S}{L}$) ; la conductivité ne dépend que de la solution. C’est pourquoi on étalonne la cellule avant de mesurer.
---
