---
titre: Estimer un pouvoir calorifique
type: application
notion: Énergie de combustion
difficulte: Moyen
ordre: 10

enonce: |
  Pour estimer le pouvoir calorifique de l’éthanol, un élève place une lampe à alcool sous une canette en aluminium contenant $m_\text{eau} = 200$ g d’eau. La température de l’eau passe de $18,0$ °C à $43,0$ °C, pendant que la masse de la lampe diminue de $1,50$ g.

  Données : énergie nécessaire pour élever de $1$ °C la température de $1$ g d’eau : $c_\text{eau} = 4,18$ J·g⁻¹·°C⁻¹ ; pouvoir calorifique de l’éthanol donné par les tables : $26,8$ kJ·g⁻¹.

  1. Calculer l’énergie reçue par l’eau.
  2. En déduire une estimation du pouvoir calorifique de l’éthanol.
  3. Comparer à la valeur des tables, en calculant le pourcentage de l’énergie libérée qui a effectivement chauffé l’eau.
  4. Proposer trois raisons à cet écart, et une amélioration du dispositif.
  5. En supposant que toute l’énergie libérée chauffe l’eau, quelle masse d’éthanol faudrait-il brûler pour porter $1,0$ L d’eau de $20$ °C à $100$ °C ?

indices:
  - |
    $Q = m_\text{eau} \times c_\text{eau} \times \Delta T$, avec $\Delta T$ l’élévation de température.
  - |
    $PC \approx \dfrac{Q}{m_\text{éthanol}}$ ; attention aux unités (J ou kJ).

correction: |
  > **1. Démarche.** On calcule l’élévation de température, puis l’énergie reçue par l’eau.

  $\Delta T = 43,0 - 18,0 = 25,0$ °C.

  $$
  Q = m_\text{eau} \times c_\text{eau} \times \Delta T = 200 \times 4,18 \times 25,0 = 20\,900\ \text{J} = 20,9\ \text{kJ}
  $$

  > **2. Démarche.** On suppose que toute l’énergie libérée par l’éthanol brûlé est passée dans l’eau, et on la rapporte à la masse brûlée.

  $$
  PC_\text{exp} \approx \frac{Q}{m_\text{éthanol}} = \frac{20,9}{1,50} \approx 13,9\ \text{kJ·g}^{-1}
  $$

  > **3. Démarche.** On calcule l’énergie réellement libérée par $1,50$ g d’éthanol, puis la part reçue par l’eau.

  L’éthanol brûlé a libéré environ $1,50 \times 26,8 = 40,2$ kJ, dont l’eau n’a reçu que $20,9$ kJ :

  $$
  \frac{20,9}{40,2} \approx 0,52
  $$

  Seuls $52$ % environ de l’énergie libérée ont chauffé l’eau : la valeur expérimentale est environ deux fois trop faible.

  > **4. Démarche.** On cherche où est passée l’énergie qui n’a pas chauffé l’eau.

  - Une grande partie de l’énergie chauffe l’air autour de la flamme et s’échappe sur les côtés.
  - La canette elle-même s’échauffe, et l’eau chaude cède de l’énergie à l’air pendant l’expérience.
  - La combustion peut être incomplète (flamme jaune, suies sous la canette) : elle libère alors moins d’énergie.

  Amélioration : entourer la flamme et la canette d’un écran (cheminée) pour limiter les pertes, placer la canette juste au-dessus de la flamme, agiter l’eau, ou utiliser un calorimètre.

  > **5. Démarche.** On calcule l’énergie nécessaire pour chauffer l’eau ($1,0$ L d’eau a une masse de $1\,000$ g), puis la masse d’éthanol qui la libère.

  $$
  Q = 1\,000 \times 4,18 \times (100 - 20) = 334\,400\ \text{J} \approx 334\ \text{kJ}
  $$

  $$
  m = \frac{Q}{PC} \approx \frac{334}{26,8} \approx 12,5\ \text{g}
  $$

  Avec un dispositif comme celui de l’élève, qui ne transmet qu’environ la moitié de l’énergie, il en faudrait environ deux fois plus.

  **À retenir.** On estime un pouvoir calorifique en mesurant l’énergie reçue par de l’eau, $Q = m\,c\,\Delta T$, que l’on divise par la masse de combustible brûlée. Le résultat est sous-estimé, à cause des pertes d’énergie vers l’extérieur.
---
