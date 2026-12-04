---
titre: Échos, sonar et chauve-souris
type: application
notion: Célérité et retard
difficulte: Moyen
ordre: 6

enonce: |
  Données : célérité du son dans l’air $340$ m·s⁻¹ ; dans l’eau de mer $1\,500$ m·s⁻¹.

  1. Face à une falaise, un randonneur crie et entend l’écho $1,2$ s plus tard. Expliquer pourquoi la distance parcourue par le son est le double de la distance à la falaise. Calculer cette distance.
  2. Le sonar d’un bateau émet une brève impulsion d’ultrasons vers le fond de la mer et reçoit l’écho $0,80$ s plus tard. Calculer la profondeur.
  3. Une chauve-souris repère ses proies par écholocation. Elle émet un cri et reçoit l’écho renvoyé par un insecte situé à $1,7$ m. Calculer la durée entre l’émission et la réception.
  4. L’oreille humaine ne distingue l’écho du son direct que s’il arrive au moins $0,1$ s après. À quelle distance minimale d’un mur faut-il se placer pour entendre un écho ?

indices:
  - |
    Le son fait un aller-retour : $2\,d = v\,\tau$.
  - |
    Attention au milieu de propagation : air ou eau.

correction: |
  > **1. Démarche.** Le son va jusqu’à la falaise, s’y réfléchit, puis revient : il parcourt deux fois la distance.

  $$
  2\,d = v\,\tau \quad \Longrightarrow \quad d = \frac{340 \times 1,2}{2} \approx 2,0 \times 10^{2}\ \text{m}
  $$

  > **2. Démarche.** Même raisonnement, avec la célérité dans l’eau de mer.

  $$
  d = \frac{1\,500 \times 0,80}{2} = 600\ \text{m}
  $$

  > **3. Démarche.** On isole $\tau = \dfrac{2\,d}{v}$.

  $$
  \tau = \frac{2 \times 1,7}{340} = 1,0 \times 10^{-2}\ \text{s} = 10\ \text{ms}
  $$

  La chauve-souris dispose ainsi d’une information presque instantanée sur la position de sa proie.

  > **4. Démarche.** On cherche la distance pour laquelle l’aller-retour dure $0,1$ s.

  $$
  d = \frac{340 \times 0,1}{2} = 17\ \text{m}
  $$

  Il faut être à au moins $17$ m du mur ; plus près, l’écho se confond avec le son direct (on parle de réverbération).

  **À retenir.** Pour un écho, l’onde fait un aller-retour : $d = \dfrac{v\,\tau}{2}$. Ce principe est utilisé par le sonar, l’échographie et l’écholocation des animaux.
---
