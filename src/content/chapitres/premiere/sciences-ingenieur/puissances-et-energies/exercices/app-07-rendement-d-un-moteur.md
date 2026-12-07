---
titre: Le rendement d’un moteur
type: application
notion: Rendement et pertes
difficulte: Facile
ordre: 7

enonce: |
  Un petit moteur électrique est alimenté sous une tension de $12$ V et absorbe un courant de $5$ A. Il fournit sur son arbre un couple de $0,15$ N·m à $3\,000$ tr/min.

  1. Calculer la puissance absorbée $P_a$ par le moteur.
  2. Calculer la puissance utile $P_u$.
  3. Calculer le rendement du moteur, puis la puissance perdue. Sous quelle forme cette puissance est-elle perdue ?
  4. Quelle énergie est perdue si le moteur fonctionne pendant $2$ h ?

indices:
  - |
    Le moteur reçoit de l’énergie électrique ($P_a = U \times I$) et fournit de l’énergie mécanique de rotation ($P_u = C \times \omega$).
  - |
    $\eta = \dfrac{P_u}{P_a}$ et $P_p = P_a - P_u$. Pour l’énergie en Wh, multiplier la puissance en W par la durée en h.

correction: |
  > **1. Démarche.** Le moteur est alimenté électriquement : $P_a = U \times I$.

  $P_a = 12 \times 5 = 60$ W.

  > **2. Démarche.** Il fournit de la puissance mécanique de rotation : $P_u = C \times \omega$, après conversion de la vitesse.

  $\omega = \dfrac{2\pi \times 3\,000}{60} \approx 314,2$ rad·s⁻¹, donc $P_u = 0,15 \times 314,2 \approx 47,1$ W.

  > **3. Démarche.** Le rendement compare la puissance utile à la puissance absorbée ; les pertes sont la différence.

  $\eta = \dfrac{47,1}{60} \approx 0,785$, soit environ $79\,\%$. $P_p = 60 - 47,1 = 12,9$ W. Ces pertes sont dissipées en **chaleur** : effet Joule dans les bobinages et frottements mécaniques (paliers, balais). C’est pour cela qu’un moteur chauffe.

  > **4. Démarche.** La puissance perdue est constante : $E = P \times \Delta t$, avec $\Delta t$ en h pour obtenir des Wh.

  $E_p = 12,9 \times 2 = 25,8$ Wh, soit $25,8 \times 3\,600 \approx 9,3 \times 10^{4}$ J.

  **À retenir.** Pour un moteur, $P_a = U \times I$ (électrique) et $P_u = C \times \omega$ (mécanique). Le rendement $\eta = \dfrac{P_u}{P_a}$ est inférieur à $1$ ; la différence $P_a - P_u$ est perdue, surtout en chaleur.
---
