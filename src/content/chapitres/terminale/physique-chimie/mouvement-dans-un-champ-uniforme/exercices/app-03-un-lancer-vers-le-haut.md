---
titre: Un lancer vers le haut
type: application
notion: Chute libre
difficulte: Facile
ordre: 3

enonce: |
  On lance verticalement vers le haut une pierre avec une vitesse de $12$ m·s⁻¹. On néglige l’action de l’air ; $g = 9,81$ m·s⁻². L’axe $Oy$ est vertical vers le haut, l’origine au point de lancer.

  1. Établir les équations horaires $v_y(t)$ et $y(t)$.
  2. À quelle date la pierre atteint-elle son point le plus haut ? À quelle hauteur ?
  3. À quelle date repasse-t-elle par son point de départ ? Avec quelle vitesse ?
  4. Retrouver la hauteur maximale par l’énergie.

indices:
  - |
    $a_y = -g$ ; au point le plus haut, $v_y = 0$.
  - |
    $y(t) = 0$ a deux solutions.

correction: |
  > **1. Démarche.** Primitives de $a_y = -g$.

  $v_y(t) = -9,81\,t + 12$ et $y(t) = -4,91\,t^2 + 12\,t$.

  > **2. Démarche.** $v_y = 0$.

  $t = \dfrac{12}{9,81} \approx 1,2$ s, et $y_\text{max} = \dfrac{12^2}{2 \times 9,81} \approx 7,3$ m.

  > **3. Démarche.** $y = t\,(12 - 4,91\,t) = 0$.

  $t = \dfrac{12}{4,91} \approx 2,4$ s (le double de la montée) ; $v_y = -12$ m·s⁻¹ : même valeur qu’au départ, vers le bas.

  > **4. Démarche.** $\tfrac12\,m\,v_0^2 = m\,g\,h$.

  $h = \dfrac{v_0^2}{2g} \approx 7,3$ m.

  **À retenir.** Sans frottements, la montée et la descente durent autant, et l’objet repasse à son point de départ avec la même vitesse, en sens opposé.
---
