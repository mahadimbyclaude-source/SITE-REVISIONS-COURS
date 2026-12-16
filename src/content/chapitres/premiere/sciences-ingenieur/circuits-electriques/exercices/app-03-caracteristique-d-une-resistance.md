---
titre: La caractéristique d’une résistance
type: application
notion: Loi d’Ohm
difficulte: Facile
ordre: 3

enonce: |
  On mesure la tension $U$ aux bornes d’un composant et l’intensité $I$ qui le traverse :

  | $U$ (V) | $0$ | $2,0$ | $4,0$ | $6,0$ | $8,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $I$ (mA) | $0$ | $4,3$ | $8,5$ | $12,8$ | $17,0$ |

  1. Le composant est-il un conducteur ohmique ? Justifier.
  2. Calculer sa résistance.
  3. Calculer la puissance qu’il reçoit sous $8,0$ V. Sous quelle forme est-elle convertie ?
  4. Le constructeur indique une puissance maximale de $0,25$ W. Quelle est la tension maximale qu’on peut appliquer au composant ?

indices:
  - |
    Un conducteur ohmique a une tension proportionnelle à l’intensité : $\dfrac{U}{I}$ est constant.
  - |
    $P = U\,I$, et pour un conducteur ohmique $P = \dfrac{U^2}{R}$, donc $U = \sqrt{P\,R}$.

correction: |
  > **1. Démarche.** On calcule $\dfrac{U}{I}$ pour chaque mesure.

  $\dfrac{2,0}{0,0043} \approx 465$ Ω, $\dfrac{4,0}{0,0085} \approx 471$ Ω, $\dfrac{6,0}{0,0128} \approx 469$ Ω, $\dfrac{8,0}{0,0170} \approx 471$ Ω : le rapport est constant (aux erreurs de mesure près). $U$ est proportionnelle à $I$ : c’est un conducteur ohmique.

  > **2. Démarche.** $R = \dfrac{U}{I}$, en moyenne.

  $R \approx 470$ Ω.

  > **3. Démarche.** $P = U\,I$.

  $P = 8,0 \times 0,0170 \approx 0,14$ W, entièrement convertie en chaleur (effet Joule).

  > **4. Démarche.** $P = \dfrac{U^2}{R}$, donc $U_\text{max} = \sqrt{P_\text{max}\,R}$.

  $U_\text{max} = \sqrt{0,25 \times 470} \approx 10,8$ V.

  **À retenir.** Pour un conducteur ohmique, $\dfrac{U}{I} = R$ est constant. La puissance dissipée $\dfrac{U^2}{R}$ limite la tension qu’on peut lui appliquer.
---
