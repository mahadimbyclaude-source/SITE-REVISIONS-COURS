---
titre: L’eau au deuxième étage
type: application
notion: Relation de Bernoulli
difficulte: Moyen
ordre: 8

enonce: |
  Au rez-de-chaussée d’un immeuble, l’eau entre dans une canalisation à la pression $p_1 = 3,0 \times 10^{5}$ Pa et à la vitesse $v_1 = 1,0$ m·s⁻¹. Au deuxième étage, $6,0$ m plus haut, la canalisation est plus étroite et l’eau circule à $v_2 = 4,0$ m·s⁻¹. On néglige les frottements ; $\rho = 1\,000$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  1. Quel est le rapport des sections des deux canalisations ?
  2. Calculer la pression $p_2$ au deuxième étage.
  3. Quelle part de la diminution de pression est due à l’altitude ? À l’augmentation de vitesse ?
  4. Jusqu’à quelle hauteur, au maximum, l’eau pourrait-elle monter avec $p_1$ si elle était immobile partout et que la pression en haut valait $p_\text{atm} = 1,0 \times 10^{5}$ Pa ?

indices:
  - |
    $p_1 + \tfrac12\,\rho\,v_1^2 + \rho\,g\,z_1 = p_2 + \tfrac12\,\rho\,v_2^2 + \rho\,g\,z_2$.
  - |
    Statique : $p_1 - p_\text{atm} = \rho\,g\,h$.

correction: |
  > **1. Démarche.** $\dfrac{S_1}{S_2} = \dfrac{v_2}{v_1}$.

  La section est $4$ fois plus petite au deuxième étage.

  > **2. Démarche.** $p_2 = p_1 - \rho\,g\,(z_2 - z_1) - \tfrac12\,\rho\,(v_2^2 - v_1^2)$.

  $p_2 = 3,0 \times 10^{5} - 5,89 \times 10^{4} - 7,5 \times 10^{3} \approx 2,3 \times 10^{5}$ Pa.

  > **3. Démarche.** On compare les deux termes.

  Altitude : $5,9 \times 10^{4}$ Pa ; vitesse : $7,5 \times 10^{3}$ Pa. L’altitude est la cause principale.

  > **4. Démarche.** $h = \dfrac{p_1 - p_\text{atm}}{\rho\,g}$.

  $h = \dfrac{2,0 \times 10^{5}}{9\,810} \approx 20$ m.

  **À retenir.** La relation de Bernoulli relie pression, vitesse et altitude : monter ou accélérer un fluide se fait au détriment de sa pression.
---
