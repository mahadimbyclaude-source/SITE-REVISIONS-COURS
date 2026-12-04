---
titre: Le condensateur plan
type: application
notion: Champ électrostatique
difficulte: Moyen
ordre: 9

enonce: |
  Deux plaques métalliques horizontales, distantes de $d = 5,0$ cm, sont soumises à une tension $U = 1,5$ kV. La plaque du haut est reliée à la borne positive.

  Données : $e = 1,6 \times 10^{-19}$ C ; $m_e = 9,11 \times 10^{-31}$ kg ; $g = 9,81$ N·kg⁻¹.

  1. Donner les caractéristiques du champ électrostatique entre les plaques (direction, sens, valeur).
  2. Un électron se trouve entre les plaques. Donner les caractéristiques de la force électrostatique qu’il subit.
  3. Comparer cette force au poids de l’électron. Conclure.
  4. Un grain de pollen de masse $m = 1,0 \times 10^{-12}$ kg porte un excès de $20$ électrons. Comparer la force électrostatique qu’il subit à son poids.
  5. Quelle tension faudrait-il appliquer pour que la force électrostatique compense exactement le poids du grain de pollen ?

indices:
  - |
    $E = \dfrac{U}{d}$ avec $U$ en volts et $d$ en mètres ; le champ va de la plaque positive vers la plaque négative.
  - |
    $F = |q|\,E$ ; pour compenser le poids, il faut $|q|\,\dfrac{U}{d} = mg$.

correction: |
  > **1. Démarche.** Le champ entre les armatures d’un condensateur plan est uniforme, perpendiculaire aux plaques, orienté de la plaque positive vers la plaque négative.

  Direction verticale, sens **vers le bas** (de la plaque du haut, positive, vers celle du bas), valeur

  $$
  E = \frac{U}{d} = \frac{1,5 \times 10^{3}}{5,0 \times 10^{-2}} = 3,0 \times 10^{4}\ \text{V·m}^{-1}
  $$

  > **2. Démarche.** On applique $\vec{F} = q\,\vec{E}$ avec $q = -e$.

  La force est verticale, dirigée **vers le haut** (vers la plaque positive), de valeur

  $$
  F = e\,E = 1,6 \times 10^{-19} \times 3,0 \times 10^{4} = 4,8 \times 10^{-15}\ \text{N}
  $$

  > **3. Démarche.** On calcule le poids, puis le quotient des deux forces.

  $P = m_e\,g = 9,11 \times 10^{-31} \times 9,81 \approx 8,9 \times 10^{-30}$ N, et

  $$
  \frac{F}{P} \approx \frac{4,8 \times 10^{-15}}{8,9 \times 10^{-30}} \approx 5 \times 10^{14}
  $$

  Le poids de l’électron est totalement négligeable devant la force électrostatique.

  > **4. Démarche.** On calcule la charge du grain, la force électrostatique, puis le poids.

  $|q| = 20\,e = 3,2 \times 10^{-18}$ C, d’où $F = |q|\,E = 3,2 \times 10^{-18} \times 3,0 \times 10^{4} = 9,6 \times 10^{-14}$ N.

  $P = m\,g = 1,0 \times 10^{-12} \times 9,81 \approx 9,8 \times 10^{-12}$ N.

  Cette fois, le poids est environ $100$ fois plus grand que la force électrostatique : pour un objet de cette masse, le poids n’est plus négligeable.

  > **5. Démarche.** On écrit l’égalité des valeurs des deux forces et on isole $U$.

  $$
  |q|\,\frac{U}{d} = m\,g
  \quad\Longrightarrow\quad
  U = \frac{m\,g\,d}{|q|} = \frac{1,0 \times 10^{-12} \times 9,81 \times 5,0 \times 10^{-2}}{3,2 \times 10^{-18}} \approx 1,5 \times 10^{5}\ \text{V}
  $$

  Il faudrait environ $150$ kV, cent fois plus que la tension appliquée. La force électrostatique est dirigée vers le haut, puisque le grain est chargé négativement : elle peut bien compenser le poids.

  **À retenir.** Dans un condensateur plan, $E = \dfrac{U}{d}$. Pour un électron, le poids est toujours négligeable devant la force électrostatique ; pour un objet plus lourd, il faut comparer les deux forces avant de conclure.
---
