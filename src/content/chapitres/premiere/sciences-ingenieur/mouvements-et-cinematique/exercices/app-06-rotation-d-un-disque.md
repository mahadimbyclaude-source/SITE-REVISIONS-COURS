---
titre: Un disque en rotation
type: application
notion: Rotation autour d’un axe fixe
difficulte: Facile
ordre: 6

enonce: |
  Le disque d’un disque dur tourne à $N = 5\,400$ tr/min. Son rayon est de $4,5$ cm.

  1. Calculer sa vitesse angulaire $\omega$.
  2. Combien de tours fait-il par seconde ? Quelle est la durée d’un tour ?
  3. Calculer la vitesse d’un point situé au bord du disque.
  4. La tête de lecture lit une piste située à $2,0$ cm de l’axe. À quelle vitesse les données défilent-elles sous la tête ? Comparer avec la question 3.

indices:
  - |
    $\omega = \dfrac{2\pi N}{60}$ ; le nombre de tours par seconde est $\dfrac{N}{60}$.
  - |
    $v = R\,\omega$, avec $R$ en mètres.

correction: |
  > **1. Démarche.** $\omega = \dfrac{2\pi N}{60}$.

  $\omega = \dfrac{2\pi \times 5\,400}{60} = 180\pi \approx 565$ rad·s⁻¹.

  > **2. Démarche.** Une minute dure $60$ s ; la durée d’un tour est l’inverse du nombre de tours par seconde.

  $\dfrac{5\,400}{60} = 90$ tours par seconde, et un tour dure $\dfrac{1}{90} \approx 0,011$ s, soit $11$ ms.

  > **3. Démarche.** $v = R\,\omega$ avec $R = 0,045$ m.

  $v = 0,045 \times 565 \approx 25$ m·s⁻¹, soit environ $92$ km/h.

  > **4. Démarche.** Même formule avec $R = 0,020$ m.

  $v = 0,020 \times 565 \approx 11$ m·s⁻¹. Le disque tourne d’un seul bloc (même $\omega$ partout), mais un point proche de l’axe va moins vite qu’un point du bord, proportionnellement à sa distance à l’axe.

  **À retenir.** Tous les points d’un solide en rotation ont la même vitesse angulaire $\omega$, mais leur vitesse $v = R\,\omega$ est proportionnelle à leur distance à l’axe.
---
