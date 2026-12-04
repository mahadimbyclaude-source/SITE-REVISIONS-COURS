---
titre: Estimer une énergie de combustion avec les liaisons
type: application
notion: Énergies de liaison
difficulte: Moyen
ordre: 11

enonce: |
  On étudie la combustion complète du propane $\mathrm{C_3H_8}$, toutes les espèces étant à l’état gazeux.

  Énergies de liaison (kJ·mol⁻¹) : $\mathrm{C{-}H}$ : $415$ ; $\mathrm{C{-}C}$ : $348$ ; $\mathrm{O{=}O}$ : $498$ ; $\mathrm{C{=}O}$ (dans $\mathrm{CO_2}$) : $804$ ; $\mathrm{O{-}H}$ : $463$.

  1. Écrire l’équation de la combustion complète du propane.
  2. Écrire la formule semi-développée du propane, puis compter ses liaisons $\mathrm{C{-}H}$ et $\mathrm{C{-}C}$.
  3. Calculer l’énergie nécessaire pour rompre toutes les liaisons des réactifs, pour une mole de propane.
  4. Calculer l’énergie libérée par la formation des liaisons des produits.
  5. En déduire une estimation de l’énergie molaire de combustion du propane.
  6. La valeur mesurée est $2\,044$ kJ·mol⁻¹. Calculer l’écart relatif et expliquer pourquoi le calcul ne donne qu’une estimation.

indices:
  - |
    $\mathrm{CO_2}$ contient deux liaisons $\mathrm{C{=}O}$ ; $\mathrm{H_2O}$ contient deux liaisons $\mathrm{O{-}H}$. Tiens compte des coefficients de l’équation.
  - |
    $E_\text{comb} \approx \sum E_\ell(\text{formées}) - \sum E_\ell(\text{rompues})$.

correction: |
  > **1. Démarche.** On ajuste C, puis H, puis O.

  $$
  \mathrm{C_3H_8 + 5\,O_2 \longrightarrow 3\,CO_2 + 4\,H_2O}
  $$

  > **2. Démarche.** On écrit l’enchaînement des carbones, puis on compte les liaisons, hydrogènes compris.

  $\mathrm{CH_3{-}CH_2{-}CH_3}$ : $2$ liaisons $\mathrm{C{-}C}$ et $3 + 2 + 3 = 8$ liaisons $\mathrm{C{-}H}$.

  > **3. Démarche.** On additionne les énergies des liaisons rompues : celles d’une molécule de propane et celles de $5$ molécules de dioxygène.

  $$
  E_\text{rompues} = 8 \times 415 + 2 \times 348 + 5 \times 498 = 3\,320 + 696 + 2\,490 = 6\,506\ \text{kJ}
  $$

  > **4. Démarche.** On additionne les énergies des liaisons formées dans $3$ molécules de $\mathrm{CO_2}$ ($6$ liaisons $\mathrm{C{=}O}$) et $4$ molécules d’eau ($8$ liaisons $\mathrm{O{-}H}$).

  $$
  E_\text{formées} = 6 \times 804 + 8 \times 463 = 4\,824 + 3\,704 = 8\,528\ \text{kJ}
  $$

  > **5. Démarche.** L’énergie libérée est la différence entre l’énergie récupérée en formant les liaisons et celle dépensée pour les rompre.

  $$
  E_\text{comb} \approx 8\,528 - 6\,506 = 2\,022\ \text{kJ·mol}^{-1}
  $$

  > **6. Démarche.** On calcule l’écart relatif, puis on discute les limites de la méthode.

  $$
  \frac{2\,044 - 2\,022}{2\,044} \approx 0,011 \text{, soit environ } 1\ \%
  $$

  L’accord est bon, mais ce n’est qu’une estimation : les énergies de liaison sont des **valeurs moyennes**, calculées sur de nombreuses molécules, alors que l’énergie d’une liaison dépend légèrement de son environnement ; elles ne valent en outre que pour des espèces à l’état gazeux.

  **À retenir.** Pour estimer une énergie de combustion, on compte toutes les liaisons rompues et formées, en multipliant par les coefficients de l’équation, puis on fait « formées moins rompues ».
---
