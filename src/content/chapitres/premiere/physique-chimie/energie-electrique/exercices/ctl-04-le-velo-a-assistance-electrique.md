---
titre: Le vélo à assistance électrique
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - energie-electrique
ordre: 4

enonce: |
  La batterie d’un vélo à assistance électrique a une force électromotrice $E = 37,0$ V, une résistance interne $r = 0,20\ \Omega$ et une capacité de $10$ Ah.

  1. On estime l’énergie stockée par le produit de $E$ et de la capacité. La calculer en Wh, puis en joules.
  2. Dans une côte, le moteur est traversé par un courant de $7,0$ A. Calculer la tension aux bornes de la batterie.
  3. Faire le bilan de puissance de la batterie dans la côte et calculer son rendement.
  4. Le moteur fournit alors une puissance mécanique de $200$ W. Calculer son rendement.
  5. Calculer le rendement global de la batterie et du moteur. Vérifier qu’il est égal au produit des deux rendements.
  6. Sur le plat, la batterie ne débite que $3,0$ A. Calculer la puissance dissipée dans la batterie et la comparer à celle de la côte. Expliquer.
  7. Estimer l’autonomie sur le plat, en heures, puis en kilomètres à la vitesse moyenne de $22$ km·h⁻¹.
  8. Dans la côte, la cycliste fournit elle-même une puissance de $100$ W. Quelle part de la puissance mécanique totale l’assistance apporte-t-elle ?

indices:
  - |
    $U = E - r\,I$ ; bilan : $U\,I = E\,I - r\,I^2$.
  - |
    Rendement du moteur : $\dfrac{\mathcal{P}_\text{mécanique}}{U\,I}$.
  - |
    Durée de fonctionnement : $\dfrac{\text{capacité}}{I}$.

correction: |
  > **Démarche générale.** On suit l’énergie de la batterie jusqu’à la roue : bilan de la batterie (source réelle), puis du moteur (convertisseur), en calculant chaque fois le rendement.

  > **1. Démarche.** $\mathcal{E} = E \times \text{capacité}$, en V et en Ah pour obtenir des Wh.

  $$
  \mathcal{E} = 37,0 \times 10 = 370\ \text{Wh} = 370 \times 3\,600 \approx 1,3 \times 10^{6}\ \text{J}
  $$

  > **2. Démarche.** Modèle de la source réelle.

  $$
  U = 37,0 - 0,20 \times 7,0 = 35,6\ \text{V}
  $$

  > **3. Démarche.** On calcule les trois termes du bilan, puis $\eta = \dfrac{U}{E}$.

  - puissance convertie : $E\,I = 37,0 \times 7,0 = 259$ W ;
  - puissance dissipée : $r\,I^2 = 0,20 \times 7,0^2 = 9,8$ W ;
  - puissance fournie au moteur : $U\,I = 35,6 \times 7,0 \approx 249$ W.

  $\eta_\text{batterie} = \dfrac{249}{259} \approx 0,96$.

  > **4. Démarche.** Le moteur reçoit la puissance fournie par la batterie.

  $$
  \eta_\text{moteur} = \frac{200}{249} \approx 0,80
  $$

  > **5. Démarche.** On compare la puissance mécanique à la puissance convertie par la batterie.

  $\eta_\text{global} = \dfrac{200}{259} \approx 0,77$, et $0,96 \times 0,80 \approx 0,77$ : le rendement global est bien le produit des rendements.

  > **6. Démarche.** $\mathcal{P}_\text{J} = r\,I^2$ pour les deux intensités.

  Sur le plat : $0,20 \times 3,0^2 = 1,8$ W, contre $9,8$ W dans la côte. L’intensité n’est que $2,3$ fois plus faible, mais les pertes sont plus de $5$ fois plus faibles, car elles varient comme $I^2$.

  > **7. Démarche.** On divise la capacité par l’intensité, puis on multiplie la durée par la vitesse.

  $$
  \Delta t = \frac{10}{3,0} \approx 3,3\ \text{h}, \qquad d \approx 22 \times 3,3 \approx 73\ \text{km}
  $$

  > **8. Démarche.** On compare la puissance du moteur à la puissance mécanique totale.

  Puissance totale : $200 + 100 = 300$ W. L’assistance en apporte $\dfrac{200}{300} \approx 67$ %, soit les deux tiers.

  **À retenir.** Dans une chaîne batterie–moteur, chaque convertisseur a son rendement et le rendement global est leur produit. Les pertes dans la batterie, en $r\,I^2$, augmentent très vite avec l’intensité demandée.
---
