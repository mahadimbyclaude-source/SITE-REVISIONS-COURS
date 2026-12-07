---
titre: La consommation d’un logement
type: application
notion: Énergie et puissance
difficulte: Facile
ordre: 2

enonce: |
  Le tableau donne la puissance de quelques appareils d’un logement et leur durée de fonctionnement moyenne par jour.

  | Appareil | Puissance | Durée par jour |
  | --- | --- | --- |
  | Réfrigérateur | $150$ W | $8$ h |
  | Plaques de cuisson | $2\,500$ W | $0,8$ h |
  | Éclairage LED (toutes les lampes) | $60$ W | $5$ h |
  | Box internet | $12$ W | $24$ h |

  1. Calculer l’énergie consommée chaque jour par chaque appareil, en kWh, puis l’énergie totale.
  2. En déduire la consommation annuelle de ces appareils, et son coût avec un prix de $0,25$ € par kWh.
  3. On éteint la box internet $8$ h par nuit. Quelle économie réalise-t-on sur un an ?

indices:
  - |
    $E = P \times \Delta t$ avec $P$ en kW et $\Delta t$ en h donne directement des kWh : $150$ W $= 0,15$ kW.
  - |
    Une année compte $365$ jours. Éteindre la box $8$ h sur $24$ supprime le tiers de sa consommation.

correction: |
  > **1. Démarche.** Chaque appareil a une puissance constante : $E = P \times \Delta t$, avec $P$ en kW et $\Delta t$ en h pour obtenir des kWh.

  - Réfrigérateur : $0,15 \times 8 = 1,2$ kWh ;
  - plaques : $2,5 \times 0,8 = 2$ kWh ;
  - éclairage : $0,06 \times 5 = 0,3$ kWh ;
  - box : $0,012 \times 24 = 0,288$ kWh.

  Total : $1,2 + 2 + 0,3 + 0,288 = 3,788$ kWh par jour.

  > **2. Démarche.** On multiplie la consommation journalière par $365$, puis par le prix d’un kWh.

  $3,788 \times 365 \approx 1\,383$ kWh par an, soit environ $1\,383 \times 0,25 \approx 346$ € par an.

  > **3. Démarche.** On calcule l’énergie que la box ne consomme plus : $12$ W pendant $8$ h chaque nuit.

  Économie par jour : $0,012 \times 8 = 0,096$ kWh. Par an : $0,096 \times 365 \approx 35$ kWh, soit environ $35 \times 0,25 \approx 8,76$ €. La box a une petite puissance, mais elle fonctionne en permanence : sur un an, elle consomme presque autant que l’éclairage ($0,3 \times 365 \approx 110$ kWh contre $0,288 \times 365 \approx 105$ kWh).

  **À retenir.** L’énergie consommée dépend de la puissance **et** de la durée d’utilisation. En exprimant $P$ en kW et $\Delta t$ en h, on obtient directement des kWh, l’unité des factures.
---
