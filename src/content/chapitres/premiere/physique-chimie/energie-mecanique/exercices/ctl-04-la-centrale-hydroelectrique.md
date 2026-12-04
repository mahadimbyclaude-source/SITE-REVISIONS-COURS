---
titre: La centrale hydroélectrique
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - energie-mecanique
  - energie-electrique
  - fluides-au-repos
ordre: 4

enonce: |
  Données : $g = 9,81$ N·kg⁻¹ ; $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $P_\text{atm} = 1,013 \times 10^{5}$ Pa.

  Un barrage retient un lac dont la surface se trouve $100$ m au-dessus des turbines de la centrale. Chaque seconde, $50$ m³ d’eau descendent du lac jusqu’aux turbines par une conduite forcée.

  1. Calculer la masse d’eau qui descend chaque seconde.
  2. Calculer le travail du poids de cette eau pendant sa descente. En déduire la puissance mise en jeu.
  3. L’eau part de la surface du lac avec une vitesse négligeable. En négligeant les frottements, calculer sa vitesse à l’arrivée aux turbines.
  4. Calculer la pression de l’eau au pied du barrage, $100$ m sous la surface du lac.
  5. L’ensemble turbine–alternateur a un rendement de $85$ %. Calculer la puissance électrique produite.
  6. La centrale fonctionne $4\,000$ h par an. Calculer l’énergie électrique produite en un an, en kWh. Un foyer consomme en moyenne $4\,500$ kWh par an : combien de foyers la centrale peut-elle alimenter ?
  7. L’électricité est transportée sous $225$ kV par une ligne de résistance $2,0\ \Omega$. Calculer l’intensité dans la ligne et la puissance perdue par effet Joule.

indices:
  - |
    $m = \rho\,V$ ; $W(\vec{P}) = m\,g\,h$ ; $\mathcal{P} = \dfrac{W}{\Delta t}$.
  - |
    Loi de la statique des fluides : $P = P_\text{atm} + \rho\,g\,h$.
  - |
    $I = \dfrac{\mathcal{P}}{U}$ et $\mathcal{P}_\text{J} = R\,I^2$.

correction: |
  > **Démarche générale.** On suit la chaîne de conversion : énergie potentielle de l’eau, énergie cinétique, puis énergie électrique, en tenant compte des rendements et des pertes en ligne.

  > **1. Démarche.** $m = \rho\,V$.

  $$
  m = 1,0 \times 10^{3} \times 50 = 5,0 \times 10^{4}\ \text{kg}
  $$

  > **2. Démarche.** L’eau descend de $100$ m : $W = m\,g\,h$ ; ce travail est fourni chaque seconde.

  $$
  W = 5,0 \times 10^{4} \times 9,81 \times 100 \approx 4,9 \times 10^{7}\ \text{J}, \qquad \mathcal{P} = \frac{4,9 \times 10^{7}}{1} \approx 4,9 \times 10^{7}\ \text{W} = 49\ \text{MW}
  $$

  > **3. Démarche.** Conservation de l’énergie mécanique : l’énergie potentielle perdue devient cinétique.

  $$
  v = \sqrt{2\,g\,h} = \sqrt{2 \times 9,81 \times 100} \approx 44\ \text{m·s}^{-1}
  $$

  soit environ $160$ km·h⁻¹.

  > **4. Démarche.** On applique la loi de la statique des fluides avec $h = 100$ m.

  $$
  P = 1,013 \times 10^{5} + 1,0 \times 10^{3} \times 9,81 \times 100 \approx 1,08 \times 10^{6}\ \text{Pa}
  $$

  C’est environ $11$ fois la pression atmosphérique : le pied du barrage doit être très épais.

  > **5. Démarche.** $\mathcal{P}_\text{électrique} = \eta \times \mathcal{P}_\text{reçue}$.

  $$
  \mathcal{P}_\text{électrique} = 0,85 \times 49 \approx 42\ \text{MW}
  $$

  > **6. Démarche.** $\mathcal{E} = \mathcal{P}\,\Delta t$, en kW et en h pour obtenir des kWh.

  $$
  \mathcal{E} = 4,2 \times 10^{4}\ \text{kW} \times 4\,000\ \text{h} \approx 1,7 \times 10^{8}\ \text{kWh}
  $$

  Nombre de foyers : $\dfrac{1,7 \times 10^{8}}{4\,500} \approx 3,7 \times 10^{4}$, soit environ $37\,000$ foyers.

  > **7. Démarche.** On calcule l’intensité transportée, puis les pertes.

  $$
  I = \frac{4,2 \times 10^{7}}{2,25 \times 10^{5}} \approx 1,9 \times 10^{2}\ \text{A}, \qquad \mathcal{P}_\text{J} = 2,0 \times 187^2 \approx 7,0 \times 10^{4}\ \text{W}
  $$

  Les pertes ne représentent que $\dfrac{7,0 \times 10^{4}}{4,2 \times 10^{7}} \approx 0,2$ % de la puissance produite, grâce à la très haute tension.

  **À retenir.** Une centrale hydroélectrique convertit l’énergie potentielle de l’eau en énergie électrique : la puissance disponible vaut $m\,g\,h$ par seconde, réduite par le rendement des machines puis, faiblement, par l’effet Joule dans les lignes.
---
