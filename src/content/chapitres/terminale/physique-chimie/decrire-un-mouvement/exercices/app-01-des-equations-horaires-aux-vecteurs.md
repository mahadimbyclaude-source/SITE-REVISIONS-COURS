---
titre: Des équations horaires aux vecteurs
type: application
notion: Vitesse et accélération
difficulte: Facile
ordre: 1

enonce: |
  Dans un repère $(O\,;\vec i,\vec j)$, le mouvement d’un point $M$ est décrit par $x(t) = 2,0\,t$ et $y(t) = 5,0 - t^2$ (en mètres, $t$ en secondes).

  1. Déterminer les coordonnées du vecteur vitesse, puis sa norme à $t = 1,0$ s.
  2. Déterminer les coordonnées du vecteur accélération. Que remarque-t-on ?
  3. Établir l’équation de la trajectoire $y = f(x)$. Quelle est sa forme ?
  4. À quelle date le point passe-t-il par $y = 0$ ? Quelle est alors son abscisse ?

indices:
  - |
    $v_x = \dfrac{\mathrm{d}x}{\mathrm{d}t}$ et $v_y = \dfrac{\mathrm{d}y}{\mathrm{d}t}$.
  - |
    Exprimer $t$ en fonction de $x$, puis remplacer dans $y(t)$.

correction: |
  > **1. Démarche.** On dérive.

  $v_x = 2,0$ m·s⁻¹ et $v_y = -2t$. À $t = 1,0$ s : $v_y = -2,0$ m·s⁻¹ et $v = \sqrt{2,0^2 + 2,0^2} \approx 2,8$ m·s⁻¹.

  > **2. Démarche.** On dérive encore.

  $a_x = 0$ et $a_y = -2,0$ m·s⁻² : l’accélération est constante, verticale, vers le bas.

  > **3. Démarche.** $t = \dfrac{x}{2,0}$.

  $y = 5,0 - \dfrac{x^2}{4,0}$ : la trajectoire est un arc de parabole.

  > **4. Démarche.** $5,0 - t^2 = 0$.

  $t = \sqrt{5,0} \approx 2,2$ s, et $x = 2,0 \times 2,24 \approx 4,5$ m.

  **À retenir.** On obtient la vitesse en dérivant les coordonnées de la position, et l’accélération en dérivant celles de la vitesse.
---
