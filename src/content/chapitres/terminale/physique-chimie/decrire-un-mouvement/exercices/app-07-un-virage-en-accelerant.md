---
titre: Un virage en accélérant
type: application
notion: Repère de Frenet
difficulte: Moyen
ordre: 7

enonce: |
  Une voiture aborde un virage circulaire de rayon $R = 50$ m. À l’instant étudié, sa vitesse vaut $72$ km·h⁻¹ et augmente de $1,5$ m·s⁻¹ chaque seconde.

  1. Calculer les composantes tangentielle et normale de l’accélération dans le repère de Frenet.
  2. Calculer la valeur de l’accélération.
  3. Représenter qualitativement, en un point du virage, les vecteurs $\vec t$, $\vec n$, $\vec v$ et $\vec a$.
  4. Si la voiture abordait le virage à $90$ km·h⁻¹, comment évoluerait l’accélération normale ? Pourquoi est-ce dangereux ?

indices:
  - |
    $a_t = \dfrac{\mathrm{d}v}{\mathrm{d}t}$ ; $a_n = \dfrac{v^2}{R}$.
  - |
    $a = \sqrt{a_t^2 + a_n^2}$.

correction: |
  > **1. Démarche.** $v = 20$ m·s⁻¹.

  $a_t = 1,5$ m·s⁻² ; $a_n = \dfrac{20^2}{50} = 8,0$ m·s⁻².

  > **2. Démarche.** Les deux composantes sont perpendiculaires.

  $a = \sqrt{1,5^2 + 8,0^2} \approx 8,1$ m·s⁻².

  > **3. Démarche.** $\vec t$ tangent dans le sens du mouvement, $\vec n$ vers le centre.

  $\vec v$ est porté par $\vec t$ ; $\vec a$ est orienté vers l’intérieur du virage, légèrement vers l’avant.

  > **4. Démarche.** $a_n$ proportionnelle à $v^2$.

  $a_n = \dfrac{25^2}{50} = 12,5$ m·s⁻², plus de $1,5$ fois plus. Cette accélération doit être fournie par l’adhérence des pneus : au-delà d’une certaine valeur, la voiture dérape.

  **À retenir.** Dans le repère de Frenet, $a_t = \dfrac{\mathrm{d}v}{\mathrm{d}t}$ traduit la variation de la valeur de la vitesse, $a_n = \dfrac{v^2}{R}$ le changement de direction.
---
