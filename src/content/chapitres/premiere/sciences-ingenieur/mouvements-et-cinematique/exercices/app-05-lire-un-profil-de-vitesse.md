---
titre: Lire un profil de vitesse
type: application
notion: Profil de vitesse en trapèze
difficulte: Moyen
ordre: 5

enonce: |
  Le chariot d’une machine se déplace en ligne droite. Sa vitesse varie de façon affine entre les instants du tableau suivant.

  | $t$ (s) | $0$ | $0,30$ | $2,30$ | $2,50$ |
  | --- | --- | --- | --- | --- |
  | $v$ (m·s⁻¹) | $0$ | $0,60$ | $0,60$ | $0$ |

  1. Tracer l’allure de la courbe $v(t)$ et nommer les trois phases du mouvement.
  2. Calculer l’accélération pendant la première et la dernière phase.
  3. Calculer la distance parcourue pendant chaque phase, puis la course totale du chariot.
  4. Calculer la vitesse moyenne du chariot sur tout le déplacement.

indices:
  - |
    L’accélération est la pente de la courbe $v(t)$ : $a = \dfrac{\Delta v}{\Delta t}$.
  - |
    Les distances sont des aires : deux triangles et un rectangle.

correction: |
  > **1. Démarche.** On relie les points du tableau par des segments.

  La courbe est un trapèze : **accélération** de $0$ à $0,30$ s, **palier** à $0,60$ m·s⁻¹ jusqu’à $2,30$ s, puis **décélération** jusqu’à l’arrêt à $2,50$ s.

  > **2. Démarche.** $a = \dfrac{\Delta v}{\Delta t}$ sur chaque phase.

  Accélération : $a_1 = \dfrac{0,60}{0,30} = 2,0$ m·s⁻². Décélération : $a_3 = \dfrac{0 - 0,60}{0,20} = -3,0$ m·s⁻².

  > **3. Démarche.** Aires sous la courbe : triangle, rectangle, triangle.

  - Accélération : $\dfrac{1}{2} \times 0,30 \times 0,60 = 0,09$ m.
  - Palier : $2,0 \times 0,60 = 1,20$ m.
  - Décélération : $\dfrac{1}{2} \times 0,20 \times 0,60 = 0,06$ m.

  Course totale : $0,09 + 1,20 + 0,06 = 1,35$ m.

  > **4. Démarche.** $v_\text{moy} = \dfrac{d}{\Delta t}$ sur tout le déplacement.

  $v_\text{moy} = \dfrac{1,35}{2,50} = 0,54$ m·s⁻¹, un peu moins que la vitesse de palier.

  **À retenir.** Sur un profil de vitesse, l’accélération est la pente et la distance est l’aire. La vitesse moyenne est inférieure à la vitesse de palier, à cause des phases d’accélération et de décélération.
---
