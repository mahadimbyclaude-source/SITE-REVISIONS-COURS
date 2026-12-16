---
titre: Inertie ramenée sur le moteur
type: application
notion: Inertie équivalente
difficulte: Moyen
ordre: 10

enonce: |
  Un petit monte-charge est entraîné par un moteur d’inertie $J_m = 0,002$ kg·m², par l’intermédiaire d’un réducteur de rapport $k = \dfrac{1}{10}$ et d’un tambour de rayon $r = 5,0$ cm, d’inertie négligeable. La charge a une masse $m = 100$ kg. On néglige les pertes.

  1. Le moteur tourne à $1\,450$ tr/min. Calculer la vitesse de montée de la charge.
  2. Calculer l’inertie équivalente ramenée sur l’arbre moteur. Quelle part provient de la charge ?
  3. Calculer le couple résistant ramené sur l’arbre moteur.
  4. Le moteur atteint $1\,450$ tr/min en $0,40$ s. Calculer le couple moteur pendant l’accélération.

indices:
  - |
    $v = k\,r\,\omega_m$ ; $J_\text{éq} = J_m + m\,(k\,r)^2$.
  - |
    $C_r = m\,g\,k\,r$ et $C_m = J_\text{éq}\,\alpha_m + C_r$.

correction: |
  > **1. Démarche.** $v = k\,r\,\omega_m$, avec $\omega_m \approx 152$ rad·s⁻¹.

  $v = \dfrac{1}{10} \times 0,050 \times 152 \approx 0,76$ m·s⁻¹.

  > **2. Démarche.** $J_\text{éq} = J_m + m\,(k\,r)^2$, avec $k\,r = 0,005$ m.

  $J_\text{éq} = 0,002 + 100 \times 0,005^2 = 0,002 + 0,0025 = 0,0045$ kg·m². La charge en représente plus de la moitié ($56$ %).

  > **3. Démarche.** $C_r = m\,g\,k\,r$.

  $C_r = 100 \times 9,81 \times 0,005 \approx 4,9$ N·m.

  > **4. Démarche.** $\alpha_m = \dfrac{152}{0,40} = 380$ rad·s⁻², puis PFD en rotation.

  $C_m = 0,0045 \times 380 + 4,9 \approx 1,7 + 4,9 = 6,6$ N·m.

  **À retenir.** Ramenée sur l’arbre moteur, une masse $m$ en translation équivaut à une inertie $m\,(k\,r)^2$, et son poids à un couple $m\,g\,k\,r$.
---
