---
titre: Une gamme de solutions colorées
type: application
notion: Dilution
difficulte: Moyen
ordre: 12

enonce: |
  On dispose d’une solution mère d’un colorant bleu, de concentration $C_0 = 2,0 \times 10^{-4}$ mol·L⁻¹. On veut préparer quatre solutions filles, chacune dans une fiole jaugée de $50,0$ mL, avec les facteurs de dilution $F = 2$, $4$, $5$ et $10$.

  1. Pour chaque solution fille, calculer le volume $V_0$ de solution mère à prélever et la concentration $C_1$ obtenue. Présenter les résultats dans un tableau.
  2. Le laboratoire ne possède pas de pipette jaugée de $12,5$ mL, mais il possède des pipettes jaugées de $5,0$, $10,0$ et $25,0$ mL, et des fioles jaugées de $50,0$ et $100,0$ mL. Proposer une façon de préparer quand même une solution de facteur de dilution $4$.
  3. Pour préparer la solution de facteur $5$, un élève verse $10,0$ mL de solution mère dans un bécher et y ajoute $50,0$ mL d’eau. Quelle est la concentration de sa solution ? Quelle erreur a-t-il commise ?

indices:
  - |
    Le facteur de dilution est le rapport des volumes et des concentrations : $V_0 = \dfrac{V_1}{F}$ et $C_1 = \dfrac{C_0}{F}$.
  - |
    Pour la question 2, cherche un couple (pipette, fiole) dont le rapport des volumes vaut $4$. Pour la question 3, calcule le volume **total** de la solution de l’élève, puis utilise la conservation de la quantité de soluté.

correction: |
  > **1. Démarche.** Diluer $F$ fois, c’est rendre le volume $F$ fois plus grand et la concentration $F$ fois plus petite. Ici $V_1 = 50,0$ mL, donc $V_0 = \dfrac{50,0}{F}$ et $C_1 = \dfrac{C_0}{F}$.

  | $F$ | $2$ | $4$ | $5$ | $10$ |
  | --- | --- | --- | --- | --- |
  | $V_0$ (mL) | $25,0$ | $12,5$ | $10,0$ | $5,0$ |
  | $C_1$ (mol·L⁻¹) | $1,0 \times 10^{-4}$ | $5,0 \times 10^{-5}$ | $4,0 \times 10^{-5}$ | $2,0 \times 10^{-5}$ |

  > **2. Démarche.** Le facteur de dilution ne dépend que du **rapport** $\dfrac{V_1}{V_0}$, pas des volumes eux-mêmes. On cherche donc une pipette et une fiole dont les volumes sont dans le rapport $4$.

  Avec la pipette jaugée de $25,0$ mL et la fiole jaugée de $100,0$ mL :

  $$
  F = \frac{V_1}{V_0} = \frac{100,0}{25,0} = 4.
  $$

  On prélève $25,0$ mL de solution mère, on les verse dans la fiole de $100,0$ mL et on complète jusqu’au trait de jauge. On obtient la même concentration $C_1 = 5,0 \times 10^{-5}$ mol·L⁻¹, simplement en plus grande quantité.

  > **3. Démarche.** La quantité de soluté se conserve. Il faut donc trouver le volume réel de la solution de l’élève : il a **ajouté** $50,0$ mL d’eau à $10,0$ mL de solution, au lieu de **compléter jusqu’à** $50,0$ mL.

  Le volume final vaut environ $10,0 + 50,0 = 60,0$ mL. Par conservation de la quantité de soluté :

  $$
  C = \frac{C_0 \times V_0}{V} = \frac{2,0 \times 10^{-4} \times 10,0}{60,0} \approx 3,3 \times 10^{-5}\ \text{mol·L}^{-1}.
  $$

  Il a obtenu un facteur de dilution de $6$ au lieu de $5$. Son erreur : le volume qui compte est le volume **total** de la solution fille, et non le volume d’eau ajouté. Il fallait verser les $10,0$ mL dans une fiole jaugée de $50,0$ mL et compléter jusqu’au trait de jauge.

  **À retenir.** $F = \dfrac{V_1}{V_0} = \dfrac{C_0}{C_1}$ : seul le rapport des volumes compte. On « complète jusqu’à » un volume final dans une fiole jaugée ; on n’« ajoute » pas un volume d’eau.
---
