---
titre: Le plongeon de haut vol
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - mouvement-dans-un-champ-uniforme
  - decrire-un-mouvement
ordre: 3

enonce: |
  Une plongeuse de $70$ kg s’élance d’une plateforme située à $10$ m au-dessus de l’eau. Son centre de masse quitte la plateforme avec une vitesse de $3,0$ m·s⁻¹ faisant un angle de $60$° avec l’horizontale. On néglige l’action de l’air ; $g = 9,81$ m·s⁻². L’origine est au niveau de l’eau, à la verticale du point de départ.

  **Partie A. Le vol**

  1. Établir les équations horaires du mouvement du centre de masse.
  2. Calculer la date et la hauteur du sommet de la trajectoire.
  3. Calculer la durée du vol jusqu’à l’eau et la distance horizontale au bord de la plateforme.
  4. Calculer, par l’énergie, la vitesse à l’entrée dans l’eau.

  **Partie B. Dans l’eau**

  La plongeuse s’arrête après $3,0$ m de descente verticale dans l’eau, avec une décélération supposée constante.

  5. Calculer cette décélération et la comparer à $g$.
  6. En appliquant la deuxième loi de Newton, calculer la force moyenne exercée par l’eau (poussée d’Archimède et frottements compris).
  7. Pourquoi les plongeurs entrent-ils dans l’eau mains jointes, le corps bien droit ?

indices:
  - |
    $y(t) = -\tfrac12\,g\,t^2 + v_0\sin\alpha\;t + 10$ ; $y = 0$ donne une équation du second degré.
  - |
    Dans l’eau : $v^2 = 2\,a\,d$, puis $F - m\,g = m\,a$ (axe vers le haut).

correction: |
  > **1. Démarche.** $\vec a = \vec g$ ; $v_{0x} = 1,5$ m·s⁻¹, $v_{0y} = 2,6$ m·s⁻¹.

  $x(t) = 1,5\,t$ et $y(t) = -4,91\,t^2 + 2,6\,t + 10$.

  > **2. Démarche.** $v_y = 0$.

  $t = \dfrac{2,6}{9,81} \approx 0,26$ s ; $y_\text{max} = 10 + \dfrac{2,6^2}{2 \times 9,81} \approx 10,3$ m.

  > **3. Démarche.** $-4,91\,t^2 + 2,6\,t + 10 = 0$, racine positive.

  $t \approx 1,7$ s ; $x \approx 1,5 \times 1,72 \approx 2,6$ m.

  > **4. Démarche.** $v = \sqrt{v_0^2 + 2\,g\,h}$.

  $v = \sqrt{9,0 + 196} \approx 14$ m·s⁻¹, soit environ $52$ km·h⁻¹.

  > **5. Démarche.** $a = \dfrac{v^2}{2\,d}$.

  $a = \dfrac{205}{6,0} \approx 34$ m·s⁻², environ $3,5\,g$.

  > **6. Démarche.** Axe vertical vers le haut : $F - m\,g = m\,a$.

  $F = 70 \times (34 + 9,81) \approx 3,1 \times 10^{3}$ N, environ $4,5$ fois le poids.

  > **7. Démarche.** Que dépend de la forme ?

  Pour réduire la surface d’impact et étaler la décélération : la force exercée par l’eau au premier contact est ainsi plus faible.

  **À retenir.** Les équations horaires décrivent la trajectoire ; l’énergie donne directement la vitesse ; la deuxième loi de Newton relie la décélération à la force subie.
---
