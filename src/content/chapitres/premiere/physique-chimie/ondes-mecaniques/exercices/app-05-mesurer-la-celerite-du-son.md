---
titre: Mesurer la célérité du son
type: application
notion: Célérité et retard
difficulte: Moyen
ordre: 5

enonce: |
  Pour mesurer la célérité du son dans l’air, on aligne une source sonore et deux microphones reliés à un système d’acquisition. On donne un coup sec sur la source et on mesure le retard $\tau$ entre les signaux reçus par les deux microphones, pour différentes distances $d$ entre eux.

  <div class="tableau-defilant">

  | $d$ (m) | $0,50$ | $1,00$ | $1,50$ | $2,00$ |
  | --- | --- | --- | --- | --- |
  | $\tau$ (ms) | $1,5$ | $2,9$ | $4,4$ | $5,9$ |

  </div>

  1. Pourquoi utilise-t-on deux microphones plutôt qu’un seul ?
  2. Quelle relation lie $d$ et $\tau$ ? Que devrait-on obtenir en traçant $d$ en fonction de $\tau$ ?
  3. Calculer la célérité du son pour chaque mesure.
  4. En déduire une valeur de la célérité du son. Pourquoi vaut-il mieux exploiter la plus grande distance ?
  5. Avec un système d’acquisition qui mesure les durées à $0,1$ ms près, quelle erreur relative commet-on sur $\tau$ pour $d = 0,50$ m ? pour $d = 2,00$ m ?

indices:
  - |
    $\tau = \dfrac{d}{v}$, donc $d = v\,\tau$.
  - |
    L’erreur relative vaut $\dfrac{0,1}{\tau}$.

correction: |
  > **1. Démarche.** On se demande quel instant on mesure vraiment avec chaque micro.

  On ne connaît pas l’instant exact du coup sur la source. Avec deux microphones, on mesure seulement le **retard** entre deux réceptions, qui ne dépend que de la distance entre les microphones.

  > **2. Démarche.** On écrit la relation du retard.

  $d = v\,\tau$ : la distance est **proportionnelle** au retard. Le graphique $d = f(\tau)$ devrait être une droite passant par l’origine, de coefficient directeur $v$.

  > **3. Démarche.** $v = \dfrac{d}{\tau}$, avec $\tau$ en secondes.

  <div class="tableau-defilant">

  | $d$ (m) | $0,50$ | $1,00$ | $1,50$ | $2,00$ |
  | --- | --- | --- | --- | --- |
  | $v$ (m·s⁻¹) | $333$ | $345$ | $341$ | $339$ |

  </div>

  Par exemple : $v = \dfrac{2,00}{5,9 \times 10^{-3}} \approx 339$ m·s⁻¹.

  > **4. Démarche.** On retient une valeur cohérente avec l’ensemble, en privilégiant la mesure la plus précise.

  Les valeurs sont proches de $340$ m·s⁻¹. La plus grande distance donne le plus grand retard : l’erreur de lecture, toujours de même taille, y pèse relativement moins. On retient $v \approx 3,4 \times 10^{2}$ m·s⁻¹.

  > **5. Démarche.** On divise l’erreur de mesure par la valeur mesurée.

  - Pour $d = 0,50$ m : $\dfrac{0,1}{1,5} \approx 7$ %.
  - Pour $d = 2,00$ m : $\dfrac{0,1}{5,9} \approx 2$ %.

  Cela confirme qu’il vaut mieux travailler avec une grande distance.

  **À retenir.** La célérité se mesure par $v = \dfrac{d}{\tau}$, en mesurant le retard entre deux capteurs. Les points $(\tau\ ;\ d)$ sont alignés sur une droite passant par l’origine de pente $v$ ; une grande distance réduit l’erreur relative.
---
