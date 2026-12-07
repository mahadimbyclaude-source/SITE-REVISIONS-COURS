---
titre: Retrouver le rendement d’une pompe
type: application
notion: Rendement et pertes
difficulte: Moyen
ordre: 9

enonce: |
  Une pompe immergée est entraînée par un moteur électrique. L’ensemble absorbe une puissance électrique de $1,2$ kW. La pompe débite $q_v = 2,4 \times 10^{-3}$ m³·s⁻¹ d’eau sous une pression $p = 2,5 \times 10^{5}$ Pa.

  1. Calculer la puissance hydraulique fournie par la pompe à l’eau.
  2. En déduire le rendement global de l’ensemble moteur et pompe.
  3. Le constructeur indique que le moteur a un rendement de $0,80$. Calculer le rendement de la pompe seule.
  4. Calculer la puissance mécanique transmise par le moteur à la pompe, puis les pertes du moteur et celles de la pompe.

indices:
  - |
    Puissance hydraulique : $P = p \times q_v$. Le rendement global compare cette puissance à la puissance électrique absorbée.
  - |
    $\eta_\text{global} = \eta_\text{moteur} \times \eta_\text{pompe}$, donc $\eta_\text{pompe} = \dfrac{\eta_\text{global}}{\eta_\text{moteur}}$.

correction: |
  > **1. Démarche.** La pompe fournit de la puissance hydraulique : $P = p \times q_v$, en unités SI.

  $P_u = 2,5 \times 10^{5} \times 2,4 \times 10^{-3} = 600$ W.

  > **2. Démarche.** Le rendement global compare la puissance utile en bout de chaîne à la puissance absorbée en entrée.

  $\eta_\text{global} = \dfrac{600}{1\,200} = 0,5$.

  > **3. Démarche.** Le moteur et la pompe sont en série : le rendement global est le produit de leurs rendements, et l’on isole celui de la pompe.

  $\eta_\text{pompe} = \dfrac{\eta_\text{global}}{\eta_\text{moteur}} = \dfrac{0,5}{0,80} = 0,625$, soit $62,5\,\%$.

  > **4. Démarche.** La puissance utile du moteur est la puissance absorbée par la pompe ; les pertes de chaque composant sont la différence entre ce qu’il reçoit et ce qu’il fournit.

  Puissance mécanique transmise : $0,80 \times 1\,200 = 960$ W. Pertes du moteur : $1\,200 - 960 = 240$ W ; pertes de la pompe : $960 - 600 = 360$ W. (Vérification : $240 + 360 = 600$ W $= 1\,200 - 600$.)

  **À retenir.** Quand on connaît le rendement global et celui de tous les composants sauf un, on retrouve le dernier en divisant : $\eta_\text{inconnu} = \dfrac{\eta_\text{global}}{\text{produit des autres rendements}}$.
---
