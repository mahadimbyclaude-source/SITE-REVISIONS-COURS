---
titre: Un départ arrêté
type: application
notion: Mouvements rectilignes
difficulte: Facile
ordre: 3

enonce: |
  Une voiture démarre à l’instant $t = 0$ et atteint $100$ km·h⁻¹ en $10$ s, avec une accélération constante, sur une route droite.

  1. Calculer son accélération.
  2. Établir les équations horaires $v(t)$ et $x(t)$, en prenant l’origine au point de départ.
  3. Quelle distance a-t-elle parcourue en $10$ s ?
  4. Quelle est sa vitesse après $50$ m ?

indices:
  - |
    $100$ km·h⁻¹ $= \dfrac{100}{3,6}$ m·s⁻¹.
  - |
    Pour la dernière question, éliminer $t$ : $v^2 = 2\,a\,x$.

correction: |
  > **1. Démarche.** $a = \dfrac{\Delta v}{\Delta t}$.

  $v = 27,8$ m·s⁻¹ et $a = \dfrac{27,8}{10} \approx 2,8$ m·s⁻².

  > **2. Démarche.** Primitives successives avec $v_0 = 0$ et $x_0 = 0$.

  $v(t) = 2,78\,t$ et $x(t) = 1,39\,t^2$.

  > **3. Démarche.** $x(10)$.

  $x = 1,39 \times 100 \approx 139$ m.

  > **4. Démarche.** $t = \dfrac{v}{a}$, donc $x = \dfrac{v^2}{2a}$.

  $v = \sqrt{2 \times 2,78 \times 50} \approx 16,7$ m·s⁻¹, soit $60$ km·h⁻¹.

  **À retenir.** Pour un mouvement uniformément accéléré partant du repos : $v = a\,t$, $x = \tfrac12\,a\,t^2$, et $v^2 = 2\,a\,x$.
---
