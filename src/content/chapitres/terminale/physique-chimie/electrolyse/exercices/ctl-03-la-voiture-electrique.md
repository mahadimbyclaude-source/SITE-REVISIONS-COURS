---
titre: La batterie d’une voiture électrique
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - electrolyse
  - sens-d-evolution-et-piles
ordre: 3

enonce: |
  Une voiture électrique possède une batterie lithium-ion de $50$ kW·h, sous une tension moyenne de $400$ V. Lors de la décharge, à l’électrode négative (graphite contenant du lithium), $\mathrm{LiC_6 \longrightarrow C_6 + Li^+ + e^-}$ ; à l’électrode positive, les ions lithium s’insèrent dans un oxyde métallique.

  Données : $F = 96\,500$ C·mol⁻¹ ; $M(\mathrm{Li}) = 6,94$ g·mol⁻¹.

  **Partie A. La batterie**

  1. Pendant la décharge, l’électrode de graphite est-elle l’anode ou la cathode ? Est-ce le pôle $+$ ou le pôle $-$ ?
  2. Que se passe-t-il pendant la charge ? Préciser la nature (spontanée ou forcée) de la transformation.
  3. Calculer la capacité de la batterie en A·h, puis en coulombs.
  4. Calculer la quantité et la masse de lithium qui passent d’une électrode à l’autre lors d’une décharge complète.

  **Partie B. Utilisation**

  5. La voiture consomme $16$ kW·h pour $100$ km. Calculer son autonomie.
  6. On la recharge sur une borne de $11$ kW. Le rendement de la charge est de $90$ %. Calculer l’énergie prélevée sur le réseau et la durée de la charge complète.
  7. Sur une borne rapide de $150$ kW, on recharge de $10$ % à $80$ % de la capacité. Combien de temps faut-il (en négligeant les pertes) ? Pourquoi s’arrête-t-on à $80$ % ?

indices:
  - |
    $E = U\,Q$, donc $Q = \dfrac{E}{U}$ ; $1$ kW·h $= 3,6 \times 10^{6}$ J.
  - |
    Un électron par ion lithium : $n(\mathrm{Li^+}) = \dfrac{Q}{F}$.

correction: |
  > **1. Démarche.** Le lithium du graphite est oxydé.

  Le graphite est l’anode pendant la décharge, c’est le pôle $-$.

  > **2. Démarche.** Sens inverse.

  Pendant la charge, le chargeur force les ions lithium à revenir s’insérer dans le graphite : $\mathrm{C_6 + Li^+ + e^- \longrightarrow LiC_6}$. C’est une transformation forcée (électrolyse).

  > **3. Démarche.** $Q = \dfrac{E}{U}$.

  En A·h : $\dfrac{50\,000}{400} = 125$ A·h ; en coulombs : $125 \times 3\,600 = 4,5 \times 10^{5}$ C.

  > **4. Démarche.** $n = \dfrac{Q}{F}$.

  $n \approx 4,7$ mol, soit $m \approx 32$ g de lithium échangé (la batterie en contient davantage, car on ne l’utilise jamais entièrement).

  > **5. Démarche.** $\dfrac{50}{16} \times 100$.

  Autonomie $\approx 310$ km.

  > **6. Démarche.** $E_\text{réseau} = \dfrac{50}{0,90}$.

  $E_\text{réseau} \approx 56$ kW·h ; $\Delta t = \dfrac{56}{11} \approx 5,1$ h.

  > **7. Démarche.** $70$ % de $50$ kW·h $= 35$ kW·h.

  $\Delta t = \dfrac{35}{150}$ h $\approx 14$ min. Au-delà de $80$ %, le chargeur réduit fortement la puissance pour éviter l’échauffement et le dépôt de lithium métallique, qui abîmeraient la batterie.

  **À retenir.** Un accumulateur stocke une énergie $E = U\,Q$ ; sa charge est une électrolyse, sa décharge un fonctionnement en pile.
---
