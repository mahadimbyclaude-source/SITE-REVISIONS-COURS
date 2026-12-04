---
titre: L’énergie consommée
type: application
notion: Puissance et énergie
difficulte: Facile
ordre: 7

enonce: |
  Donnée : prix de l’électricité, $0,25$ € par kWh.

  1. Montrer que $1$ kWh $= 3,6 \times 10^{6}$ J.
  2. Un radiateur de $2\,000$ W fonctionne $5,0$ h. Calculer l’énergie consommée en kWh, puis en joules.
  3. Un téléviseur en veille consomme $1,0$ W, jour et nuit, toute l’année. Calculer l’énergie consommée en un an, en kWh, et son coût.
  4. Une lampe à LED de $8$ W éclaire autant qu’une ancienne lampe à incandescence de $60$ W. Chacune serait allumée $4,0$ h par jour pendant un an. Calculer l’énergie consommée par chaque lampe et l’économie réalisée en un an.
  5. Sur une facture d’électricité, on lit « consommation : $3\,200$ kWh ». S’agit-il d’une puissance ou d’une énergie ?

indices:
  - |
    $\mathcal{E} = \mathcal{P}\,\Delta t$ : avec $\mathcal{P}$ en kW et $\Delta t$ en h, on obtient des kWh ; avec $\mathcal{P}$ en W et $\Delta t$ en s, des joules.
  - |
    Une année compte $365 \times 24 = 8\,760$ heures.

correction: |
  > **1. Démarche.** Un kWh est l’énergie transférée par une puissance de $1$ kW pendant $1$ h.

  $$
  1\ \text{kWh} = 1\,000\ \text{W} \times 3\,600\ \text{s} = 3,6 \times 10^{6}\ \text{J}
  $$

  > **2. Démarche.** $\mathcal{E} = \mathcal{P}\,\Delta t$, en kW et en h pour obtenir des kWh.

  $$
  \mathcal{E} = 2,0\ \text{kW} \times 5,0\ \text{h} = 10\ \text{kWh} = 10 \times 3,6 \times 10^{6} = 3,6 \times 10^{7}\ \text{J}
  $$

  > **3. Démarche.** On calcule le nombre d’heures dans une année, puis l’énergie et le coût.

  $$
  \mathcal{E} = 1,0\ \text{W} \times 8\,760\ \text{h} = 8\,760\ \text{Wh} \approx 8,8\ \text{kWh}
  $$

  Le coût vaut $8,76 \times 0,25 \approx 2,2$ €. C’est peu pour un appareil, mais une maison compte souvent une dizaine d’appareils en veille.

  > **4. Démarche.** On calcule la durée annuelle d’éclairage, puis l’énergie de chaque lampe.

  Durée : $4,0 \times 365 = 1\,460$ h.

  - LED : $\mathcal{E} = 8 \times 1\,460 = 11\,680$ Wh $\approx 11,7$ kWh ;
  - incandescence : $\mathcal{E} = 60 \times 1\,460 = 87\,600$ Wh $\approx 87,6$ kWh.

  L’économie vaut $87,6 - 11,7 \approx 75,9$ kWh, soit environ $75,9 \times 0,25 \approx 19$ € par an et par lampe.

  > **5. Démarche.** On regarde l’unité.

  Le kWh est une unité d’**énergie** (un kW multiplié par une heure) : la facture compte l’énergie consommée, pas une puissance.

  **À retenir.** $\mathcal{E} = \mathcal{P}\,\Delta t$ : la puissance (W) dit à quel rythme un appareil consomme, l’énergie (J ou kWh) combien il a consommé. Le kWh vaut $3,6 \times 10^{6}$ J.
---
