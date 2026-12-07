---
titre: La batterie d’un drone
type: application
notion: Stockage de l’énergie et autonomie
difficulte: Facile
ordre: 11

enonce: |
  Un drone est équipé d’une batterie de tension $14,8$ V et de capacité $5\,000$ mAh. En vol stationnaire, ses moteurs prélèvent sur la batterie une puissance moyenne de $296$ W.

  1. Calculer l’énergie stockée dans la batterie, en Wh puis en J.
  2. Calculer l’autonomie du drone en vol stationnaire, en minutes.
  3. Pour ne pas abîmer la batterie, on n’utilise que $80\,\%$ de son énergie. Quelle est alors l’autonomie ?
  4. Le chargeur fournit à la batterie une puissance de $50$ W. Combien de temps faut-il pour la recharger complètement ?

indices:
  - |
    $5\,000$ mAh $= 5$ Ah. L’énergie stockée vaut $E = U \times Q$ (en Wh si $U$ en V et $Q$ en Ah).
  - |
    Autonomie : $\Delta t = \dfrac{E}{P}$, en heures, puis conversion en minutes ($\times 60$). La durée de charge se calcule de la même façon avec la puissance du chargeur.

correction: |
  > **1. Démarche.** On convertit la capacité en Ah, puis $E = U \times Q$ donne l’énergie en Wh ; $1$ Wh $= 3\,600$ J.

  $Q = 5$ Ah, donc $E = 14,8 \times 5 = 74$ Wh, soit $74 \times 3\,600 = 266\,400$ J $\approx 2,66 \times 10^{5}$ J.

  > **2. Démarche.** L’autonomie est l’énergie disponible divisée par la puissance prélevée.

  $\Delta t = \dfrac{74}{296} = 0,25$ h, soit $0,25 \times 60 = 15$ min.

  > **3. Démarche.** Seuls $80\,\%$ de l’énergie sont utilisables : l’autonomie est multipliée par $0,8$.

  $\Delta t = \dfrac{0,8 \times 74}{296} = 0,2$ h, soit $12$ min.

  > **4. Démarche.** Il faut redonner les $74$ Wh à la batterie avec une puissance de $50$ W (on néglige les pertes pendant la charge).

  $\Delta t = \dfrac{74}{50} = 1,48$ h, soit $1$ h et $0,48 \times 60 \approx 29$ min.

  **À retenir.** Énergie d’une batterie : $E = U \times Q$, en Wh avec $Q$ en Ah (diviser les mAh par $1\,000$). Autonomie : $\Delta t = \dfrac{E}{P}$, en heures. La même formule donne la durée d’une recharge.
---
