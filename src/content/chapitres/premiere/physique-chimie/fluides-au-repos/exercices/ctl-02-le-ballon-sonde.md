---
titre: Le ballon-sonde
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - fluides-au-repos
ordre: 2

enonce: |
  Météo-France lâche chaque jour des ballons-sondes gonflés à l’hélium, qui emportent des instruments de mesure. Au sol, un ballon contient $V_0 = 4,0$ m³ d’hélium à la pression $P_0 = 1,0 \times 10^{5}$ Pa. Son enveloppe en latex éclate lorsque son volume atteint $V_\text{max} = 32$ m³. On admet que la pression de l’hélium est égale à celle de l’air qui entoure le ballon et, dans un premier temps, que sa température reste constante.

  Pression atmosphérique moyenne en fonction de l’altitude :

  <div class="tableau-defilant">

  | Altitude (km) | $0$ | $5$ | $10$ | $15$ | $20$ | $25$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | Pression (hPa) | $1\,013$ | $540$ | $265$ | $121$ | $55$ | $25$ |
  | Température (°C) | $15$ | $-17$ | $-50$ | $-56$ | $-56$ | $-51$ |

  </div>

  Données : masse volumique de l’air au niveau du sol : $\rho = 1,2$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  **Partie A. La montée du ballon**

  1. Le ballon gonfle à mesure qu’il monte. Expliquer pourquoi, en raisonnant à l’échelle microscopique sur les chocs des particules d’hélium et d’air sur l’enveloppe.
  2. En utilisant la loi de Mariotte, calculer la pression à laquelle le ballon éclate.
  3. En déduire, à l’aide du tableau, une estimation de l’altitude d’éclatement.

  **Partie B. Les limites des modèles**

  4. Calculer, avec la loi de la statique des fluides et la masse volumique de l’air au sol, la pression à $5$ km d’altitude. Comparer à la valeur du tableau et expliquer l’écart.
  5. En réalité, les ballons-sondes éclatent plutôt vers $30$ km d’altitude. Quelle hypothèse de la partie A n’est pas vérifiée ? Dans quel sens cela modifie-t-il le volume du ballon, et donc l’altitude d’éclatement ?

  **Partie C. Une estimation plus réaliste**

  On admet que, pour une quantité de gaz fixée, $\dfrac{P\,V}{T}$ reste constant, avec $T$ la température absolue en kelvins ($T = \theta + 273$).

  6. Calculer le volume du ballon à $20$ km d’altitude avec cette relation. Comparer au volume prévu par la loi de Mariotte à la même altitude. Conclure.

indices:
  - |
    En montant, la pression de l’air extérieur diminue : les chocs des particules d’air sur l’enveloppe deviennent moins nombreux.
  - |
    $P_0\,V_0 = P\,V_\text{max}$.
  - |
    Avec la loi de la statique : $P(5\ \text{km}) = P_0 - \rho\,g\,h$.

correction: |
  > **1. Démarche.** On compare les chocs sur les deux faces de l’enveloppe quand la pression extérieure diminue.

  En altitude, l’air est moins dense : ses particules frappent moins souvent la face extérieure de l’enveloppe, la force pressante extérieure diminue. Les particules d’hélium, elles, continuent à frapper la face intérieure : l’enveloppe est repoussée vers l’extérieur et le ballon gonfle, jusqu’à ce que l’hélium, plus dilué, ait une pression égale à celle de l’air.

  > **2. Démarche.** La quantité d’hélium et (par hypothèse) sa température sont constantes : on applique la loi de Mariotte.

  $$
  P = \frac{P_0\,V_0}{V_\text{max}} = \frac{1,0 \times 10^{5} \times 4,0}{32} = 1,25 \times 10^{4}\ \text{Pa, soit } 125\ \text{hPa}
  $$

  > **3. Démarche.** On cherche dans le tableau l’altitude correspondant à $125$ hPa.

  La pression vaut $121$ hPa à $15$ km : le ballon éclaterait vers $15$ km d’altitude.

  > **4. Démarche.** On applique la loi de la statique avec $\rho$ constante, puis on compare.

  $$
  P = P_0 - \rho\,g\,h = 1,013 \times 10^{5} - 1,2 \times 9,81 \times 5\,000 \approx 4,2 \times 10^{4}\ \text{Pa, soit } 420\ \text{hPa}
  $$

  Le tableau donne $540$ hPa : le calcul surestime la baisse de pression. La loi utilisée suppose une masse volumique constante ; or l’air, compressible, devient moins dense en altitude. La colonne d’air entre $0$ et $5$ km est plus légère que prévu, et la pression diminue moins.

  > **5. Démarche.** On examine l’hypothèse d’une température constante à l’aide du tableau.

  La température n’est pas constante : elle passe de $15$ °C au sol à environ $-56$ °C au-dessus de $10$ km. En refroidissant, l’hélium s’agite moins et sa pression diminue à volume égal : à pression extérieure donnée, le ballon est donc **moins gonflé** que ne le prévoit la loi de Mariotte. Il atteint son volume maximal plus haut, d’où une altitude d’éclatement supérieure.

  > **6. Démarche.** On écrit $\dfrac{P_0\,V_0}{T_0} = \dfrac{P\,V}{T}$ avec les températures en kelvins, puis on compare à la loi de Mariotte.

  $T_0 = 15 + 273 = 288$ K et, à $20$ km, $T = -56 + 273 = 217$ K, $P = 55$ hPa.

  $$
  V = V_0 \times \frac{P_0}{P} \times \frac{T}{T_0} = 4,0 \times \frac{1\,000}{55} \times \frac{217}{288} \approx 55\ \text{m}^3
  $$

  Avec la loi de Mariotte : $V = 4,0 \times \dfrac{1\,000}{55} \approx 73$ m³. Les deux volumes dépassent $32$ m³ : le ballon a déjà éclaté à $20$ km dans ces modèles. Mais le refroidissement réduit nettement le volume (environ $25$ % de moins) : il retarde l’éclatement. En réalité, l’enveloppe se dilate aussi au-delà des $32$ m³ annoncés, ce qui permet d’atteindre $30$ km.

  **À retenir.** Un modèle n’est valable que si ses hypothèses le sont : la loi de Mariotte suppose une température constante, la loi de la statique des fluides une masse volumique constante. Dans l’atmosphère, aucune des deux n’est vraie sur plusieurs kilomètres.
---
