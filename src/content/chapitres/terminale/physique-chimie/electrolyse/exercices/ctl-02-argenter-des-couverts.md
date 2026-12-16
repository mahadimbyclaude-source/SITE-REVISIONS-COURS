---
titre: Argenter des couverts
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - electrolyse
ordre: 2

enonce: |
  Un atelier argente des couverts en laiton. Chaque couvert a une surface de $120$ cm² et doit recevoir une couche d’argent de $20$ µm d’épaisseur. Douze couverts, reliés entre eux, plongent dans un bain contenant des ions argent, face à une anode en argent. Le générateur débite $12$ A sous $1,5$ V.

  Données : masse volumique de l’argent $\rho = 10,5$ g·cm⁻³ ; $M(\mathrm{Ag}) = 107,9$ g·mol⁻¹ ; $F = 96\,500$ C·mol⁻¹.

  **Partie A. Le montage**

  1. Écrire les demi-équations aux électrodes. À quelle borne du générateur relie-t-on les couverts ?
  2. Pourquoi l’anode est-elle en argent plutôt qu’inerte ?

  **Partie B. La durée**

  3. Calculer la masse d’argent à déposer sur un couvert, puis sur les douze.
  4. Calculer la charge électrique nécessaire si tous les électrons servent au dépôt.
  5. Le rendement faradique du bain est de $80$ % : une partie des électrons réduit l’eau. Calculer la durée de l’opération.
  6. Calculer l’énergie électrique consommée.

  **Partie C. Contrôle**

  7. Après l’opération, on pèse un couvert : il a gagné $2,45$ g. Calculer l’épaisseur réelle du dépôt et commenter.

indices:
  - |
    Volume du dépôt $=$ surface $\times$ épaisseur ; $1$ µm $= 10^{-4}$ cm.
  - |
    La charge à fournir vaut $\dfrac{Q_\text{dépôt}}{0,80}$, puis $\Delta t = \dfrac{Q}{I}$.

correction: |
  > **1. Démarche.** Dépôt d’argent : réduction.

  Couverts (cathode, reliés au $-$) : $\mathrm{Ag^+ + e^- \longrightarrow Ag}$. Anode (reliée au $+$) : $\mathrm{Ag \longrightarrow Ag^+ + e^-}$.

  > **2. Démarche.** Bilan des ions argent.

  L’anode renouvelle les ions argent consommés à la cathode : la composition du bain reste constante.

  > **3. Démarche.** $m = \rho \times S \times e$.

  $m = 10,5 \times 120 \times 20 \times 10^{-4} \approx 2,52$ g par couvert ; $30,2$ g pour douze.

  > **4. Démarche.** $n(\mathrm{Ag}) = \dfrac{30,2}{107,9} \approx 0,280$ mol $= n(\mathrm{e^-})$.

  $Q \approx 0,280 \times 96\,500 \approx 2,70 \times 10^{4}$ C.

  > **5. Démarche.** $Q_\text{fournie} = \dfrac{2,70 \times 10^{4}}{0,80} \approx 3,38 \times 10^{4}$ C.

  $\Delta t = \dfrac{3,38 \times 10^{4}}{12} \approx 2,8 \times 10^{3}$ s, soit environ $47$ min.

  > **6. Démarche.** $E = U\,I\,\Delta t$.

  $E \approx 1,5 \times 3,38 \times 10^{4} \approx 5,1 \times 10^{4}$ J.

  > **7. Démarche.** $e = \dfrac{m}{\rho\,S}$.

  $e = \dfrac{2,45}{10,5 \times 120} \approx 1,9 \times 10^{-3}$ cm, soit $19$ µm : un peu moins que prévu, ce qui suggère un rendement faradique légèrement inférieur à $80$ %, ou un dépôt inégal entre les couverts.

  **À retenir.** Pour un dépôt métallique, la chaîne de calcul est : épaisseur → volume → masse → quantité de matière → électrons → charge → durée, en tenant compte du rendement faradique.
---
