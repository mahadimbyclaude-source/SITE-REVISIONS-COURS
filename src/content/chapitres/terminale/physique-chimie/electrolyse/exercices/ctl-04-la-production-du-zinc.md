---
titre: La production du zinc
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - electrolyse
  - sens-d-evolution-et-piles
  - acides-et-bases
ordre: 4

enonce: |
  Plus de $80$ % du zinc mondial est produit par électrolyse d’une solution acide de sulfate de zinc. Dans chaque cuve, des cathodes d’aluminium alternent avec des anodes inertes en plomb. À la cathode, le zinc se dépose ; à l’anode, l’eau est oxydée.

  Données : $F = 96\,500$ C·mol⁻¹ ; $M(\mathrm{Zn}) = 65,4$ g·mol⁻¹ ; $V_m = 24$ L·mol⁻¹. Intensité dans une cuve : $I = 1,0 \times 10^{5}$ A ; tension : $U = 3,5$ V.

  **Partie A. Les réactions**

  1. Écrire les demi-équations à la cathode et à l’anode, puis l’équation de l’électrolyse.
  2. La réaction inverse ($\mathrm{Zn}$ avec $\mathrm{O_2}$ en milieu acide) est très favorable. Que peut-on dire de la constante $K$ de la réaction d’électrolyse, et du sens d’évolution de $Q_r$ pendant l’électrolyse ?
  3. Comment évolue le pH de la solution ? Que faut-il faire régulièrement ?

  **Partie B. Le rendement faradique**

  À la cathode, une réaction parasite se produit : la réduction des ions $\mathrm{H^+}$ en dihydrogène. Seulement $90$ % des électrons servent à déposer du zinc.

  4. Calculer la quantité d’électrons qui traverse une cuve en $24$ h.
  5. En déduire la masse de zinc déposée par jour, et le volume de dihydrogène formé.
  6. Calculer le volume de dioxygène dégagé à l’anode par jour.

  **Partie C. L’énergie**

  7. Calculer l’énergie électrique consommée par jour, puis par tonne de zinc, en kW·h.
  8. Proposer deux façons de réduire cette consommation.

indices:
  - |
    À l’anode : $\mathrm{2\,H_2O \longrightarrow O_2 + 4\,H^+ + 4\,e^-}$ ; tous les électrons y sont produits par cette réaction.
  - |
    $n(\mathrm{Zn}) = \dfrac{0,90\,n(\mathrm{e^-})}{2}$ ; $n(\mathrm{H_2}) = \dfrac{0,10\,n(\mathrm{e^-})}{2}$.

correction: |
  > **1. Démarche.** Réduction des ions zinc, oxydation de l’eau.

  Cathode : $\mathrm{Zn^{2+} + 2\,e^- \longrightarrow Zn}$ ; anode : $\mathrm{2\,H_2O \longrightarrow O_2 + 4\,H^+ + 4\,e^-}$ ; bilan : $\mathrm{2\,Zn^{2+} + 2\,H_2O \longrightarrow 2\,Zn + O_2 + 4\,H^+}$.

  > **2. Démarche.** $K$ de la réaction inverse très grand.

  La constante de l’électrolyse est donc très petite : le système évoluerait spontanément en sens inverse. Pendant l’électrolyse, $Q_r$ augmente (les ions $\mathrm{H^+}$ s’accumulent, les ions $\mathrm{Zn^{2+}}$ disparaissent) et s’éloigne encore de $K$ : évolution forcée.

  > **3. Démarche.** Il se forme des ions $\mathrm{H^+}$.

  Le pH diminue. On renouvelle la solution : on la renvoie vers l’étape où l’on dissout le minerai (l’acide est ainsi recyclé) et on apporte du sulfate de zinc frais.

  > **4. Démarche.** $n(\mathrm{e^-}) = \dfrac{I\,\Delta t}{F}$.

  $n(\mathrm{e^-}) = \dfrac{1,0 \times 10^{5} \times 86\,400}{96\,500} \approx 9,0 \times 10^{4}$ mol.

  > **5. Démarche.** Partage des électrons à la cathode.

  $n(\mathrm{Zn}) \approx \dfrac{0,90 \times 8,95 \times 10^{4}}{2} \approx 4,0 \times 10^{4}$ mol, soit $2,6$ t de zinc. $n(\mathrm{H_2}) \approx 4,5 \times 10^{3}$ mol, soit environ $1,1 \times 10^{2}$ m³.

  > **6. Démarche.** $n(\mathrm{O_2}) = \dfrac{n(\mathrm{e^-})}{4}$.

  $n(\mathrm{O_2}) \approx 2,2 \times 10^{4}$ mol, soit environ $5,4 \times 10^{2}$ m³.

  > **7. Démarche.** $E = U\,I\,\Delta t$.

  $E = 3,5 \times 1,0 \times 10^{5} \times 86\,400 \approx 3,0 \times 10^{10}$ J $= 8,4 \times 10^{3}$ kW·h par jour, soit $\dfrac{8\,400}{2,63} \approx 3,2 \times 10^{3}$ kW·h par tonne.

  > **8. Démarche.** $E = U\,Q$ et $Q$ dépend du rendement.

  Améliorer le rendement faradique (solution très pure, pour limiter la formation de dihydrogène) ; diminuer la tension (électrodes plus proches, solution plus conductrice, anodes de meilleure qualité).

  **À retenir.** Dans une électrolyse industrielle, la masse produite dépend de la charge et du rendement faradique, l’énergie dépend en plus de la tension : $E = U\,I\,\Delta t$.
---
