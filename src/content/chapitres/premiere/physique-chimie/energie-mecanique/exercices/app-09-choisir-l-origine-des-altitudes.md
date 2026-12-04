---
titre: Choisir l’origine des altitudes
type: application
notion: Conservation de l’énergie mécanique
difficulte: Facile
ordre: 9

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹.

  Un livre de $800$ g est posé sur une étagère, à $1,8$ m du sol. Il tombe sur une table située à $0,80$ m du sol.

  1. Calculer l’énergie potentielle de pesanteur du livre sur l’étagère, puis sur la table, en prenant l’origine des altitudes au niveau du sol.
  2. Refaire les calculs en prenant l’origine des altitudes au niveau de la table.
  3. Dans chaque cas, calculer la variation d’énergie potentielle $\Delta E_\mathrm{pp}$ entre l’étagère et la table. Conclure.
  4. Calculer le travail du poids pendant la chute et le comparer à $\Delta E_\mathrm{pp}$.
  5. L’action de l’air étant négligée, en déduire la vitesse du livre quand il touche la table.

indices:
  - |
    $E_\mathrm{pp} = m\,g\,z$, où $z$ est l’altitude mesurée à partir de l’origine choisie, sur un axe orienté vers le haut.
  - |
    $W_{AB}(\vec{P}) = -\Delta E_\mathrm{pp}$.

correction: |
  > **1. Démarche.** On applique $E_\mathrm{pp} = m\,g\,z$ avec $z$ mesuré depuis le sol.

  - Sur l’étagère : $E_\mathrm{pp} = 0,800 \times 9,81 \times 1,8 \approx 14,1$ J.
  - Sur la table : $E_\mathrm{pp} = 0,800 \times 9,81 \times 0,80 \approx 6,3$ J.

  > **2. Démarche.** Avec l’origine sur la table, les altitudes deviennent $1,0$ m et $0$.

  - Sur l’étagère : $E_\mathrm{pp} = 0,800 \times 9,81 \times 1,0 \approx 7,8$ J.
  - Sur la table : $E_\mathrm{pp} = 0$.

  > **3. Démarche.** On calcule $E_\mathrm{pp}(\text{table}) - E_\mathrm{pp}(\text{étagère})$ dans les deux cas.

  - Origine au sol : $\Delta E_\mathrm{pp} = 6,3 - 14,1 \approx -7,8$ J.
  - Origine sur la table : $\Delta E_\mathrm{pp} = 0 - 7,8 = -7,8$ J.

  La valeur de $E_\mathrm{pp}$ dépend de l’origine choisie, mais sa **variation** n’en dépend pas : seules les variations ont un sens physique.

  > **4. Démarche.** $W(\vec{P}) = m\,g\,(z_A - z_B)$, avec une chute de $1,0$ m.

  $W(\vec{P}) = 0,800 \times 9,81 \times 1,0 \approx +7,8$ J $= -\Delta E_\mathrm{pp}$ : le travail moteur du poids correspond exactement à la diminution de l’énergie potentielle.

  > **5. Démarche.** L’énergie mécanique se conserve : l’énergie potentielle perdue devient de l’énergie cinétique.

  $$
  \frac{1}{2} \times 0,800 \times v^2 = 7,8 \quad \Longrightarrow \quad v = \sqrt{\frac{2 \times 7,8}{0,800}} \approx 4,4\ \text{m·s}^{-1}
  $$

  **À retenir.** L’énergie potentielle de pesanteur dépend de l’origine des altitudes, choisie librement ; ses variations, elles, n’en dépendent pas. On choisit donc l’origine qui simplifie les calculs, souvent le point le plus bas.
---
