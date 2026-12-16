---
titre: Le thermostat d’un aquarium
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - circuits-electriques
  - puissances-et-energies
ordre: 2

enonce: |
  L’eau d’un aquarium doit rester entre $24$ °C et $26$ °C. Une thermistance CTN est placée en position $R_2$ dans un diviseur de tension, avec $R_1 = 10$ kΩ, alimenté sous $5,0$ V ; un microcontrôleur mesure la tension $U_2$ aux bornes de la thermistance. Il commande, par un relais, une résistance chauffante de $100$ W prévue pour $230$ V.

  | Température (°C) | $20$ | $24$ | $25$ | $26$ | $28$ |
  | --- | --- | --- | --- | --- | --- |
  | Résistance de la CTN (kΩ) | $12,5$ | $10,5$ | $10,0$ | $9,6$ | $8,8$ |

  **Partie A. La mesure**

  1. Calculer $U_2$ à $24$ °C et à $26$ °C.
  2. En déduire la variation de $U_2$ par degré, autour de $25$ °C.
  3. Le microcontrôleur distingue des tensions séparées de $\dfrac{5,0}{1\,024}$ V. Avec quelle précision (en °C) peut-il repérer la température ?
  4. Calculer le courant dans le diviseur à $25$ °C, puis la puissance dissipée dans la CTN. Est-il raisonnable de négliger l’échauffement de la CTN par ce courant ?

  **Partie B. La régulation**

  5. Le programme met le chauffage en marche quand $U_2$ dépasse un seuil haut, et l’arrête quand $U_2$ descend sous un seuil bas. Quelles valeurs donner à ces seuils ? Justifier le sens des comparaisons.
  6. Pourquoi utiliser deux seuils différents plutôt qu’un seul à $25$ °C ?

  **Partie C. Le chauffage**

  7. Calculer l’intensité du courant dans la résistance chauffante et sa résistance.
  8. Le chauffage fonctionne en moyenne $30$ % du temps. Calculer l’énergie consommée en un an et son coût à $0,25$ € le kWh.

indices:
  - |
    $U_2 = 5,0 \times \dfrac{R_\text{CTN}}{10 + R_\text{CTN}}$. Quand la température baisse, la résistance de la CTN augmente, donc $U_2$ augmente.
  - |
    Précision $\approx \dfrac{\text{écart de tension détectable}}{\text{variation de } U_2 \text{ par degré}}$. Chauffage : $I = \dfrac{P}{U}$ et $R = \dfrac{U^2}{P}$.

correction: |
  > **1. Démarche.** Formule du diviseur, résistances en kΩ.

  $24$ °C : $U_2 = 5,0 \times \dfrac{10,5}{20,5} \approx 2,561$ V. $26$ °C : $U_2 = 5,0 \times \dfrac{9,6}{19,6} \approx 2,449$ V.

  > **2. Démarche.** Variation de tension divisée par la variation de température.

  $\dfrac{2,449 - 2,561}{2} \approx -0,056$ V par degré : $U_2$ diminue d’environ $56$ mV quand la température augmente de $1$ °C.

  > **3. Démarche.** On compare le plus petit écart détectable à la sensibilité.

  $\dfrac{5,0}{1\,024} \approx 4,9$ mV, soit $\dfrac{4,9}{56} \approx 0,09$ °C : le microcontrôleur repère la température à environ $0,1$ °C près.

  > **4. Démarche.** $I = \dfrac{U}{R_1 + R_2}$, puis $P = R\,I^2$.

  $I = \dfrac{5,0}{20 \times 10^{3}} = 0,25$ mA et $P = 10 \times 10^{3} \times (0,25 \times 10^{-3})^2 \approx 0,6$ mW. Cette puissance, très faible, échauffe à peine la CTN plongée dans l’eau : on peut la négliger.

  > **5. Démarche.** L’eau trop froide donne une grande résistance, donc une grande tension.

  Seuil haut : $2,56$ V (eau à $24$ °C) ; au-dessus, l’eau est trop froide et l’on chauffe. Seuil bas : $2,45$ V (eau à $26$ °C) ; en dessous, l’eau est assez chaude et l’on arrête.

  > **6. Démarche.** On imagine ce qui se passerait avec un seul seuil.

  Avec un seul seuil, la moindre fluctuation de température ou de mesure autour de $25$ °C ferait basculer le relais sans arrêt, ce qui l’userait rapidement. L’écart entre les deux seuils (l’hystérésis) espace les commutations.

  > **7. Démarche.** $I = \dfrac{P}{U}$ et $R = \dfrac{U^2}{P}$.

  $I = \dfrac{100}{230} \approx 0,43$ A et $R = \dfrac{230^2}{100} = 529$ Ω.

  > **8. Démarche.** $E = P \times \Delta t$, avec $\Delta t = 0,30 \times 24 \times 365$ h.

  $E = 100 \times 0,30 \times 8\,760 \approx 263\,000$ Wh $\approx 263$ kWh, soit environ $66$ € par an.

  **À retenir.** Une thermistance dans un diviseur de tension donne une tension qui dépend de la température. Une régulation tout-ou-rien utilise deux seuils (hystérésis) pour éviter des commutations incessantes.
---
