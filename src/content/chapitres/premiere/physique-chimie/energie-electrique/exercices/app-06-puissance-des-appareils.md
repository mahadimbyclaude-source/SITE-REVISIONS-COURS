---
titre: La puissance des appareils
type: application
notion: Puissance et énergie
difficulte: Facile
ordre: 6

enonce: |
  Dans une maison, les appareils sont alimentés sous une tension $U = 230$ V. Voici leurs puissances :

  <div class="tableau-defilant">

  | Appareil | bouilloire | radiateur | lave-linge (chauffage) | ordinateur | lampe à LED |
  | --- | --- | --- | --- | --- | --- |
  | Puissance (W) | $2\,200$ | $1\,500$ | $2\,000$ | $60$ | $8$ |

  </div>

  1. Calculer l’intensité du courant qui traverse chaque appareil.
  2. Une ligne de la maison est protégée par un disjoncteur qui coupe le courant au-delà de $16$ A. Peut-on faire fonctionner en même temps, sur cette ligne, la bouilloire, le radiateur et l’ordinateur ?
  3. Quelle puissance totale maximale peut-on brancher sur cette ligne ?
  4. La bouilloire se comporte comme un conducteur ohmique. Calculer sa résistance.

indices:
  - |
    $\mathcal{P} = U\,I$, donc $I = \dfrac{\mathcal{P}}{U}$.
  - |
    Les appareils d’une même ligne sont branchés en dérivation : les intensités s’additionnent, tout comme les puissances.

correction: |
  > **1. Démarche.** On applique $I = \dfrac{\mathcal{P}}{U}$ pour chaque appareil.

  <div class="tableau-defilant">

  | Appareil | bouilloire | radiateur | lave-linge | ordinateur | lampe à LED |
  | --- | --- | --- | --- | --- | --- |
  | Intensité (A) | $9,6$ | $6,5$ | $8,7$ | $0,26$ | $0,035$ |

  </div>

  Par exemple, pour la bouilloire : $I = \dfrac{2\,200}{230} \approx 9,6$ A.

  > **2. Démarche.** On additionne les puissances (ou les intensités) des appareils branchés ensemble.

  $\mathcal{P} = 2\,200 + 1\,500 + 60 = 3\,760$ W, donc $I = \dfrac{3\,760}{230} \approx 16,3$ A. C’est plus que $16$ A : le disjoncteur coupe le courant. On ne peut pas les faire fonctionner en même temps sur cette ligne.

  > **3. Démarche.** $\mathcal{P}_\text{max} = U\,I_\text{max}$.

  $$
  \mathcal{P}_\text{max} = 230 \times 16 = 3\,680\ \text{W}
  $$

  > **4. Démarche.** On calcule $R = \dfrac{U}{I}$ avec l’intensité trouvée à la question 1.

  $$
  R = \frac{U}{I} = \frac{230}{9,57} \approx 24\ \Omega
  $$

  On peut aussi combiner $\mathcal{P} = U\,I$ et $I = \dfrac{U}{R}$ : $R = \dfrac{U^2}{\mathcal{P}} = \dfrac{230^2}{2\,200} \approx 24\ \Omega$.

  **À retenir.** $\mathcal{P} = U\,I$ : sous une tension fixée, l’intensité est proportionnelle à la puissance de l’appareil. Les appareils chauffants, très puissants, appellent les plus forts courants ; c’est pourquoi un disjoncteur limite la puissance totale d’une ligne.
---
