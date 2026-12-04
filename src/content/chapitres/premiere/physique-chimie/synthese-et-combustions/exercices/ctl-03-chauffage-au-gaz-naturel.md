---
titre: Se chauffer au gaz naturel
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - synthese-et-combustions
  - quantite-de-matiere
ordre: 3

enonce: |
  Une maison est chauffée par une chaudière au gaz naturel, assimilé à du méthane $\mathrm{CH_4}$. Sa consommation annuelle correspond à une énergie de $12\,000$ kWh.

  Données :

  - $1$ kWh $= 3,6$ MJ $= 3\,600$ kJ.
  - Énergies de liaison (kJ·mol⁻¹) : $\mathrm{C{-}H}$ : $415$ ; $\mathrm{O{=}O}$ : $498$ ; $\mathrm{C{=}O}$ (dans $\mathrm{CO_2}$) : $804$ ; $\mathrm{O{-}H}$ : $463$.
  - Énergie molaire de combustion mesurée du méthane : $802$ kJ·mol⁻¹.
  - $M(\mathrm{C}) = 12,0$ g·mol⁻¹ ; $M(\mathrm{H}) = 1,0$ g·mol⁻¹ ; $M(\mathrm{O}) = 16,0$ g·mol⁻¹.
  - Volume molaire des gaz dans les conditions de l’exercice : $V_\mathrm{m} = 24,0$ L·mol⁻¹. L’air contient $21$ % de dioxygène en volume.

  **Partie A. La combustion**

  1. Écrire l’équation de la combustion complète du méthane.
  2. Écrire les formules développées de $\mathrm{CH_4}$, $\mathrm{O_2}$, $\mathrm{CO_2}$ et $\mathrm{H_2O}$.
  3. Estimer l’énergie molaire de combustion du méthane à partir des énergies de liaison. Comparer à la valeur mesurée.

  **Partie B. La consommation annuelle**

  4. Convertir la consommation annuelle en kilojoules.
  5. En utilisant la valeur mesurée de l’énergie molaire de combustion, calculer la quantité de matière, la masse et le volume de méthane brûlés en un an.
  6. Calculer le volume d’air nécessaire à cette combustion.

  **Partie C. Les enjeux**

  7. Calculer la masse de dioxyde de carbone rejetée en un an. Pourquoi ce rejet pose-t-il problème ?
  8. Pourquoi la chaudière doit-elle être raccordée à un conduit d’évacuation et entretenue chaque année ?

indices:
  - |
    Rompues : $4$ liaisons $\mathrm{C{-}H}$ et $2$ liaisons $\mathrm{O{=}O}$. Formées : $2$ liaisons $\mathrm{C{=}O}$ et $4$ liaisons $\mathrm{O{-}H}$.
  - |
    $n = \dfrac{Q}{E_\text{comb}}$, puis $m = n M$ et $V = n V_\mathrm{m}$.
  - |
    Il faut $2$ mol de dioxygène par mole de méthane ; l’air n’en contient que $21$ %.

correction: |
  > **1. Démarche.** On ajuste C, puis H, puis O.

  $$
  \mathrm{CH_4 + 2\,O_2 \longrightarrow CO_2 + 2\,H_2O}
  $$

  > **2. Démarche.** On représente toutes les liaisons : C forme $4$ liaisons, O en forme $2$, H une.

  Méthane : un carbone central lié à quatre hydrogènes par des liaisons simples. Dioxygène : $\mathrm{O{=}O}$. Dioxyde de carbone : $\mathrm{O{=}C{=}O}$. Eau : $\mathrm{H{-}O{-}H}$.

  > **3. Démarche.** On compte les liaisons rompues dans $1\,\mathrm{CH_4}$ et $2\,\mathrm{O_2}$, puis celles formées dans $1\,\mathrm{CO_2}$ et $2\,\mathrm{H_2O}$, et on fait « formées moins rompues ».

  - Rompues : $4 \times 415 + 2 \times 498 = 1\,660 + 996 = 2\,656$ kJ.
  - Formées : $2 \times 804 + 4 \times 463 = 1\,608 + 1\,852 = 3\,460$ kJ.
  - $E_\text{comb} \approx 3\,460 - 2\,656 = 804$ kJ·mol⁻¹.

  L’écart avec la valeur mesurée ($802$ kJ·mol⁻¹) est d’environ $0,25$ % : l’estimation est excellente.

  > **4. Démarche.** On multiplie par $3\,600$ kJ par kWh.

  $$
  Q = 12\,000 \times 3\,600 = 4,32 \times 10^{7}\ \text{kJ}
  $$

  > **5. Démarche.** On divise l’énergie par l’énergie molaire de combustion, puis on convertit en masse et en volume.

  $$
  n(\mathrm{CH_4}) = \frac{Q}{E_\text{comb}} = \frac{4,32 \times 10^{7}}{802} \approx 5,39 \times 10^{4}\ \text{mol}
  $$

  - Masse : $m = n \times M \approx 5,39 \times 10^{4} \times 16,0 \approx 8,62 \times 10^{5}$ g, soit environ $862$ kg.
  - Volume : $V = n \times V_\mathrm{m} \approx 5,39 \times 10^{4} \times 24,0 \approx 1,29 \times 10^{6}$ L, soit environ $1\,290$ m³.

  > **6. Démarche.** On calcule la quantité de dioxygène grâce à l’équation, son volume, puis le volume d’air qui le contient.

  $n(\mathrm{O_2}) = 2\,n(\mathrm{CH_4}) \approx 1,08 \times 10^{5}$ mol, soit $V(\mathrm{O_2}) \approx 1,08 \times 10^{5} \times 24,0 \approx 2,59 \times 10^{6}$ L.

  $$
  V(\text{air}) = \frac{V(\mathrm{O_2})}{0,21} \approx \frac{2,59 \times 10^{6}}{0,21} \approx 1,23 \times 10^{7}\ \text{L, soit environ } 12\,300\ \text{m}^3
  $$

  > **7. Démarche.** D’après l’équation, il se forme autant de $\mathrm{CO_2}$ qu’il brûle de méthane.

  $M(\mathrm{CO_2}) = 12,0 + 2 \times 16,0 = 44,0$ g·mol⁻¹.

  $$
  m(\mathrm{CO_2}) \approx 5,39 \times 10^{4} \times 44,0 \approx 2,37 \times 10^{6}\ \text{g, soit environ } 2,4\ \text{tonnes}
  $$

  Le dioxyde de carbone est un gaz à effet de serre : son accumulation dans l’atmosphère contribue au réchauffement climatique. Le méthane étant d’origine fossile, ce carbone, stocké depuis des millions d’années, vient s’ajouter à celui de l’atmosphère.

  > **8. Démarche.** On pense aux produits d’une combustion incomplète.

  Si l’air manque (conduit bouché, mauvais réglage, appareil encrassé), la combustion devient incomplète et produit du monoxyde de carbone, gaz incolore, inodore et très toxique. Le conduit évacue les gaz brûlés vers l’extérieur, et l’entretien garantit une combustion complète.

  **À retenir.** L’énergie molaire de combustion relie l’énergie consommée à la quantité de combustible brûlée ; l’équation relie ensuite cette quantité au dioxygène consommé et au dioxyde de carbone rejeté.
---
