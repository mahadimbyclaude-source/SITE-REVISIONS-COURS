---
titre: La voiture électrique
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - energie-electrique
ordre: 3

enonce: |
  La batterie d’une voiture électrique délivre une tension de $400$ V et a une capacité de $150$ Ah. Sur autoroute, à $110$ km·h⁻¹, le moteur doit fournir une puissance mécanique de $20$ kW. Le rendement de l’ensemble « électronique + moteur » vaut $90$ %.

  Donnée : prix de l’électricité, $0,25$ € par kWh.

  1. Calculer l’énergie stockée dans la batterie, en kWh puis en joules.
  2. Calculer la puissance électrique que la batterie doit fournir sur autoroute, puis l’intensité du courant qu’elle débite.
  3. Estimer l’autonomie de la voiture sur autoroute, en heures puis en kilomètres.
  4. Les câbles qui relient la batterie au moteur ont une résistance de $0,010\ \Omega$. Calculer la puissance qu’ils dissipent par effet Joule.
  5. Pour la même puissance, que vaudraient l’intensité et les pertes dans les câbles avec une batterie de $48$ V ? Expliquer pourquoi les batteries des voitures électriques fonctionnent sous plusieurs centaines de volts.
  6. La recharge a un rendement de $90$ %. Calculer l’énergie à fournir pour une recharge complète, puis la durée de recharge :
     - a. sur une prise domestique ($230$ V ; $10$ A) ;
     - b. sur une borne de $50$ kW.
  7. Calculer le coût d’une recharge complète et le coût pour $100$ km sur autoroute.

indices:
  - |
    Énergie stockée : $\mathcal{E} = U \times \text{capacité}$ ; $400\ \text{V} \times 150\ \text{Ah}$ donne des Wh.
  - |
    $\mathcal{P}_\text{électrique} = \dfrac{\mathcal{P}_\text{mécanique}}{\eta}$, puis $I = \dfrac{\mathcal{P}}{U}$.
  - |
    Pour la recharge, $\Delta t = \dfrac{\mathcal{E}_\text{à fournir}}{\mathcal{P}_\text{borne}}$.

correction: |
  > **Démarche générale.** On suit l’énergie du réseau jusqu’aux roues : recharge, stockage, conversion par le moteur, en tenant compte des rendements et des pertes par effet Joule.

  > **1. Démarche.** $\mathcal{E} = U\,Q$ ; avec $Q$ en Ah, on obtient des Wh.

  $$
  \mathcal{E} = 400 \times 150 = 6,0 \times 10^{4}\ \text{Wh} = 60\ \text{kWh} = 60 \times 3,6 \times 10^{6} \approx 2,2 \times 10^{8}\ \text{J}
  $$

  > **2. Démarche.** La batterie fournit plus que la puissance mécanique, à cause du rendement ; on en déduit l’intensité.

  $$
  \mathcal{P}_\text{électrique} = \frac{20}{0,90} \approx 22,2\ \text{kW}, \qquad I = \frac{22\,200}{400} \approx 56\ \text{A}
  $$

  > **3. Démarche.** $\Delta t = \dfrac{\mathcal{E}}{\mathcal{P}}$, puis distance $=$ vitesse $\times$ durée.

  $$
  \Delta t = \frac{60}{22,2} \approx 2,7\ \text{h}, \qquad d \approx 110 \times 2,7 \approx 3,0 \times 10^{2}\ \text{km}
  $$

  > **4. Démarche.** $\mathcal{P}_\text{J} = R\,I^2$.

  $$
  \mathcal{P}_\text{J} = 0,010 \times 55,6^2 \approx 31\ \text{W}
  $$

  C’est négligeable devant les $22$ kW transportés.

  > **5. Démarche.** Même puissance sous une tension plus faible : l’intensité augmente, et les pertes comme son carré.

  $$
  I = \frac{22\,200}{48} \approx 463\ \text{A}, \qquad \mathcal{P}_\text{J} = 0,010 \times 463^2 \approx 2,1 \times 10^{3}\ \text{W}
  $$

  Les pertes seraient environ $70$ fois plus grandes, et il faudrait des câbles énormes pour supporter $463$ A. Comme pour les lignes à haute tension, une tension élevée réduit l’intensité, donc l’effet Joule et la masse des câbles.

  > **6. Démarche.** On divise l’énergie stockée par le rendement de la recharge, puis par la puissance de la source.

  Énergie à fournir : $\dfrac{60}{0,90} \approx 66,7$ kWh.

  - a. $\mathcal{P} = 230 \times 10 = 2,3$ kW, donc $\Delta t = \dfrac{66,7}{2,3} \approx 29$ h ;
  - b. $\Delta t = \dfrac{66,7}{50} \approx 1,3$ h.

  > **7. Démarche.** On multiplie l’énergie fournie par le prix, puis on rapporte à $100$ km.

  Une recharge complète coûte $66,7 \times 0,25 \approx 17$ €. Elle permet environ $300$ km sur autoroute, donc $100$ km coûtent environ $\dfrac{17}{3} \approx 5,6$ €.

  **À retenir.** Pour une chaîne énergétique, on remonte des besoins aux sources en divisant par les rendements. Transporter de fortes puissances sous haute tension limite l’intensité, donc les pertes par effet Joule $R\,I^2$.
---
