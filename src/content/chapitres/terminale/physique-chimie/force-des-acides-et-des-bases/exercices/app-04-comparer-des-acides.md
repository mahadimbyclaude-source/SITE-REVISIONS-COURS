---
titre: Comparer des acides faibles
type: application
notion: Constante d’acidité
difficulte: Moyen
ordre: 4

enonce: |
  On prépare deux solutions de même concentration $c = 1,0 \times 10^{-2}$ mol·L⁻¹ : l’une d’acide méthanoïque, l’autre d’acide éthanoïque. Leurs pH valent $2,9$ et $3,4$.

  1. Calculer le taux d’avancement final de la réaction de chaque acide avec l’eau.
  2. Quel est l’acide le plus fort ? Est-ce cohérent avec leurs $\mathrm{p}K_A$ ($3,75$ et $4,8$) ?
  3. Montrer que la constante de la réaction $\mathrm{HCOOH + CH_3COO^- \rightleftarrows HCOO^- + CH_3COOH}$ vaut $K = \dfrac{K_{A1}}{K_{A2}}$, où $K_{A1}$ et $K_{A2}$ sont les constantes d’acidité des deux couples. La calculer.

indices:
  - |
    $\tau = \dfrac{[\mathrm{H_3O^+}]_f}{c}$.
  - |
    Multiplier et diviser $K$ par $[\mathrm{H_3O^+}]$.

correction: |
  > **1. Démarche.** $[\mathrm{H_3O^+}] = 10^{-\mathrm{pH}}$, puis $\tau$.

  Acide méthanoïque : $[\mathrm{H_3O^+}] \approx 1,3 \times 10^{-3}$, $\tau \approx 13$ %. Acide éthanoïque : $4,0 \times 10^{-4}$, $\tau \approx 4$ %.

  > **2. Démarche.** Plus grand taux d’avancement, plus fort.

  L’acide méthanoïque est le plus fort ; c’est cohérent : son $\mathrm{p}K_A$ est le plus petit.

  > **3. Démarche.** $K = \dfrac{[\mathrm{HCOO^-}]\,[\mathrm{CH_3COOH}]}{[\mathrm{HCOOH}]\,[\mathrm{CH_3COO^-}]} \times \dfrac{[\mathrm{H_3O^+}]}{[\mathrm{H_3O^+}]}$.

  On regroupe : $K = \dfrac{[\mathrm{HCOO^-}]\,[\mathrm{H_3O^+}]}{[\mathrm{HCOOH}]} \times \dfrac{[\mathrm{CH_3COOH}]}{[\mathrm{CH_3COO^-}]\,[\mathrm{H_3O^+}]} = \dfrac{K_{A1}}{K_{A2}} = 10^{4,8 - 3,75} \approx 11$.

  **À retenir.** À concentration égale, l’acide le plus fort a le plus grand taux d’avancement dans l’eau ; la constante d’une réaction acide-base vaut $\dfrac{K_A(\text{acide réactif})}{K_A(\text{acide formé})}$.
---
