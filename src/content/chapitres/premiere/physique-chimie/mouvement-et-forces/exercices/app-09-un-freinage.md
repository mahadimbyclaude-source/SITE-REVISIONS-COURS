---
titre: Un freinage
type: application
notion: Somme des forces et variation de vitesse
difficulte: Moyen
ordre: 9

enonce: |
  Une voiture de $1\,300$ kg roule en ligne droite à $72$ km·h⁻¹. Le conducteur freine et la voiture s’arrête en $4,0$ s.

  1. Convertir la vitesse initiale en m·s⁻¹.
  2. Donner la direction, le sens et la valeur du vecteur $\Delta\vec{v}$ entre le début et la fin du freinage.
  3. En déduire la direction, le sens et la valeur de la somme des forces qui s’exercent sur la voiture pendant le freinage.
  4. Faire l’inventaire des forces qui s’exercent sur la voiture pendant le freinage. Lesquelles se compensent ?
  5. Sur route mouillée, la force de frottement de la route sur les pneus ne peut pas dépasser $4,0 \times 10^{3}$ N. Quelle est alors la durée minimale du freinage ?
  6. Un camion de $13$ t roule à la même vitesse. Ses freins exercent une force de $6,5 \times 10^{3}$ N. Combien de temps lui faut-il pour s’arrêter ? Conclure.

indices:
  - |
    Diviser par $3,6$ pour passer des km·h⁻¹ aux m·s⁻¹.
  - |
    $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$, donc $\Delta t \approx \dfrac{m\,\Delta v}{\sum F}$.

correction: |
  > **1. Démarche.** On divise par $3,6$.

  $72 \div 3,6 = 20$ m·s⁻¹.

  > **2. Démarche.** On soustrait la vitesse initiale de la vitesse finale, nulle.

  $\Delta\vec{v}$ est horizontal, dans la direction du mouvement, **de sens opposé au mouvement**, de valeur $\Delta v = 20$ m·s⁻¹.

  > **3. Démarche.** La somme des forces a la direction et le sens de $\Delta\vec{v}$, et pour valeur $m\,\dfrac{\Delta v}{\Delta t}$.

  $$
  \sum F \approx 1\,300 \times \frac{20}{4,0} = 6,5 \times 10^{3}\ \text{N}
  $$

  La somme des forces est horizontale, opposée au mouvement.

  > **4. Démarche.** On liste la Terre et tout ce qui touche la voiture.

  Le poids (vertical, vers le bas) et la réaction normale de la route (verticale, vers le haut) se compensent. Restent les frottements de la route sur les pneus, dus au freinage, et la résistance de l’air : tous deux sont opposés au mouvement, et leur somme vaut $6,5 \times 10^{3}$ N.

  > **5. Démarche.** La force de freinage étant limitée, on calcule la durée qu’il faut pour annuler la même vitesse.

  $$
  \Delta t \approx \frac{m\,\Delta v}{\sum F} = \frac{1\,300 \times 20}{4,0 \times 10^{3}} = 6,5\ \text{s}
  $$

  Sur route mouillée, le freinage dure au moins $6,5$ s au lieu de $4,0$ s : la distance d’arrêt augmente d’autant.

  > **6. Démarche.** Même calcul avec la masse du camion, $13\,000$ kg.

  $$
  \Delta t \approx \frac{13\,000 \times 20}{6,5 \times 10^{3}} = 40\ \text{s}
  $$

  Avec la même force, le camion, dix fois plus lourd, met dix fois plus de temps à s’arrêter : sa masse lui donne une grande **inertie**. C’est pourquoi les poids lourds ont besoin de freins bien plus puissants et doivent garder de grandes distances de sécurité.

  **À retenir.** Pendant un freinage, $\Delta\vec{v}$ et la somme des forces sont opposés au mouvement. La relation $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$ permet de calculer la force nécessaire, ou la durée d’arrêt quand la force est limitée.
---
