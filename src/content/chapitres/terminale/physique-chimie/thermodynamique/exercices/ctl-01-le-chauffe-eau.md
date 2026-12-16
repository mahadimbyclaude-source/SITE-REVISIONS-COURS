---
titre: Le chauffe-eau électrique
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - thermodynamique
ordre: 1

enonce: |
  Un chauffe-eau électrique contient $200$ L d’eau. Sa résistance chauffante a une puissance de $2,4$ kW. $c_\text{eau} = 4\,180$ J·kg⁻¹·K⁻¹ ; $\rho_\text{eau} = 1,0$ kg·L⁻¹.

  **Partie A. La chauffe**

  1. Calculer l’énergie nécessaire pour porter l’eau de $15$ °C à $60$ °C, en joules et en kWh.
  2. En supposant que toute l’énergie électrique sert à chauffer l’eau, calculer la durée de chauffe.

  **Partie B. Les pertes**

  Le réservoir, placé dans un local à $20$ °C, est entouré d’un isolant ; sa résistance thermique totale vaut $R_\text{th} = 0,50$ K·W⁻¹.

  3. Calculer le flux thermique perdu quand l’eau est à $60$ °C, puis l’énergie perdue en $24$ h si l’eau est maintenue à cette température.
  4. Le chauffage est coupé. Montrer que la température de l’eau vérifie $C\,\dfrac{\mathrm{d}T}{\mathrm{d}t} = -\dfrac{T - T_\text{ext}}{R_\text{th}}$, avec $C$ la capacité thermique de l’eau.
  5. En déduire le temps caractéristique $\tau = R_\text{th}\,C$, puis la température de l’eau $12$ h après la coupure.

indices:
  - |
    $Q = m\,c\,\Delta T$ ; $\Delta t = \dfrac{Q}{P}$.
  - |
    Premier principe pendant $\mathrm{d}t$ : $C\,\mathrm{d}T = -\Phi\,\mathrm{d}t$.

correction: |
  > **1. Démarche.** $Q = 200 \times 4\,180 \times 45$.

  $Q \approx 3,8 \times 10^{7}$ J $\approx 10$ kWh.

  > **2. Démarche.** $\Delta t = \dfrac{3,76 \times 10^{7}}{2\,400}$.

  $\Delta t \approx 1,6 \times 10^{4}$ s, soit environ $4$ h $20$ min.

  > **3. Démarche.** $\Phi = \dfrac{60 - 20}{0,50}$.

  $\Phi = 80$ W ; en $24$ h : $80 \times 24 = 1\,920$ Wh, soit $1,9$ kWh.

  > **4. Démarche.** Premier principe pour l’eau ($W = 0$).

  Pendant $\mathrm{d}t$, l’eau cède $\Phi\,\mathrm{d}t$ : $C\,\mathrm{d}T = -\dfrac{T - T_\text{ext}}{R_\text{th}}\,\mathrm{d}t$, d’où l’équation.

  > **5. Démarche.** $C = 200 \times 4\,180 = 8,36 \times 10^{5}$ J·K⁻¹.

  $\tau = 0,50 \times 8,36 \times 10^{5} \approx 4,2 \times 10^{5}$ s, soit $116$ h. $T(12\text{ h}) = 20 + 40\,\mathrm{e}^{-\frac{12}{116}} \approx 56$ °C : l’eau reste chaude toute une nuit.

  **À retenir.** Un bilan d’énergie conduit à une équation différentielle du premier ordre ; un bon isolant donne un grand temps caractéristique.
---
