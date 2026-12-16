---
titre: Le compteur de vélo
type: application
notion: Vitesse d’un point d’un solide en rotation
difficulte: Facile
ordre: 7

enonce: |
  Un compteur de vélo compte les tours de la roue avant grâce à un aimant fixé sur un rayon. La roue a un diamètre de $70$ cm. On suppose qu’elle roule sans glisser : à chaque tour, le vélo avance du périmètre de la roue.

  1. Calculer le périmètre de la roue.
  2. La roue fait $3,0$ tours par seconde. Calculer la vitesse du vélo en m·s⁻¹, puis en km/h.
  3. Le cycliste roule à $30$ km/h. Calculer la vitesse angulaire de la roue, puis sa fréquence de rotation en tr/min.
  4. Le cycliste a réglé son compteur avec un diamètre de $66$ cm au lieu de $70$ cm. Le compteur affiche-t-il une vitesse trop grande ou trop petite ? De combien de pour cent ?

indices:
  - |
    Périmètre $= \pi \times d$. Vitesse du vélo $=$ périmètre $\times$ nombre de tours par seconde, ou $v = R\,\omega$.
  - |
    Le compteur calcule la vitesse en multipliant le nombre de tours par seconde par le périmètre qu’on lui a indiqué.

correction: |
  > **1. Démarche.** Périmètre d’un cercle de diamètre $d$ : $\pi\,d$.

  $\pi \times 0,70 \approx 2,20$ m.

  > **2. Démarche.** À chaque tour, le vélo avance d’un périmètre.

  $v = 3,0 \times 2,20 \approx 6,6$ m·s⁻¹, soit $6,6 \times 3,6 \approx 24$ km/h.

  > **3. Démarche.** $\omega = \dfrac{v}{R}$ avec $R = 0,35$ m, puis $N = \dfrac{60\,\omega}{2\pi}$.

  $v = \dfrac{30}{3,6} \approx 8,33$ m·s⁻¹, donc $\omega = \dfrac{8,33}{0,35} \approx 23,8$ rad·s⁻¹ et $N = \dfrac{60 \times 23,8}{2\pi} \approx 227$ tr/min.

  > **4. Démarche.** La vitesse affichée est proportionnelle au périmètre réglé, donc au diamètre réglé.

  Le compteur utilise un périmètre trop petit : il affiche une vitesse trop petite, dans le rapport $\dfrac{66}{70} \approx 0,943$, soit environ $5,7$ % de moins que la vitesse réelle (il affiche environ $28,3$ km/h au lieu de $30$ km/h).

  **À retenir.** Sans glissement, une roue avance d’un périmètre $2\pi R$ par tour, et la vitesse du vélo vaut $v = R\,\omega$.
---
