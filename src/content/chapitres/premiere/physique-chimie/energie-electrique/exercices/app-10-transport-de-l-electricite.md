---
titre: Le transport de l’électricité
type: application
notion: Effet Joule et rendement
difficulte: Moyen
ordre: 10

enonce: |
  Une centrale doit acheminer une puissance $\mathcal{P} = 500$ MW vers une ville, par une ligne électrique de résistance totale $R = 5,0\ \Omega$.

  1. On envisage de transporter cette puissance sous une tension de $20$ kV. Calculer l’intensité dans la ligne, puis la puissance dissipée par effet Joule. Conclure.
  2. Reprendre les calculs pour une tension de $400$ kV.
  3. Calculer le rendement de la ligne sous $400$ kV.
  4. Sans refaire tout le calcul, prévoir la puissance perdue si l’on transportait l’électricité sous $800$ kV.
  5. Pourquoi les lignes à très haute tension sont-elles portées par de grands pylônes, loin des habitations ?

indices:
  - |
    $I = \dfrac{\mathcal{P}}{U}$, puis $\mathcal{P}_\text{J} = R\,I^2$.
  - |
    Si la tension double, l’intensité est divisée par $2$ et $I^2$ par $4$.

correction: |
  > **1. Démarche.** On calcule l’intensité nécessaire pour transporter $500$ MW, puis les pertes dans la ligne.

  $$
  I = \frac{\mathcal{P}}{U} = \frac{5,00 \times 10^{8}}{2,0 \times 10^{4}} = 2,5 \times 10^{4}\ \text{A}
  $$

  $$
  \mathcal{P}_\text{J} = R\,I^2 = 5,0 \times (2,5 \times 10^{4})^2 \approx 3,1 \times 10^{9}\ \text{W}
  $$

  La puissance perdue serait six fois plus grande que la puissance à transporter : c’est **impossible**. Sous $20$ kV, cette ligne ne peut pas acheminer une telle puissance.

  > **2. Démarche.** Même calcul avec $U = 4,00 \times 10^{5}$ V.

  $$
  I = \frac{5,00 \times 10^{8}}{4,00 \times 10^{5}} = 1\,250\ \text{A}, \qquad \mathcal{P}_\text{J} = 5,0 \times 1\,250^2 \approx 7,8 \times 10^{6}\ \text{W}
  $$

  Les pertes ne valent plus que $7,8$ MW, soit environ $1,6$ % de la puissance transportée.

  > **3. Démarche.** Le rendement compare la puissance arrivée à la ville à la puissance envoyée.

  $$
  \eta = \frac{500 - 7,8}{500} \approx 0,984, \quad \text{soit } 98,4\ \%
  $$

  > **4. Démarche.** Doubler la tension divise l’intensité par $2$, donc les pertes par $2^2 = 4$.

  $\mathcal{P}_\text{J} \approx \dfrac{7,8}{4} \approx 2,0$ MW.

  > **5. Démarche.** On pense aux contraintes liées à une tension très élevée.

  Une tension de plusieurs centaines de kilovolts peut provoquer un arc électrique à travers l’air si l’on s’approche des câbles. Il faut donc de grandes distances d’isolement : câbles très hauts, isolateurs de grande taille, éloignement des habitations. C’est le prix à payer pour réduire les pertes ; des transformateurs abaissent ensuite la tension avant la distribution.

  **À retenir.** À puissance transportée fixée, $I = \dfrac{\mathcal{P}}{U}$ et $\mathcal{P}_\text{J} = R\,I^2$ : multiplier la tension par $k$ divise les pertes par $k^2$. C’est pourquoi l’électricité est transportée sous très haute tension.
---
