---
titre: La distance de freinage
type: application
notion: Théorème de l’énergie cinétique
difficulte: Moyen
ordre: 6

enonce: |
  Une voiture de $1\,200$ kg freine en ligne droite sur une route horizontale sèche. Pendant le freinage, la route exerce une force de frottement constante de $7,2 \times 10^{3}$ N, opposée au mouvement.

  1. Faire l’inventaire des forces qui s’exercent sur la voiture pendant le freinage et préciser le travail de chacune.
  2. La voiture roule à $50$ km·h⁻¹. À l’aide du théorème de l’énergie cinétique, calculer la distance nécessaire pour s’arrêter.
  3. Reprendre le calcul à $70$ km·h⁻¹. La distance est-elle proportionnelle à la vitesse ?
  4. Sur route mouillée, la force de frottement n’est plus que de $4,8 \times 10^{3}$ N. Calculer la distance de freinage à $50$ km·h⁻¹.
  5. Que devient l’énergie cinétique de la voiture pendant le freinage ?

indices:
  - |
    Théorème de l’énergie cinétique : $E_\mathrm{c}(\text{arrêt}) - E_\mathrm{c}(\text{début}) = W(\vec{P}) + W(\vec{R}) + W(\vec{f})$.
  - |
    Sur une route horizontale, le poids et la réaction, perpendiculaires au déplacement, ne travaillent pas. On obtient $d = \dfrac{E_\mathrm{c}}{f}$.

correction: |
  > **1. Démarche.** On liste les forces et on regarde leur angle avec le déplacement.

  - Le poids $\vec{P}$, vertical : perpendiculaire au déplacement, travail **nul**.
  - La réaction normale de la route $\vec{R}$, verticale : travail **nul**.
  - La force de frottement $\vec{f}$, opposée au déplacement : travail **résistant**, $W = -f\,d$.

  > **2. Démarche.** On écrit le théorème de l’énergie cinétique entre le début du freinage et l’arrêt, puis on isole $d$.

  $v = 50 \div 3,6 \approx 13,9$ m·s⁻¹, donc $E_\mathrm{c} = \dfrac{1}{2} \times 1\,200 \times 13,9^2 \approx 1,16 \times 10^{5}$ J.

  $$
  0 - E_\mathrm{c} = -f\,d \quad \Longrightarrow \quad d = \frac{E_\mathrm{c}}{f} = \frac{1,16 \times 10^{5}}{7,2 \times 10^{3}} \approx 16\ \text{m}
  $$

  > **3. Démarche.** Même calcul avec $v = 70 \div 3,6 \approx 19,4$ m·s⁻¹.

  $$
  E_\mathrm{c} = \frac{1}{2} \times 1\,200 \times 19,4^2 \approx 2,27 \times 10^{5}\ \text{J}, \qquad d = \frac{2,27 \times 10^{5}}{7,2 \times 10^{3}} \approx 32\ \text{m}
  $$

  La vitesse a été multipliée par $1,4$, mais la distance par environ $2$ : elle n’est pas proportionnelle à la vitesse, mais à son **carré**, comme l’énergie cinétique.

  > **4. Démarche.** Même énergie cinétique qu’à la question 2, mais une force plus faible.

  $$
  d = \frac{1,16 \times 10^{5}}{4,8 \times 10^{3}} \approx 24\ \text{m}
  $$

  La distance de freinage augmente de moitié sur route mouillée.

  > **5. Démarche.** On cherche où passe l’énergie perdue par le travail des frottements.

  L’énergie cinétique est **dissipée sous forme thermique** : disques et plaquettes de frein, pneus et route s’échauffent.

  **À retenir.** Le théorème de l’énergie cinétique donne la distance de freinage $d = \dfrac{E_\mathrm{c}}{f}$ : elle est proportionnelle au carré de la vitesse et inversement proportionnelle à la force de freinage.
---
