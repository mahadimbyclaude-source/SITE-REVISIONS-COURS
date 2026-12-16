---
titre: Démarrage d’un tramway
type: application
notion: Mouvement uniformément varié
difficulte: Moyen
ordre: 3

enonce: |
  Un tramway démarre d’une station avec une accélération constante $a = 1,1$ m·s⁻², jusqu’à atteindre sa vitesse de croisière de $50$ km/h.

  1. Convertir la vitesse de croisière en m·s⁻¹.
  2. Calculer la durée de la phase d’accélération.
  3. Calculer la distance parcourue pendant cette phase, avec la formule de la position.
  4. Tracer l’allure de la courbe $v(t)$ pendant cette phase et retrouver la distance par un calcul d’aire.

indices:
  - |
    Avec $v_0 = 0$ : $v(t) = a\,t$ et $x(t) - x_0 = \dfrac{1}{2}\,a\,t^2$.
  - |
    La courbe de vitesse est une droite qui passe par l’origine : l’aire sous la courbe est celle d’un triangle.

correction: |
  > **1. Démarche.** On divise par $3,6$.

  $v = \dfrac{50}{3,6} \approx 13,9$ m·s⁻¹.

  > **2. Démarche.** Avec $v_0 = 0$, $v = a\,t$, donc $t = \dfrac{v}{a}$.

  $t = \dfrac{13,9}{1,1} \approx 12,6$ s.

  > **3. Démarche.** Mouvement uniformément accéléré depuis l’arrêt : $d = \dfrac{1}{2}\,a\,t^2$.

  $d = \dfrac{1}{2} \times 1,1 \times 12,63^2 \approx 88$ m.

  > **4. Démarche.** La vitesse augmente proportionnellement au temps : la courbe est un segment de l’origine au point $(12,6\ \text{s}\ ;\ 13,9\ \text{m·s}^{-1})$. On calcule l’aire du triangle.

  $d = \dfrac{1}{2} \times 12,6 \times 13,9 \approx 88$ m : on retrouve le même résultat.

  **À retenir.** Pour un démarrage à accélération constante : $t = \dfrac{v}{a}$ et $d = \dfrac{1}{2}\,a\,t^2 = \dfrac{1}{2}\,v\,t$, l’aire du triangle sous la courbe de vitesse.
---
