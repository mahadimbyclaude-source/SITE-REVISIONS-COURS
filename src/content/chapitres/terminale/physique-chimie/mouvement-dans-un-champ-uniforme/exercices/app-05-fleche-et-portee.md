---
titre: Flèche et portée
type: application
notion: Tir oblique
difficulte: Moyen
ordre: 5

enonce: |
  Un ballon est frappé depuis le sol avec une vitesse $v_0 = 20$ m·s⁻¹ faisant un angle $\alpha = 30$° avec l’horizontale. On néglige l’action de l’air ; $g = 9,81$ m·s⁻².

  1. Établir les équations horaires du mouvement.
  2. Montrer que la flèche vaut $h = \dfrac{v_0^2\sin^2\alpha}{2g}$ et la calculer.
  3. Montrer que la portée vaut $D = \dfrac{v_0^2\sin 2\alpha}{g}$ et la calculer.
  4. Pour quel angle la portée est-elle maximale ? La calculer.
  5. Quelle vitesse a le ballon au sommet de sa trajectoire ?

indices:
  - |
    Au sommet, $v_y = 0$ ; au retour au sol, $y = 0$ avec $t \neq 0$.
  - |
    $2\sin\alpha\cos\alpha = \sin 2\alpha$.

correction: |
  > **1. Démarche.** $\vec a = (0\,;-g)$, $\vec v_0 = (v_0\cos\alpha\,;v_0\sin\alpha)$.

  $x(t) = v_0\cos\alpha\;t$ et $y(t) = -\tfrac12\,g\,t^2 + v_0\sin\alpha\;t$.

  > **2. Démarche.** $v_y = 0$ pour $t_s = \dfrac{v_0\sin\alpha}{g}$.

  $h = y(t_s) = \dfrac{v_0^2\sin^2\alpha}{2g} = \dfrac{400 \times 0,25}{19,62} \approx 5,1$ m.

  > **3. Démarche.** $y = 0$ pour $t = \dfrac{2\,v_0\sin\alpha}{g}$.

  $D = v_0\cos\alpha \times \dfrac{2\,v_0\sin\alpha}{g} = \dfrac{v_0^2\sin 2\alpha}{g} \approx \dfrac{400 \times 0,866}{9,81} \approx 35$ m.

  > **4. Démarche.** $\sin 2\alpha$ maximal pour $2\alpha = 90$°.

  $\alpha = 45$° ; $D_\text{max} = \dfrac{400}{9,81} \approx 41$ m.

  > **5. Démarche.** Au sommet, seule reste la composante horizontale.

  $v = v_0\cos\alpha \approx 17$ m·s⁻¹.

  **À retenir.** Sans frottements, la portée est maximale pour un angle de tir de $45$° ; au sommet, la vitesse est horizontale et vaut $v_0\cos\alpha$.
---
