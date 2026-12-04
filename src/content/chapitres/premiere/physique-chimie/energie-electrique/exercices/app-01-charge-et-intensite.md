---
titre: Charge et intensité
type: application
notion: Courant et charge
difficulte: Facile
ordre: 1

enonce: |
  Donnée : charge élémentaire $e = 1,6 \times 10^{-19}$ C.

  1. Une lampe est traversée par un courant de $250$ mA pendant $5,0$ min. Calculer la charge qui l’a traversée.
  2. Combien d’électrons cela représente-t-il ?
  3. Un éclair transporte une charge de $20$ C en $1,0 \times 10^{-3}$ s. Calculer l’intensité moyenne du courant. Comparer à celle de la lampe.
  4. Une batterie porte l’indication « $2\,000$ mAh ». Elle peut débiter $2\,000$ mA pendant une heure. Calculer, en coulombs, la charge qu’elle peut faire circuler.
  5. Pendant combien de temps cette batterie peut-elle alimenter un appareil qui consomme $0,40$ A ?

indices:
  - |
    $Q = I\,\Delta t$, avec $I$ en A et $\Delta t$ en s.
  - |
    Chaque électron porte la charge $e$ (en valeur absolue) : $N = \dfrac{Q}{e}$.

correction: |
  > **1. Démarche.** On convertit en ampères et en secondes, puis $Q = I\,\Delta t$.

  $I = 250$ mA $= 0,250$ A et $\Delta t = 5,0 \times 60 = 300$ s, donc

  $$
  Q = 0,250 \times 300 = 75\ \text{C}
  $$

  > **2. Démarche.** On divise la charge totale par la charge d’un électron.

  $$
  N = \frac{Q}{e} = \frac{75}{1,6 \times 10^{-19}} \approx 4,7 \times 10^{20}\ \text{électrons}
  $$

  > **3. Démarche.** $I = \dfrac{Q}{\Delta t}$.

  $$
  I = \frac{20}{1,0 \times 10^{-3}} = 2,0 \times 10^{4}\ \text{A}
  $$

  C’est $80\,000$ fois plus que dans la lampe ($\dfrac{2,0 \times 10^{4}}{0,250} = 8,0 \times 10^{4}$), mais pendant un temps très court.

  > **4. Démarche.** Les mAh sont un produit d’une intensité par une durée, donc une charge : on convertit en A et en s.

  $$
  Q = 2,000 \times 3\,600 = 7,2 \times 10^{3}\ \text{C}
  $$

  > **5. Démarche.** $\Delta t = \dfrac{Q}{I}$.

  $$
  \Delta t = \frac{7,2 \times 10^{3}}{0,40} = 1,8 \times 10^{4}\ \text{s} = 5,0\ \text{h}
  $$

  On peut aussi raisonner directement : $\dfrac{2\,000\ \text{mAh}}{400\ \text{mA}} = 5,0$ h.

  **À retenir.** L’intensité est un débit de charge : $Q = I\,\Delta t$. Le mAh, utilisé pour les batteries, est une unité de charge : $1$ mAh $= 3,6$ C.
---
