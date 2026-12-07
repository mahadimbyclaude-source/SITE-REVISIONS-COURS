---
titre: Un tramway entre deux stations
type: application
notion: Énergie et puissance
difficulte: Moyen
ordre: 3

enonce: |
  Entre deux stations, la puissance électrique échangée par un tramway avec la ligne évolue en trois phases :

  - de $0$ à $20$ s (accélération), il absorbe $400$ kW ;
  - de $20$ à $80$ s (vitesse constante), il absorbe $150$ kW ;
  - de $80$ à $100$ s (freinage), ses moteurs fonctionnent en génératrices et **renvoient** $200$ kW vers la ligne : la puissance absorbée vaut alors $-200$ kW.

  1. Tracer l’allure de la puissance absorbée en fonction du temps.
  2. Calculer l’énergie absorbée pendant chacune des trois phases, en kJ.
  3. En déduire l’énergie totale prise sur la ligne pour ce trajet, en kJ puis en kWh.
  4. Calculer la puissance moyenne absorbée sur le trajet.
  5. Quelle proportion de l’énergie absorbée pendant les deux premières phases est récupérée au freinage ?

indices:
  - |
    Chaque phase est un palier : l’énergie est l’aire d’un rectangle, $P \times \Delta t$. Au freinage, l’aire est comptée négativement (énergie rendue à la ligne).
  - |
    $1$ kWh $= 3\,600$ kJ. La puissance moyenne est $\dfrac{E_\text{totale}}{\Delta t}$, avec $\Delta t = 100$ s.

correction: |
  > **1. Démarche.** La puissance est constante par paliers : on trace trois segments horizontaux, le dernier sous l’axe des temps.

  Un palier à $400$ kW de $0$ à $20$ s, un palier à $150$ kW de $20$ à $80$ s, puis un palier à $-200$ kW de $80$ à $100$ s.

  > **2. Démarche.** Sur chaque palier, l’énergie est l’aire du rectangle : $E = P \times \Delta t$, avec $P$ en kW et $\Delta t$ en s pour obtenir des kJ.

  - Accélération : $400 \times 20 = 8\,000$ kJ ;
  - vitesse constante : $150 \times 60 = 9\,000$ kJ ;
  - freinage : $-200 \times 20 = -4\,000$ kJ (énergie rendue à la ligne).

  > **3. Démarche.** L’énergie totale est la somme algébrique des trois aires.

  $E = 8\,000 + 9\,000 - 4\,000 = 13\,000$ kJ, soit $\dfrac{13\,000}{3\,600} \approx 3,61$ kWh.

  > **4. Démarche.** La puissance moyenne est l’énergie totale divisée par la durée totale.

  $P_\text{moy} = \dfrac{13\,000}{100} = 130$ kW.

  > **5. Démarche.** On compare l’énergie rendue au freinage à l’énergie absorbée pendant l’accélération et la marche à vitesse constante.

  $\dfrac{4\,000}{8\,000 + 9\,000} = \dfrac{4\,000}{17\,000} \approx 0,235$ : environ $24\,\%$ de l’énergie absorbée est récupérée au freinage, au lieu d’être perdue en chaleur dans des freins.

  **À retenir.** L’énergie est l’aire sous la courbe de la puissance ; une puissance négative correspond à de l’énergie rendue. Le freinage récupératif réduit nettement la consommation des véhicules électriques.
---
