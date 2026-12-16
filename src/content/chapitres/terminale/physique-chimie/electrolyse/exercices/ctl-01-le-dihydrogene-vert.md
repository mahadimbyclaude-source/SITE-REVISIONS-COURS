---
titre: Le dihydrogène « vert »
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - electrolyse
ordre: 1

enonce: |
  Un parc éolien alimente, les jours de forte production, un électrolyseur de puissance $1,0$ MW qui décompose l’eau en dihydrogène et dioxygène. Chaque cellule fonctionne sous $1,9$ V. Données : $F = 96\,500$ C·mol⁻¹ ; $V_m = 24$ L·mol⁻¹ ; $M(\mathrm{H}) = 1,0$ g·mol⁻¹ ; la combustion d’une mole de dihydrogène libère $286$ kJ.

  **Partie A. L’électrolyse**

  1. Écrire les demi-équations et l’équation de l’électrolyse de l’eau. Pourquoi parle-t-on de transformation forcée ?
  2. Montrer que l’énergie électrique consommée pour produire une mole de dihydrogène vaut $E_1 = 2\,F\,U$. La calculer.
  3. Calculer la masse et le volume de dihydrogène produits en $24$ h de fonctionnement à pleine puissance.

  **Partie B. Le bilan énergétique**

  4. Calculer le rendement de l’électrolyse, défini comme le rapport de l’énergie de combustion du dihydrogène produit à l’énergie électrique consommée.
  5. Le dihydrogène est ensuite reconverti en électricité dans une pile à combustible de rendement $50$ %. Quelle énergie électrique récupère-t-on sur les $24$ MW·h consommés ? Quel est le rendement global ?
  6. Pourquoi stocker l’électricité de cette façon malgré ce rendement ?

indices:
  - |
    $Q = n(\mathrm{e^-})\,F$ avec $n(\mathrm{e^-}) = 2\,n(\mathrm{H_2})$, et $E = U\,Q$.
  - |
    Nombre de moles produites en $24$ h $= \dfrac{P\,\Delta t}{E_1}$.

correction: |
  > **1. Démarche.** Réduction à la cathode, oxydation à l’anode.

  Cathode : $\mathrm{2\,H^+ + 2\,e^- \longrightarrow H_2}$ ; anode : $\mathrm{2\,H_2O \longrightarrow O_2 + 4\,H^+ + 4\,e^-}$ ; bilan : $\mathrm{2\,H_2O \longrightarrow 2\,H_2 + O_2}$. La réaction spontanée est l’inverse (combustion) ; l’électrolyseur impose ce sens grâce à l’énergie électrique.

  > **2. Démarche.** Pour une mole de $\mathrm{H_2}$, $2$ moles d’électrons.

  $Q = 2F$ et $E_1 = U\,Q = 2\,F\,U = 2 \times 96\,500 \times 1,9 \approx 3,7 \times 10^{5}$ J.

  > **3. Démarche.** $E = 1,0 \times 10^{6} \times 86\,400 = 8,64 \times 10^{10}$ J.

  $n(\mathrm{H_2}) = \dfrac{8,64 \times 10^{10}}{3,67 \times 10^{5}} \approx 2,4 \times 10^{5}$ mol, soit $m \approx 4,7 \times 10^{2}$ kg et $V \approx 5,7 \times 10^{3}$ m³ (à pression atmosphérique).

  > **4. Démarche.** $\dfrac{286}{367}$.

  Rendement $\approx 0,78$.

  > **5. Démarche.** $E_\text{récupérée} = 0,50 \times 2,36 \times 10^{5} \times 286 \times 10^{3}$ J.

  $E \approx 3,4 \times 10^{10}$ J $\approx 9,4$ MW·h. Rendement global : $\dfrac{9,4}{24} \approx 0,39$.

  > **6. Démarche.** Ce que permet le stockage.

  L’électricité éolienne est produite quand il y a du vent, pas forcément quand on en a besoin. Le dihydrogène se stocke longtemps et se transporte ; il sert aussi directement de combustible ou de réactif industriel sans émettre de dioxyde de carbone.

  **À retenir.** L’électrolyse convertit de l’énergie électrique en énergie chimique ; chaque conversion a un rendement inférieur à $1$, et le rendement global est le produit des rendements.
---
