---
titre: La constante d’une réaction acide-base
type: application
notion: Constante d’acidité
difficulte: Moyen
ordre: 10

enonce: |
  Données : $\mathrm{p}K_A(\couple{CH_3COOH}{CH_3COO^-}) = 4,8$ ; $\mathrm{p}K_A(\couple{NH_4^+}{NH_3}) = 9,2$ ; $\mathrm{p}K_A(\couple{H_2O}{HO^-}) = 14$.

  1. Montrer que la constante de la réaction $\mathrm{CH_3COOH + NH_3 \rightleftarrows CH_3COO^- + NH_4^+}$ vaut $K = 10^{\mathrm{p}K_{A2} - \mathrm{p}K_{A1}}$, où $\mathrm{p}K_{A1}$ est celui du couple de l’acide réactif. La calculer. La réaction est-elle totale ?
  2. Même question pour la réaction inverse $\mathrm{CH_3COO^- + NH_4^+ \rightleftarrows CH_3COOH + NH_3}$.
  3. Calculer la constante de la réaction de titrage de l’acide éthanoïque par la soude.
  4. Énoncer une règle simple pour savoir si une réaction acide-base est quasi totale.

indices:
  - |
    $K = \dfrac{K_{A1}}{K_{A2}}$, rapport des constantes d’acidité de l’acide réactif et de l’acide formé.
  - |
    Pour le titrage, l’acide formé est l’eau (couple $\couple{H_2O}{HO^-}$).

correction: |
  > **1. Démarche.** $K = \dfrac{K_{A1}}{K_{A2}} = \dfrac{10^{-\mathrm{p}K_{A1}}}{10^{-\mathrm{p}K_{A2}}}$.

  $K = 10^{9,2 - 4,8} = 10^{4,4} \approx 2,5 \times 10^{4}$ : supérieure à $10^4$, la réaction est quasi totale.

  > **2. Démarche.** Constante inverse.

  $K' = \dfrac{1}{K} = 10^{-4,4} \approx 4 \times 10^{-5}$ : la réaction ne se fait pratiquement pas.

  > **3. Démarche.** $\mathrm{CH_3COOH + HO^- \rightleftarrows CH_3COO^- + H_2O}$ : l’acide formé est $\mathrm{H_2O}$.

  $K = 10^{14 - 4,8} = 10^{9,2} \approx 1,6 \times 10^{9}$ : réaction totale, adaptée à un titrage.

  > **4. Démarche.** On généralise.

  Une réaction entre l’acide d’un couple de $\mathrm{p}K_{A1}$ et la base d’un couple de $\mathrm{p}K_{A2}$ est quasi totale si $\mathrm{p}K_{A2} - \mathrm{p}K_{A1} > 4$ : l’acide le plus fort réagit avec la base la plus forte.

  **À retenir.** $K = 10^{\mathrm{p}K_{A2} - \mathrm{p}K_{A1}}$ : une réaction acide-base est d’autant plus avancée que l’écart entre les $\mathrm{p}K_A$ est grand.
---
