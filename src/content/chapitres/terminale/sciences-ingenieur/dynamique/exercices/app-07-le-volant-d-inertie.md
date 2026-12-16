---
titre: Stocker de l’énergie dans un volant
type: application
notion: Énergie cinétique
difficulte: Moyen
ordre: 7

enonce: |
  Un volant d’inertie de moment d’inertie $J = 0,40$ kg·m² tourne à $3\,000$ tr/min.

  1. Calculer l’énergie cinétique qu’il stocke.
  2. À quelle vitesse une voiture d’une tonne aurait-elle la même énergie cinétique ?
  3. Le volant restitue de l’énergie en ralentissant jusqu’à $1\,500$ tr/min. Quelle fraction de son énergie a-t-il restituée ?
  4. Il fournit cette énergie à une puissance constante de $2,0$ kW. Pendant combien de temps ?

indices:
  - |
    $E_c = \dfrac{1}{2}\,J\,\omega^2$, avec $\omega$ en rad·s⁻¹.
  - |
    L’énergie varie comme $\omega^2$ : diviser la vitesse par $2$ divise l’énergie par $4$.

correction: |
  > **1. Démarche.** $\omega = 314$ rad·s⁻¹, puis $E_c = \dfrac{1}{2}\,J\,\omega^2$.

  $E_c = \dfrac{1}{2} \times 0,40 \times 314^2 \approx 19\,700$ J $\approx 19,7$ kJ.

  > **2. Démarche.** $\dfrac{1}{2}\,m\,v^2 = E_c$.

  $v = \sqrt{\dfrac{2 \times 19\,700}{1\,000}} \approx 6,3$ m·s⁻¹, soit environ $23$ km/h.

  > **3. Démarche.** À $1\,500$ tr/min, l’énergie est divisée par $4$.

  Il reste $\dfrac{19,7}{4} \approx 4,9$ kJ : le volant a restitué $\dfrac{3}{4}$ de son énergie, soit $14,8$ kJ.

  > **4. Démarche.** $\Delta t = \dfrac{E}{P}$.

  $\Delta t = \dfrac{14\,800}{2\,000} \approx 7,4$ s.

  **À retenir.** $E_c = \dfrac{1}{2}\,J\,\omega^2$ : l’énergie stockée augmente comme le carré de la vitesse de rotation.
---
