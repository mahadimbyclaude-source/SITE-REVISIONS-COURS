---
titre: La vitesse de l’ISS
type: application
notion: Orbite circulaire
difficulte: Moyen
ordre: 2

enonce: |
  La Station spatiale internationale décrit une orbite circulaire à $400$ km d’altitude. Données : $G = 6,67 \times 10^{-11}$ SI ; $M_T = 5,97 \times 10^{24}$ kg ; $R_T = 6\,370$ km.

  1. Dans quel référentiel étudie-t-on son mouvement ? Faire le bilan des forces.
  2. En appliquant la deuxième loi de Newton dans le repère de Frenet, montrer que le mouvement est uniforme et que $v = \sqrt{\dfrac{G\,M_T}{r}}$.
  3. Calculer sa vitesse, en m·s⁻¹ et en km·h⁻¹.
  4. Calculer sa période. Combien de tours de la Terre fait-elle par jour ?

indices:
  - |
    $\vec a = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec t + \dfrac{v^2}{r}\,\vec n$ et $\vec a = \dfrac{G\,M_T}{r^2}\,\vec n$.
  - |
    $T = \dfrac{2\pi r}{v}$.

correction: |
  > **1. Démarche.** Référentiel centré sur la Terre.

  Référentiel géocentrique, supposé galiléen. Une seule force : l’attraction de la Terre, dirigée vers son centre.

  > **2. Démarche.** On identifie les composantes.

  Selon $\vec t$ : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$, le mouvement est uniforme. Selon $\vec n$ : $\dfrac{v^2}{r} = \dfrac{G\,M_T}{r^2}$, d’où $v = \sqrt{\dfrac{G\,M_T}{r}}$.

  > **3. Démarche.** $r = 6,77 \times 10^{6}$ m.

  $v \approx 7,67 \times 10^{3}$ m·s⁻¹, soit environ $27\,600$ km·h⁻¹.

  > **4. Démarche.** $T = \dfrac{2\pi \times 6,77 \times 10^{6}}{7\,670}$.

  $T \approx 5,5 \times 10^{3}$ s, soit environ $92$ min : environ $15,6$ tours par jour.

  **À retenir.** Pour une orbite circulaire, la deuxième loi de Newton impose un mouvement uniforme, de vitesse $\sqrt{\dfrac{G\,M}{r}}$, indépendante de la masse du satellite.
---
