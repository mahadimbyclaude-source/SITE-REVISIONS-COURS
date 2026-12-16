---
titre: Une chute verticale
type: application
notion: Chute libre
difficulte: Facile
ordre: 2

enonce: |
  On lâche sans vitesse une balle du haut d’un immeuble de $20$ m. On néglige l’action de l’air ; $g = 9,81$ m·s⁻². On oriente l’axe $Oy$ vers le bas, avec l’origine au point de départ.

  1. Établir les équations horaires $v(t)$ et $y(t)$.
  2. Calculer la durée de la chute.
  3. Calculer la vitesse au sol, en m·s⁻¹ et en km·h⁻¹.
  4. Retrouver cette vitesse par la conservation de l’énergie mécanique.

indices:
  - |
    $a = g$, $v = g\,t$, $y = \tfrac12\,g\,t^2$.
  - |
    $\tfrac12\,m\,v^2 = m\,g\,h$.

correction: |
  > **1. Démarche.** Primitives de $a = g$ avec $v_0 = 0$ et $y_0 = 0$.

  $v(t) = 9,81\,t$ et $y(t) = 4,91\,t^2$.

  > **2. Démarche.** $y = 20$ m.

  $t = \sqrt{\dfrac{2 \times 20}{9,81}} \approx 2,0$ s.

  > **3. Démarche.** $v = g\,t$.

  $v \approx 9,81 \times 2,02 \approx 19,8$ m·s⁻¹, soit environ $71$ km·h⁻¹.

  > **4. Démarche.** $v = \sqrt{2\,g\,h}$.

  $v = \sqrt{2 \times 9,81 \times 20} \approx 19,8$ m·s⁻¹ : même résultat.

  **À retenir.** En chute libre sans vitesse initiale, $v = g\,t$ et $h = \tfrac12\,g\,t^2$, donc $v = \sqrt{2\,g\,h}$.
---
