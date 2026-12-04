---
titre: Bioéthanol ou essence ?
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - synthese-et-combustions
  - molecules-organiques
  - quantite-de-matiere
ordre: 4

enonce: |
  Le carburant E85 contient jusqu’à $85$ % de bioéthanol, produit par fermentation de betteraves ou de céréales. On compare l’éthanol à l’essence, assimilée à de l’octane.

  Données :

  <div class="tableau-defilant">

  | Combustible | éthanol $\mathrm{C_2H_6O}$ | octane $\mathrm{C_8H_{18}}$ |
  | --- | --- | --- |
  | Masse molaire (g·mol⁻¹) | $46,0$ | $114$ |
  | Masse volumique (kg·L⁻¹) | $0,79$ | $0,70$ |
  | Énergie molaire de combustion mesurée (kJ·mol⁻¹) | $1\,235$ | $5\,074$ |

  </div>

  - Énergies de liaison (kJ·mol⁻¹) : $\mathrm{C{-}H}$ : $415$ ; $\mathrm{C{-}C}$ : $348$ ; $\mathrm{C{-}O}$ : $360$ ; $\mathrm{O{-}H}$ : $463$ ; $\mathrm{O{=}O}$ : $498$ ; $\mathrm{C{=}O}$ (dans $\mathrm{CO_2}$) : $804$.
  - $M(\mathrm{CO_2}) = 44,0$ g·mol⁻¹.

  **Partie A. Les molécules et leurs combustions**

  1. Écrire la formule semi-développée de l’éthanol et préciser sa famille. À quelle famille appartient l’octane ?
  2. Écrire les équations des combustions complètes de l’éthanol et de l’octane.

  **Partie B. Énergie et liaisons**

  3. Faire l’inventaire des liaisons de la molécule d’éthanol.
  4. Estimer l’énergie molaire de combustion de l’éthanol à partir des énergies de liaison, en supposant toutes les espèces gazeuses.
  5. Comparer à la valeur mesurée et commenter.

  **Partie C. Énergie par litre**

  6. Calculer le pouvoir calorifique de chaque combustible, en MJ·kg⁻¹.
  7. En déduire l’énergie libérée par la combustion d’un litre de chaque combustible.
  8. Une voiture consomme $6,0$ L d’essence aux $100$ km. Estimer sa consommation avec de l’éthanol pur, à moteur de même efficacité.

  **Partie D. Bilan carbone**

  9. Calculer, pour chaque combustible, la masse de $\mathrm{CO_2}$ émise par mégajoule d’énergie libérée.
  10. Le bioéthanol émet-il moins de $\mathrm{CO_2}$ que l’essence lors de sa combustion ? Pourquoi le présente-t-on pourtant comme un carburant au meilleur bilan carbone ? Quelle limite peut-on citer ?

indices:
  - |
    Pour l’éthanol : $\mathrm{CH_3{-}CH_2{-}OH}$ contient $5$ liaisons $\mathrm{C{-}H}$, $1$ liaison $\mathrm{C{-}C}$, $1$ liaison $\mathrm{C{-}O}$ et $1$ liaison $\mathrm{O{-}H}$.
  - |
    $PC = \dfrac{E_\text{comb}}{M}$ ; des kJ·mol⁻¹ divisés par des g·mol⁻¹ donnent des kJ·g⁻¹, c’est-à-dire des MJ·kg⁻¹.
  - |
    Une mole d’éthanol produit $2$ mol de $\mathrm{CO_2}$ ; une mole d’octane en produit $8$.

correction: |
  > **1. Démarche.** On traduit le nom, puis on repère le groupe caractéristique.

  Éthanol : $\mathrm{CH_3{-}CH_2{-}OH}$, groupe hydroxyle : **alcool**. L’octane, formé uniquement de C et H avec des liaisons simples, est un **alcane**.

  > **2. Démarche.** On ajuste C, puis H, puis O, sans oublier l’oxygène de l’éthanol.

  $$
  \mathrm{C_2H_6O + 3\,O_2 \longrightarrow 2\,CO_2 + 3\,H_2O}
  $$

  $$
  \mathrm{2\,C_8H_{18} + 25\,O_2 \longrightarrow 16\,CO_2 + 18\,H_2O}
  $$

  > **3. Démarche.** On développe la formule en comptant toutes les liaisons.

  Dans $\mathrm{CH_3{-}CH_2{-}OH}$ : $3 + 2 = 5$ liaisons $\mathrm{C{-}H}$, $1$ liaison $\mathrm{C{-}C}$, $1$ liaison $\mathrm{C{-}O}$ et $1$ liaison $\mathrm{O{-}H}$.

  > **4. Démarche.** On compte les liaisons rompues dans $1$ éthanol et $3\,\mathrm{O_2}$, puis celles formées dans $2\,\mathrm{CO_2}$ et $3\,\mathrm{H_2O}$.

  $$
  E_\text{rompues} = 5 \times 415 + 348 + 360 + 463 + 3 \times 498 = 2\,075 + 348 + 360 + 463 + 1\,494 = 4\,740\ \text{kJ}
  $$

  $$
  E_\text{formées} = 4 \times 804 + 6 \times 463 = 3\,216 + 2\,778 = 5\,994\ \text{kJ}
  $$

  $$
  E_\text{comb} \approx 5\,994 - 4\,740 = 1\,254\ \text{kJ·mol}^{-1}
  $$

  > **5. Démarche.** On calcule l’écart relatif et on discute les hypothèses du calcul.

  $\dfrac{1\,254 - 1\,235}{1\,235} \approx 0,015$, soit un écart d’environ $1,5$ %. L’estimation est bonne. L’écart vient de ce que les énergies de liaison sont des valeurs moyennes, et de ce que l’éthanol est en réalité liquide : il faut une énergie supplémentaire pour le vaporiser (rompre ses liaisons hydrogène), ce qui diminue l’énergie réellement libérée.

  > **6. Démarche.** On divise l’énergie molaire par la masse molaire.

  - Éthanol : $PC = \dfrac{1\,235}{46,0} \approx 26,8$ MJ·kg⁻¹.
  - Octane : $PC = \dfrac{5\,074}{114} \approx 44,5$ MJ·kg⁻¹.

  > **7. Démarche.** Un litre a une masse $m = \rho \times 1$ L ; l’énergie vaut $Q = m \times PC$.

  - Éthanol : $m = 0,79$ kg, $Q \approx 0,79 \times 26,8 \approx 21,2$ MJ.
  - Octane : $m = 0,70$ kg, $Q \approx 0,70 \times 44,5 \approx 31,2$ MJ.

  > **8. Démarche.** À efficacité égale, le moteur a besoin de la même énergie : on cherche le volume d’éthanol qui libère autant d’énergie que $6,0$ L d’essence.

  $6,0$ L d’essence libèrent environ $6,0 \times 31,2 \approx 187$ MJ. Il faut donc

  $$
  V \approx \frac{187}{21,2} \approx 8,8\ \text{L d’éthanol aux } 100\ \text{km}
  $$

  soit environ $1,5$ fois plus en volume.

  > **9. Démarche.** On calcule la masse de $\mathrm{CO_2}$ produite par mole de combustible, puis on la divise par l’énergie libérée par mole, en MJ.

  - Éthanol : $2 \times 44,0 = 88,0$ g de $\mathrm{CO_2}$ pour $1,235$ MJ, soit $\dfrac{88,0}{1,235} \approx 71$ g·MJ⁻¹.
  - Octane : $8 \times 44,0 = 352$ g de $\mathrm{CO_2}$ pour $5,074$ MJ, soit $\dfrac{352}{5,074} \approx 69$ g·MJ⁻¹.

  > **10. Démarche.** On compare les deux résultats, puis on s’interroge sur l’origine du carbone rejeté.

  À énergie égale, la combustion de l’éthanol rejette légèrement **plus** de $\mathrm{CO_2}$ que celle de l’essence. Mais le carbone du bioéthanol vient du $\mathrm{CO_2}$ que les plantes ont prélevé dans l’atmosphère en poussant, quelques mois plus tôt : sa combustion le rend à l’air, sans ajouter de carbone ancien, au contraire de l’essence, d’origine fossile. Limite : cultiver, récolter, transporter les plantes et distiller l’éthanol consomme de l’énergie, souvent fossile, et des terres agricoles ; le bilan réel est donc moins favorable que ce raisonnement simple.

  **À retenir.** Comparer des combustibles demande plusieurs critères : énergie par kilogramme ou par litre, $\mathrm{CO_2}$ émis par mégajoule, et origine du carbone (fossile ou récemment prélevé dans l’air).
---
