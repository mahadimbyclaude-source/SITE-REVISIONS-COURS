---
titre: Le réchaud de camping
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - synthese-et-combustions
  - quantite-de-matiere
ordre: 5

enonce: |
  Un randonneur fait bouillir $0,50$ L d’eau, initialement à $15$ °C, sur un réchaud à butane $\mathrm{C_4H_{10}}$. Il pèse la cartouche avant et après : sa masse a diminué de $7,0$ g.

  Données :

  - $c_\text{eau} = 4,18$ J·g⁻¹·°C⁻¹ ; $1,0$ L d’eau a une masse de $1\,000$ g.
  - Énergie molaire de combustion mesurée du butane : $2\,657$ kJ·mol⁻¹ ; $M(\mathrm{C_4H_{10}}) = 58,0$ g·mol⁻¹ ; $M(\mathrm{CO_2}) = 44,0$ g·mol⁻¹.
  - Énergies de liaison (kJ·mol⁻¹) : $\mathrm{C{-}H}$ : $415$ ; $\mathrm{C{-}C}$ : $348$ ; $\mathrm{O{=}O}$ : $498$ ; $\mathrm{C{=}O}$ (dans $\mathrm{CO_2}$) : $804$ ; $\mathrm{O{-}H}$ : $463$.
  - Volume molaire des gaz : $V_\mathrm{m} = 24,0$ L·mol⁻¹.

  **Partie A. La combustion du butane**

  1. Écrire l’équation de la combustion complète du butane.
  2. Le butane est un alcane linéaire. Écrire sa formule semi-développée et dénombrer ses liaisons.
  3. Estimer l’énergie molaire de combustion du butane à partir des énergies de liaison. Comparer à la valeur mesurée.

  **Partie B. Faire bouillir l’eau**

  4. Calculer l’énergie reçue par l’eau.
  5. Calculer l’énergie libérée par la combustion des $7,0$ g de butane.
  6. Calculer la part de l’énergie libérée qui a effectivement chauffé l’eau. Où est passé le reste ?

  **Partie C. Sécurité et environnement**

  7. Quel volume de dioxygène la combustion des $7,0$ g de butane a-t-elle consommé ? Quelle masse de $\mathrm{CO_2}$ a-t-elle produite ?
  8. Pourquoi est-il dangereux d’utiliser ce réchaud à l’intérieur d’une tente fermée ?

indices:
  - |
    Pour le butane, un coefficient fractionnaire apparaît : écris l’équation pour $2\,\mathrm{C_4H_{10}}$.
  - |
    Pour les liaisons, tu peux raisonner sur l’équation écrite avec $2$ moles de butane, puis diviser par $2$.
  - |
    $Q = m\,c\,\Delta T$ pour l’eau ; $Q = n \times E_\text{comb}$ pour le butane.

correction: |
  > **1. Démarche.** On ajuste C, puis H, puis O ; le coefficient de $\mathrm{O_2}$ vaut $6,5$, donc on double tout.

  $4\,\mathrm{CO_2}$ et $5\,\mathrm{H_2O}$ pour un butane, soit $8 + 5 = 13$ atomes O, c’est-à-dire $6,5\,\mathrm{O_2}$. En doublant :

  $$
  \mathrm{2\,C_4H_{10} + 13\,O_2 \longrightarrow 8\,CO_2 + 10\,H_2O}
  $$

  > **2. Démarche.** On écrit la chaîne de $4$ carbones, puis on compte les liaisons.

  $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_3}$ : $3$ liaisons $\mathrm{C{-}C}$ et $3 + 2 + 2 + 3 = 10$ liaisons $\mathrm{C{-}H}$.

  > **3. Démarche.** On raisonne sur l’équation écrite pour $2$ moles de butane, on fait « formées moins rompues », puis on divise par $2$.

  - Rompues : $2 \times (10 \times 415 + 3 \times 348) + 13 \times 498 = 2 \times 5\,194 + 6\,474 = 16\,862$ kJ.
  - Formées : $8 \times 2$ liaisons $\mathrm{C{=}O}$ et $10 \times 2$ liaisons $\mathrm{O{-}H}$, soit $16 \times 804 + 20 \times 463 = 12\,864 + 9\,260 = 22\,124$ kJ.
  - Pour $2$ mol : $22\,124 - 16\,862 = 5\,262$ kJ, donc pour $1$ mol : $E_\text{comb} \approx 2\,631$ kJ·mol⁻¹.

  L’écart avec la valeur mesurée, $\dfrac{2\,657 - 2\,631}{2\,657} \approx 0,010$, est d’environ $1$ % : l’estimation est bonne.

  > **4. Démarche.** On applique $Q = m\,c\,\Delta T$ avec $m = 500$ g et $\Delta T = 100 - 15 = 85$ °C.

  $$
  Q_\text{eau} = 500 \times 4,18 \times 85 \approx 1,78 \times 10^{5}\ \text{J, soit environ } 178\ \text{kJ}
  $$

  > **5. Démarche.** On calcule la quantité de butane brûlée, puis on la multiplie par l’énergie molaire de combustion.

  $$
  n = \frac{7,0}{58,0} \approx 0,121\ \text{mol}
  \qquad
  Q_\text{libérée} = n \times E_\text{comb} \approx 0,1207 \times 2\,657 \approx 321\ \text{kJ}
  $$

  > **6. Démarche.** On divise l’énergie reçue par l’eau par l’énergie libérée.

  $$
  \frac{Q_\text{eau}}{Q_\text{libérée}} \approx \frac{178}{321} \approx 0,55
  $$

  Environ $55$ % de l’énergie libérée a chauffé l’eau. Le reste a chauffé l’air autour de la flamme et la casserole, ou a été cédé à l’air par l’eau chaude ; le vent augmente encore ces pertes.

  > **7. Démarche.** D’après l’équation, $2$ mol de butane consomment $13$ mol de dioxygène et produisent $8$ mol de $\mathrm{CO_2}$.

  - $n(\mathrm{O_2}) = \dfrac{13}{2} \times 0,1207 \approx 0,785$ mol, soit $V \approx 0,785 \times 24,0 \approx 18,8$ L.
  - $n(\mathrm{CO_2}) = 4 \times 0,1207 \approx 0,483$ mol, soit $m \approx 0,483 \times 44,0 \approx 21$ g.

  > **8. Démarche.** On se demande ce que devient la combustion dans un volume d’air limité.

  Dans une tente fermée, la combustion consomme le dioxygène de l’air : il en manque bientôt, et la combustion devient incomplète, produisant du **monoxyde de carbone**, gaz inodore et très toxique, parfois mortel. Le dioxyde de carbone s’accumule aussi. Il faut toujours utiliser un réchaud dans un endroit bien aéré.

  **À retenir.** L’énergie libérée par une combustion se calcule avec $Q = n \times E_\text{comb}$ ; seule une partie chauffe effectivement ce que l’on veut chauffer. Une combustion en milieu confiné devient incomplète et dangereuse.
---
