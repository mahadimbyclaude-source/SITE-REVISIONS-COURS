---
titre: La cellule photovoltaïque
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - lumiere-ondes-et-photons
  - energie-electrique
ordre: 3

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  Dans une cellule photovoltaïque en silicium, un photon absorbé peut libérer un électron et produire du courant électrique, à condition que son énergie soit au moins égale à $1,12$ eV. On admet que l’énergie du photon qui dépasse $1,12$ eV est perdue sous forme de chaleur.

  1. Calculer la longueur d’onde maximale d’un photon capable de libérer un électron. À quel domaine appartient-elle ?
  2. Le rayonnement solaire contient de l’ultraviolet, du visible et de l’infrarouge. Quelles radiations peuvent être exploitées par la cellule ?
  3. Un photon de $1,5$ µm arrive sur la cellule. Peut-il produire du courant ?
  4. Un photon de $500$ nm est absorbé. Calculer son énergie en électronvolts. Quelle fraction de cette énergie est convertie en énergie électrique ? Que devient le reste ?
  5. Un panneau solaire de $1,6$ m² reçoit, en plein soleil, une puissance lumineuse de $1,0 \times 10^{3}$ W par mètre carré. Calculer la puissance lumineuse reçue par le panneau. En prenant $600$ nm comme longueur d’onde moyenne, estimer le nombre de photons qui frappent le panneau chaque seconde.
  6. Le rendement du panneau vaut $20$ %. Calculer la puissance électrique fournie. Sous une tension de $32$ V, quelle est l’intensité du courant débité ?
  7. Calculer l’énergie électrique produite en une journée équivalente à $5,0$ h de plein soleil, en kWh puis en joules.

indices:
  - |
    $\lambda_\text{max} = \dfrac{h\,c}{E_\text{min}}$ avec $E_\text{min}$ en joules.
  - |
    $N = \dfrac{\mathcal{P}}{E}$, où $E$ est l’énergie d’un photon de $600$ nm.
  - |
    $\mathcal{P}_\text{élec} = \eta \times \mathcal{P}_\text{reçue}$, $\mathcal{P} = U\,I$ et $\mathcal{E} = \mathcal{P} \times \Delta t$.

correction: |
  > **Démarche générale.** Le modèle particulaire explique le fonctionnement de la cellule : chaque photon assez énergétique libère un électron. On en déduit les radiations utilisables, puis on fait un bilan de puissance et d’énergie électrique.

  > **1. Démarche.** Plus le photon est énergétique, plus sa longueur d’onde est courte : la longueur d’onde maximale correspond à l’énergie minimale.

  $$
  E_\text{min} = 1,12 \times 1,60 \times 10^{-19} = 1,792 \times 10^{-19}\ \text{J}, \qquad \lambda_\text{max} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{1,792 \times 10^{-19}} \approx 1,11 \times 10^{-6}\ \text{m}
  $$

  $\lambda_\text{max} \approx 1\,110$ nm, dans l’infrarouge proche.

  > **2. Démarche.** On garde les radiations de longueur d’onde inférieure à $1\,110$ nm.

  L’ultraviolet, tout le visible et l’infrarouge proche (jusqu’à $1\,110$ nm) peuvent libérer des électrons. L’infrarouge plus lointain ne peut pas être exploité.

  > **3. Démarche.** On compare à la longueur d’onde maximale.

  $1,5$ µm $= 1\,500$ nm $> 1\,110$ nm : le photon n’est pas assez énergétique (environ $0,83$ eV). Il ne produit pas de courant.

  > **4. Démarche.** $E = \dfrac{h\,c}{\lambda}$, puis on compare à $1,12$ eV.

  $$
  E = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{500 \times 10^{-9}} \approx 3,98 \times 10^{-19}\ \text{J} \approx 2,49\ \text{eV}
  $$

  $$
  \frac{1,12}{2,49} \approx 0,45
  $$

  Seuls $45$ % environ de l’énergie du photon sont convertis en énergie électrique ; le reste, $1,37$ eV, chauffe la cellule. C’est l’une des raisons du rendement limité des panneaux solaires.

  > **5. Démarche.** On multiplie la puissance par mètre carré par la surface, puis $N = \dfrac{\mathcal{P}}{E}$.

  $$
  \mathcal{P}_\text{reçue} = 1,0 \times 10^{3} \times 1,6 = 1,6 \times 10^{3}\ \text{W}
  $$

  $$
  E_{600} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{600 \times 10^{-9}} \approx 3,32 \times 10^{-19}\ \text{J}, \qquad N = \frac{1,6 \times 10^{3}}{3,32 \times 10^{-19}} \approx 4,8 \times 10^{21}\ \text{photons par seconde}
  $$

  > **6. Démarche.** $\mathcal{P}_\text{élec} = 0,20 \times \mathcal{P}_\text{reçue}$, puis $I = \dfrac{\mathcal{P}_\text{élec}}{U}$.

  $$
  \mathcal{P}_\text{élec} = 0,20 \times 1,6 \times 10^{3} = 320\ \text{W}, \qquad I = \frac{320}{32} = 10\ \text{A}
  $$

  > **7. Démarche.** $\mathcal{E} = \mathcal{P} \times \Delta t$ ; en kWh avec $\mathcal{P}$ en kW et $\Delta t$ en h.

  $$
  \mathcal{E} = 0,320 \times 5,0 = 1,6\ \text{kWh} = 1,6 \times 3,6 \times 10^{6} \approx 5,8 \times 10^{6}\ \text{J}
  $$

  **À retenir.** Le modèle particulaire explique l’effet photovoltaïque : un photon ne libère un électron que s’il apporte assez d’énergie, ce qui fixe une longueur d’onde maximale. L’énergie excédentaire est perdue en chaleur, ce qui limite le rendement.
---
