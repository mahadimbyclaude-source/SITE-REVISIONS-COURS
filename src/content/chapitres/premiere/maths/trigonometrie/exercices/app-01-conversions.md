---
titre: Degrés, radians et longueurs d’arc
type: application
notion: Radian
difficulte: Facile
ordre: 1

enonce: |
  1. Convertir en radians : $30^\circ$, $135^\circ$.
  2. Convertir en degrés : $\dfrac{5\pi}{3}$ rad, $\dfrac{2\pi}{5}$ rad.
  3. Un cercle a pour rayon $3$. Quelle est la longueur de l’arc intercepté par un angle de $\dfrac{2\pi}{3}$ rad ?

indices:
  - |
    Piste générale : $180^\circ$ correspondent à $\pi$ rad, donc la mesure en radians vaut $\dfrac{\text{degrés}}{180} \times \pi$.
  - |
    Plus précis : $\ell = R \times \alpha$ avec $\alpha$ en radians.

correction: |
  > **1. Démarche.** Les degrés et les radians sont proportionnels, et $180^\circ$ correspondent à $\pi$ radians. Pour convertir en radians, on multiplie donc par $\dfrac{\pi}{180}$.

  $$
  \begin{aligned}
  30^\circ &= 30 \times \frac{\pi}{180} = \frac{\pi}{6}~\text{rad} \\
  135^\circ &= 135 \times \frac{\pi}{180} = \frac{3\pi}{4}~\text{rad}
  \end{aligned}
  $$

  Pour la seconde fraction, on simplifie par $45$ : $\dfrac{135}{180} = \dfrac{3 \times 45}{4 \times 45} = \dfrac{3}{4}$.

  > **2. Démarche.** Dans l’autre sens, on remplace simplement $\pi$ par $180^\circ$.

  $$
  \begin{aligned}
  \frac{5\pi}{3} &= \frac{5 \times 180^\circ}{3} = 5 \times 60^\circ = 300^\circ \\
  \frac{2\pi}{5} &= \frac{2 \times 180^\circ}{5} = 2 \times 36^\circ = 72^\circ
  \end{aligned}
  $$

  > **3. Démarche.** La longueur d’un arc est proportionnelle à l’angle. Quand l’angle $\alpha$ est en **radians**, la formule est très simple : $\ell = R \times \alpha$.

  $$
  \ell = 3 \times \frac{2\pi}{3} = 2\pi.
  $$

  **Conclusion.** L’arc a pour longueur $2\pi$, soit environ $6{,}28$ unités de longueur.

  *Vérification :* le cercle entier a pour longueur $2\pi \times 3 = 6\pi$, et $\dfrac{2\pi}{3}$ est le tiers d’un tour : on trouve bien $\dfrac{6\pi}{3} = 2\pi$.

  **À retenir.** Une seule égalité à connaître : $180^\circ = \pi$ rad. La formule $\ell = R\alpha$ n’est valable que si l’angle est en radians.
---
