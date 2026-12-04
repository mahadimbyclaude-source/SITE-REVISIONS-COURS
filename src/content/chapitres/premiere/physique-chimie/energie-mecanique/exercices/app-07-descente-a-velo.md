---
titre: Une descente à vélo
type: application
notion: Théorème de l’énergie cinétique
difficulte: Moyen
ordre: 7

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹.

  Une cycliste ($80$ kg avec son vélo) se laisse descendre, sans pédaler, en partant à l’arrêt du haut d’une route en pente. Elle parcourt $150$ m de route et descend de $12$ m en altitude. Les frottements (air, roulement) équivalent à une force constante de $30$ N, opposée au mouvement.

  1. Faire l’inventaire des forces qui s’exercent sur le système {cycliste + vélo}.
  2. Calculer le travail de chacune de ces forces pendant la descente.
  3. À l’aide du théorème de l’énergie cinétique, calculer la vitesse de la cycliste en bas de la pente, en m·s⁻¹ puis en km·h⁻¹.
  4. Quelle vitesse aurait-elle atteinte sans frottements ?

indices:
  - |
    Le travail du poids ne dépend que de la différence d’altitude : $W(\vec{P}) = m\,g\,h$ pour une descente de hauteur $h$.
  - |
    La réaction de la route est perpendiculaire à la route, donc au déplacement.

correction: |
  > **1. Démarche.** On liste la Terre, la route et l’air.

  Le poids $\vec{P}$ (vertical, vers le bas), la réaction normale $\vec{R}$ de la route (perpendiculaire à la route) et les frottements $\vec{f}$ (opposés au mouvement).

  > **2. Démarche.** On calcule chaque travail avec la formule adaptée.

  $$
  W(\vec{P}) = m\,g\,h = 80 \times 9,81 \times 12 \approx 9,42 \times 10^{3}\ \text{J}
  $$

  $W(\vec{R}) = 0$ (force perpendiculaire au déplacement) et $W(\vec{f}) = -f \times L = -30 \times 150 = -4,50 \times 10^{3}$ J.

  > **3. Démarche.** On écrit le théorème de l’énergie cinétique, avec une énergie cinétique initiale nulle, puis on isole $v$.

  $$
  \frac{1}{2}\,m\,v^2 - 0 = 9,42 \times 10^{3} + 0 - 4,50 \times 10^{3} = 4,92 \times 10^{3}\ \text{J}
  $$

  $$
  v = \sqrt{\frac{2 \times 4,92 \times 10^{3}}{80}} \approx 11\ \text{m·s}^{-1}, \quad \text{soit environ } 40\ \text{km·h}^{-1}
  $$

  > **4. Démarche.** Sans frottements, seul le poids travaille ; la masse se simplifie.

  $$
  \frac{1}{2}\,m\,v^2 = m\,g\,h \quad \Longrightarrow \quad v = \sqrt{2\,g\,h} = \sqrt{2 \times 9,81 \times 12} \approx 15\ \text{m·s}^{-1}
  $$

  soit environ $55$ km·h⁻¹. Les frottements ont absorbé près de la moitié du travail du poids.

  **À retenir.** Pour appliquer le théorème de l’énergie cinétique, on calcule le travail de **chaque** force : le poids dépend de la hauteur descendue, les frottements de la longueur parcourue, et la réaction normale ne travaille pas.
---
