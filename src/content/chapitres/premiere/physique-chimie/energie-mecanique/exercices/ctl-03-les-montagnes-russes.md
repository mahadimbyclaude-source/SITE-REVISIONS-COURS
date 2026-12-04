---
titre: Les montagnes russes
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - energie-mecanique
  - energie-electrique
ordre: 3

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹. On prend l’origine des altitudes au niveau du sol.

  Un train de montagnes russes a une masse de $2,0$ t, passagers compris. Il part de la gare, à $2,0$ m du sol.

  **Partie A — La montée.** Une chaîne entraînée par un moteur électrique hisse le train, à vitesse constante, jusqu’au sommet A situé à $30$ m du sol. La montée dure $40$ s. On néglige les frottements pendant la montée.

  1. Calculer le travail du poids du train pendant la montée.
  2. À l’aide du théorème de l’énergie cinétique, en déduire le travail de la force exercée par la chaîne.
  3. Calculer la puissance mécanique fournie par le moteur. Son rendement étant de $80$ %, calculer la puissance électrique qu’il reçoit et l’énergie électrique consommée à chaque montée, en kWh.

  **Partie B — Le parcours.** Le train quitte le sommet A avec une vitesse quasi nulle, descend jusqu’au point B, à $2,0$ m du sol, puis passe au sommet C d’une boucle, à $20$ m du sol.

  4. En négligeant les frottements, calculer la vitesse du train en B et en C.
  5. En réalité, on mesure $12$ m·s⁻¹ en C. Calculer l’énergie dissipée entre A et C.
  6. En fin de parcours, le train arrive sur une voie horizontale, à $2,0$ m du sol, à $20$ m·s⁻¹. Des freins l’arrêtent sur $25$ m. Calculer la valeur de la force de freinage, supposée constante.
  7. Faire le bilan énergétique d’un tour complet, de la gare à la gare. Que devient l’énergie fournie par la chaîne ?

indices:
  - |
    À vitesse constante, $\Delta E_\mathrm{c} = 0$, donc la somme des travaux est nulle.
  - |
    $\mathcal{P} = \dfrac{W}{\Delta t}$ ; $\mathcal{P}_\text{électrique} = \dfrac{\mathcal{P}_\text{mécanique}}{\eta}$ ; $1$ kWh $= 3,6 \times 10^{6}$ J.
  - |
    Sans frottement, $E_\mathrm{m}(A) = E_\mathrm{m}(B) = E_\mathrm{m}(C)$.

correction: |
  > **Démarche générale.** La chaîne apporte de l’énergie mécanique au train (énergie potentielle) ; elle se convertit ensuite en énergie cinétique, une partie est dissipée par les frottements, et les freins dissipent le reste.

  > **1. Démarche.** $W(\vec{P}) = m\,g\,(z_\text{départ} - z_\text{arrivée})$.

  $$
  W(\vec{P}) = 2,0 \times 10^{3} \times 9,81 \times (2,0 - 30) \approx -5,5 \times 10^{5}\ \text{J}
  $$

  > **2. Démarche.** La vitesse étant constante, $\Delta E_\mathrm{c} = 0$ : le travail de la chaîne compense celui du poids (la réaction des rails, perpendiculaire au déplacement, ne travaille pas).

  $W(\text{chaîne}) + W(\vec{P}) = 0$, donc $W(\text{chaîne}) \approx +5,5 \times 10^{5}$ J.

  > **3. Démarche.** On divise le travail par la durée, puis on tient compte du rendement.

  $$
  \mathcal{P}_\text{mécanique} = \frac{5,49 \times 10^{5}}{40} \approx 1,4 \times 10^{4}\ \text{W}, \qquad \mathcal{P}_\text{électrique} = \frac{1,37 \times 10^{4}}{0,80} \approx 1,7 \times 10^{4}\ \text{W}
  $$

  Énergie électrique consommée : $1,72 \times 10^{4} \times 40 \approx 6,9 \times 10^{5}$ J, soit $\dfrac{6,9 \times 10^{5}}{3,6 \times 10^{6}} \approx 0,19$ kWh.

  > **4. Démarche.** On écrit la conservation de l’énergie mécanique à partir de A, où la vitesse est nulle ; la masse se simplifie.

  $$
  v_B = \sqrt{2\,g\,(z_A - z_B)} = \sqrt{2 \times 9,81 \times 28} \approx 23\ \text{m·s}^{-1}, \qquad v_C = \sqrt{2 \times 9,81 \times 10} \approx 14\ \text{m·s}^{-1}
  $$

  > **5. Démarche.** On compare les énergies mécaniques en A et en C.

  $$
  E_\mathrm{m}(A) - E_\mathrm{m}(C) = m\,g\,(z_A - z_C) - \frac{1}{2}\,m\,v_C^2 = 2,0 \times 10^{3} \times 9,81 \times 10 - \frac{1}{2} \times 2,0 \times 10^{3} \times 12^2
  $$

  $$
  E_\mathrm{m}(A) - E_\mathrm{m}(C) \approx 1,96 \times 10^{5} - 1,44 \times 10^{5} \approx 5,2 \times 10^{4}\ \text{J}
  $$

  > **6. Démarche.** Sur la voie horizontale, seule la force de freinage travaille : théorème de l’énergie cinétique.

  $$
  0 - \frac{1}{2} \times 2,0 \times 10^{3} \times 20^2 = -f \times 25 \quad \Longrightarrow \quad f = \frac{4,0 \times 10^{5}}{25} = 1,6 \times 10^{4}\ \text{N}
  $$

  > **7. Démarche.** On compare l’état initial et l’état final, puis on suit l’énergie apportée.

  Le train revient à son point de départ, immobile, à la même altitude : son énergie mécanique finale est égale à l’énergie initiale. Les $5,5 \times 10^{5}$ J apportés par la chaîne ont donc été entièrement **dissipés sous forme thermique** : par les frottements (rails, air) pendant le parcours, puis par les freins.

  **À retenir.** Une force motrice non conservative (la chaîne) augmente l’énergie mécanique ; les frottements et les freins la diminuent. Sur un tour complet, toute l’énergie fournie finit dissipée sous forme thermique.
---
