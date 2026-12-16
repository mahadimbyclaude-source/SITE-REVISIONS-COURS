---
titre: Moments d’inertie
type: application
notion: Moment d’inertie
difficulte: Facile
ordre: 5

enonce: |
  1. Calculer le moment d’inertie d’un disque plein de $5,0$ kg et de rayon $15$ cm, autour de son axe.
  2. Même question pour un anneau mince de même masse et de même rayon.
  3. Les deux solides sont lancés à $600$ tr/min. Calculer leurs énergies cinétiques.
  4. On veut stocker le plus d’énergie possible avec une masse donnée. Quelle forme choisir pour un volant d’inertie ?

indices:
  - |
    Disque plein : $J = \dfrac{1}{2}\,m\,R^2$ ; anneau : $J = m\,R^2$.
  - |
    $\omega = \dfrac{2\pi N}{60}$, puis $E_c = \dfrac{1}{2}\,J\,\omega^2$.

correction: |
  > **1. Démarche.** $J = \dfrac{1}{2}\,m\,R^2$, avec $R = 0,15$ m.

  $J = \dfrac{1}{2} \times 5,0 \times 0,15^2 \approx 0,056$ kg·m².

  > **2. Démarche.** $J = m\,R^2$.

  $J = 5,0 \times 0,15^2 \approx 0,11$ kg·m², deux fois plus.

  > **3. Démarche.** $\omega = \dfrac{2\pi \times 600}{60} \approx 62,8$ rad·s⁻¹.

  Disque : $E_c = \dfrac{1}{2} \times 0,056 \times 62,8^2 \approx 111$ J. Anneau : $\approx 222$ J.

  > **4. Démarche.** On compare les moments d’inertie à masse égale.

  Il faut placer la masse loin de l’axe : un volant d’inertie a une jante épaisse et un moyeu léger, comme un anneau.

  **À retenir.** Le moment d’inertie dépend de la répartition de la masse : plus elle est loin de l’axe, plus $J$ est grand.
---
