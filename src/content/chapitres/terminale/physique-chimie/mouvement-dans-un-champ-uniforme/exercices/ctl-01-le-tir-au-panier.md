---
titre: Le tir au panier
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - mouvement-dans-un-champ-uniforme
ordre: 1

enonce: |
  Un basketteur tire au panier. Le ballon quitte ses mains à $2,0$ m du sol, avec une vitesse $v_0$ faisant un angle $\alpha = 50$° avec l’horizontale. Le centre du cercle du panier est à $3,05$ m du sol, à une distance horizontale de $4,6$ m. On assimile le ballon à un point et on néglige l’action de l’air ; $g = 9,81$ m·s⁻². L’origine est au sol, à la verticale du point de lancer.

  **Partie A. Les équations**

  1. Faire le bilan des forces et appliquer la deuxième loi de Newton.
  2. Établir les équations horaires $x(t)$ et $y(t)$.
  3. Montrer que l’équation de la trajectoire est $y = -\dfrac{g}{2\,v_0^2\cos^2\alpha}\,x^2 + x\tan\alpha + 2,0$.

  **Partie B. Le tir**

  4. Avec $v_0 = 8,0$ m·s⁻¹, à quelle hauteur passe le ballon à l’aplomb du panier ? Le tir est-il réussi ?
  5. Montrer que la vitesse qui permet de passer exactement par le centre du panier est $v_0 \approx 7,5$ m·s⁻¹.
  6. Avec cette vitesse, calculer la hauteur maximale atteinte par le ballon et la durée du tir.

indices:
  - |
    $\tan 50° \approx 1,19$ ; $\cos 50° \approx 0,643$.
  - |
    Résoudre $y(4,6) = 3,05$ pour l’inconnue $v_0^2$.

correction: |
  > **1. Démarche.** Seul le poids.

  $m\,\vec g = m\,\vec a$, donc $\vec a = \vec g$ : $a_x = 0$, $a_y = -g$.

  > **2. Démarche.** Primitives avec $x_0 = 0$, $y_0 = 2,0$ m.

  $x(t) = v_0\cos\alpha\;t$ et $y(t) = -\tfrac12\,g\,t^2 + v_0\sin\alpha\;t + 2,0$.

  > **3. Démarche.** $t = \dfrac{x}{v_0\cos\alpha}$.

  En remplaçant, on obtient l’équation demandée.

  > **4. Démarche.** $x = 4,6$ m.

  $y = -\dfrac{9,81 \times 4,6^2}{2 \times 64 \times 0,413} + 4,6 \times 1,19 + 2,0 \approx -3,92 + 5,48 + 2,0 \approx 3,6$ m : le ballon passe environ $50$ cm trop haut, le tir est manqué.

  > **5. Démarche.** $\dfrac{g\,x^2}{2\,v_0^2\cos^2\alpha} = x\tan\alpha + 2,0 - 3,05 \approx 4,43$.

  $v_0^2 = \dfrac{9,81 \times 21,2}{2 \times 0,413 \times 4,43} \approx 56,7$, soit $v_0 \approx 7,5$ m·s⁻¹.

  > **6. Démarche.** $h_\text{max} = 2,0 + \dfrac{(v_0\sin\alpha)^2}{2g}$ ; $t = \dfrac{4,6}{v_0\cos\alpha}$.

  $v_0\sin\alpha \approx 5,77$ m·s⁻¹ : $h_\text{max} \approx 2,0 + 1,7 = 3,7$ m ; $t \approx \dfrac{4,6}{4,84} \approx 0,95$ s.

  **À retenir.** L’équation de la trajectoire permet de savoir si un projectile passe par un point donné, ou de choisir la vitesse initiale pour l’atteindre.
---
