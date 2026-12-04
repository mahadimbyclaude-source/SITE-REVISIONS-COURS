---
titre: Le concert en plein air
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - ondes-mecaniques
ordre: 5

enonce: |
  Données : célérité du son dans l’air à $20$ °C, $v = 340$ m·s⁻¹ ; célérité de la lumière et des ondes radio, $c = 3,0 \times 10^{8}$ m·s⁻¹.

  Lors d’un concert en plein air, une spectatrice se trouve à $170$ m de la scène.

  1. Avec quel retard entend-elle le son émis par la scène ? Que remarque-t-elle en regardant le batteur ?
  2. Pour mieux sonoriser le fond du public, on installe une tour de haut-parleurs à $100$ m de la scène, entre la scène et la spectatrice. Les haut-parleurs reçoivent le signal par câble, de façon quasi instantanée. Calculer l’instant où la spectatrice entend le son de la tour, puis celui où elle entend le son venu directement de la scène. Quel problème cela pose-t-il ?
  3. Quel retard faut-il appliquer au signal envoyé à la tour pour que les deux sons arrivent en même temps ?
  4. Le concert est retransmis en direct à la radio. Un auditeur se trouve à $1\,000$ km. Il entend le son capté par un micro posé sur la scène et transmis par ondes radio. L’entend-il avant ou après la spectatrice ?
  5. Calculer la longueur d’onde d’une note grave de la basse ($55$ Hz) et d’un son aigu de cymbale ($10$ kHz). Ces deux sons, émis en même temps, arrivent-ils en même temps à la spectatrice ?
  6. Le soir, la température atteint $30$ °C et la célérité du son vaut $349$ m·s⁻¹. Le retard réglé à la question 3 est-il encore adapté ?

indices:
  - |
    $\tau = \dfrac{d}{v}$.
  - |
    Le son de la tour part de la tour au même instant que le son de la scène part de la scène.
  - |
    La célérité du son dans l’air ne dépend pas de sa fréquence.

correction: |
  > **Démarche générale.** On compare les durées de trajet des différents signaux (son direct, son de la tour, ondes radio) jusqu’à l’auditeur, en appliquant $\tau = \dfrac{d}{v}$ à chacun.

  > **1. Démarche.** $\tau = \dfrac{d}{v}$.

  $$
  \tau = \frac{170}{340} = 0,50\ \text{s}
  $$

  La lumière arrivant quasi instantanément, elle voit les baguettes frapper les fûts une demi-seconde avant d’entendre les coups : le son paraît décalé.

  > **2. Démarche.** Le son de la tour part de la tour (à $70$ m de la spectatrice) dès l’émission ; le son direct part de la scène.

  $$
  t_\text{tour} = \frac{70}{340} \approx 0,21\ \text{s}, \qquad t_\text{scène} = 0,50\ \text{s}
  $$

  La spectatrice entend chaque note deux fois, à $0,29$ s d’intervalle : un effet d’écho très gênant.

  > **3. Démarche.** Il faut que le son de la tour parte de la tour au moment où le son direct y arrive.

  $$
  \tau_\text{tour} = \frac{100}{340} \approx 0,29\ \text{s}
  $$

  On retarde donc électroniquement le signal de la tour de $0,29$ s.

  > **4. Démarche.** On calcule la durée de trajet des ondes radio.

  $$
  \tau_\text{radio} = \frac{1,0 \times 10^{6}}{3,0 \times 10^{8}} \approx 3,3 \times 10^{-3}\ \text{s}
  $$

  L’auditeur à $1\,000$ km entend le concert environ $0,5$ s **avant** la spectatrice située à $170$ m de la scène.

  > **5. Démarche.** $\lambda = \dfrac{v}{f}$.

  $$
  \lambda_\text{basse} = \frac{340}{55} \approx 6,2\ \text{m}, \qquad \lambda_\text{cymbale} = \frac{340}{1,0 \times 10^{4}} = 3,4 \times 10^{-2}\ \text{m}
  $$

  Ces longueurs d’onde sont très différentes, mais la célérité est la même pour toutes les fréquences : les deux sons arrivent **en même temps**. Heureusement, sinon la musique serait déformée avec la distance.

  > **6. Démarche.** On recalcule le retard idéal avec la nouvelle célérité.

  $\tau = \dfrac{100}{349} \approx 0,287$ s au lieu de $0,294$ s : l’écart, de l’ordre de $7$ ms, est imperceptible. Le réglage reste adapté.

  **À retenir.** Le retard $\tau = \dfrac{d}{v}$ dépend de la distance et de la célérité, qui dépend du milieu (et un peu de sa température) mais pas de la fréquence. Les ondes radio, bien plus rapides que le son, transmettent l’information quasi instantanément.
---
