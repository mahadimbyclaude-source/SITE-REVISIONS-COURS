---
titre: Le sulfate de cuivre du jardinier
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - quantite-de-matiere
  - couleurs-et-vision
ordre: 6

enonce: |
  Les jardiniers utilisent du sulfate de cuivre pentahydraté $\mathrm{CuSO_4,5H_2O}$ pour protéger la vigne et les arbres fruitiers contre certains champignons. Sur un sac de cristaux bleus vendu en jardinerie, on lit : « teneur en sulfate de cuivre pentahydraté : $98\,\%$ ». Cela signifie que $100$ g de produit contiennent $98$ g de $\mathrm{CuSO_4,5H_2O}$, le reste étant des impuretés incolores.

  On veut vérifier cette indication par spectrophotométrie. Les solutions contiennent des ions cuivre(II) $\mathrm{Cu^{2+}}$, responsables de la couleur bleue ; chaque entité $\mathrm{CuSO_4,5H_2O}$ dissoute libère un ion $\mathrm{Cu^{2+}}$.

  Donnée : masse molaire du sulfate de cuivre pentahydraté : $M = 249,7$ g·mol⁻¹.

  **Partie A. Une solution mère**

  On dissout $m_0 = 12,49$ g de sulfate de cuivre pentahydraté **pur** (produit de laboratoire) dans une fiole jaugée de $250,0$ mL, et on complète jusqu’au trait de jauge avec de l’eau distillée.

  1. Calculer la concentration $C_0$ en ions cuivre(II) de cette solution mère.
  2. Décrire les étapes de cette préparation, en citant la verrerie utilisée.

  **Partie B. Une gamme d’étalons**

  À partir de la solution mère, on prépare cinq solutions étalons de $50,0$ mL chacune, de concentrations $0,020$ ; $0,040$ ; $0,060$ ; $0,080$ et $0,100$ mol·L⁻¹.

  3. Calculer, pour chaque étalon, le volume de solution mère à prélever et le facteur de dilution.

  **Partie C. Les mesures**

  4. Le spectre d’absorption des ions cuivre(II) présente un maximum vers $800$ nm. Expliquer, à l’aide de ce spectre, la couleur bleue des solutions. Pourquoi règle-t-on le spectrophotomètre sur $800$ nm ?
  5. On mesure l’absorbance des étalons à $800$ nm :

  | $C$ (mol·L⁻¹) | $0,020$ | $0,040$ | $0,060$ | $0,080$ | $0,100$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,24$ | $0,49$ | $0,73$ | $0,98$ | $1,22$ |

  Montrer que ces mesures vérifient la loi de Beer-Lambert et déterminer le coefficient $k$.

  **Partie D. Le produit du commerce**

  On dissout $2,50$ g du produit acheté en jardinerie dans une fiole jaugée de $100,0$ mL. L’absorbance de cette solution $S$ à $800$ nm vaut $A_S = 1,20$.

  6. Calculer la concentration en ions cuivre(II) de la solution $S$.
  7. En déduire la masse de sulfate de cuivre pentahydraté contenue dans les $2,50$ g de produit.
  8. Calculer la teneur en sulfate de cuivre pentahydraté du produit. L’indication du sac est-elle vérifiée ?
  9. Un élève propose de dissoudre plutôt $10,0$ g de produit dans la fiole de $100,0$ mL, « pour être plus précis ». Prévoir l’absorbance de sa solution et expliquer pourquoi ce n’est pas une bonne idée.

indices:
  - |
    Partie A : $n_0 = \dfrac{m_0}{M}$ puis $C_0 = \dfrac{n_0}{V}$. Partie B : la quantité de soluté se conserve lors d’une dilution, donc $V_0 = \dfrac{C \times V}{C_0}$. Partie C : la solution a la couleur complémentaire de celle qu’elle absorbe ; la loi est vérifiée si $\dfrac{A}{C}$ est constant.
  - |
    Partie D : $C_S = \dfrac{A_S}{k}$, puis $n = C_S \times V$ et $m = n \times M$. La teneur est le rapport de la masse de sulfate de cuivre pentahydraté à la masse de produit dissous. Question 9 : fais le calcul de $C$ puis de $A = k \times C$ pour $10,0$ g, et compare aux absorbances des étalons.

correction: |
  > **1. Démarche.** Le solide est pesé : on passe de la masse à la quantité de matière avec $n = \dfrac{m}{M}$, puis à la concentration avec $C = \dfrac{n}{V}$. Une entité dissoute donne un ion $\mathrm{Cu^{2+}}$, donc $n(\mathrm{Cu^{2+}}) = n(\mathrm{CuSO_4,5H_2O})$.

  $$
  n_0 = \frac{m_0}{M} = \frac{12,49}{249,7} \approx 5,002 \times 10^{-2}\ \text{mol}
  \qquad \text{donc} \qquad
  C_0 = \frac{n_0}{V} = \frac{5,002 \times 10^{-2}}{0,2500} \approx 0,200\ \text{mol·L}^{-1}.
  $$

  > **2. Démarche.** On suit le protocole de dissolution : pesée précise, transfert sans perte, dissolution, puis ajustement du volume au trait de jauge pour connaître exactement le volume de la solution.

  1. Peser $12,49$ g de cristaux dans une coupelle, sur une balance.
  2. Les introduire dans la fiole jaugée de $250,0$ mL avec un entonnoir, en rinçant la coupelle et l’entonnoir à l’eau distillée.
  3. Remplir la fiole aux trois quarts d’eau distillée, boucher et agiter jusqu’à dissolution complète.
  4. Compléter jusqu’au trait de jauge, boucher et retourner plusieurs fois pour homogénéiser.

  > **3. Démarche.** Lors d’une dilution, la quantité d’ions cuivre(II) prélevée se retrouve entièrement dans la fiole : $C_0 \times V_0 = C \times V$, avec $V = 50,0$ mL. Le facteur de dilution vaut $F = \dfrac{C_0}{C}$.

  | $C$ (mol·L⁻¹) | $0,020$ | $0,040$ | $0,060$ | $0,080$ | $0,100$ |
  | --- | --- | --- | --- | --- | --- |
  | $V_0 = \dfrac{C \times 50,0}{0,200}$ (mL) | $5,0$ | $10,0$ | $15,0$ | $20,0$ | $25,0$ |
  | $F = \dfrac{C_0}{C}$ | $10$ | $5$ | $3,3$ | $2,5$ | $2$ |

  Chaque volume est prélevé avec une pipette jaugée et versé dans une fiole jaugée de $50,0$ mL, que l’on complète jusqu’au trait de jauge.

  > **4. Démarche.** La couleur d’une solution est la complémentaire de la couleur qu’elle absorbe le plus. Pour la mesure, on se place là où l’absorbance est maximale.

  Le maximum d’absorption vers $800$ nm correspond au rouge : les ions cuivre(II) absorbent surtout le rouge et l’orangé, et transmettent le reste de la lumière blanche. Les solutions paraissent bleues (bleu-cyan), la couleur complémentaire du rouge. On règle l’appareil sur $800$ nm, la longueur d’onde où l’absorbance est la plus grande : c’est là qu’elle varie le plus avec la concentration, donc que la mesure est la plus précise.

  > **5. Démarche.** La loi de Beer-Lambert ($A = k \times C$) est vérifiée si le rapport $\dfrac{A}{C}$ est le même pour tous les étalons, aux erreurs de mesure près.

  | $C$ (mol·L⁻¹) | $0,020$ | $0,040$ | $0,060$ | $0,080$ | $0,100$ |
  | --- | --- | --- | --- | --- | --- |
  | $\dfrac{A}{C}$ (L·mol⁻¹) | $12,0$ | $12,3$ | $12,2$ | $12,3$ | $12,2$ |

  Le rapport est pratiquement constant : l’absorbance est proportionnelle à la concentration, la loi de Beer-Lambert est vérifiée. En faisant la moyenne, $k \approx 12,2$ L·mol⁻¹. (On obtiendrait la même valeur avec le coefficient directeur de la droite $A = f(C)$, qui passe par l’origine.)

  > **6. Démarche.** L’absorbance de $S$ ($1,20$) est dans le domaine des étalons (de $0,24$ à $1,22$) : on peut appliquer la loi.

  $$
  C_S = \frac{A_S}{k} = \frac{1,20}{12,2} \approx 9,84 \times 10^{-2}\ \text{mol·L}^{-1}.
  $$

  > **7. Démarche.** La concentration donne la quantité d’ions cuivre(II) dans la fiole, qui est aussi la quantité de sulfate de cuivre pentahydraté dissous ; la masse molaire donne ensuite la masse.

  $$
  n = C_S \times V = 9,84 \times 10^{-2} \times 0,1000 = 9,84 \times 10^{-3}\ \text{mol}
  $$

  $$
  m = n \times M = 9,84 \times 10^{-3} \times 249,7 \approx 2,46\ \text{g}.
  $$

  > **8. Démarche.** La teneur compare la masse de sulfate de cuivre pentahydraté trouvée à la masse de produit dissous.

  $$
  \text{teneur} = \frac{2,46}{2,50} \approx 0,98 = 98\,\%.
  $$

  On retrouve la teneur indiquée sur le sac : l’indication est vérifiée.

  > **9. Démarche.** On prévoit la concentration puis l’absorbance de la solution proposée, et on vérifie qu’elle reste dans le domaine des étalons.

  Avec $10,0$ g de produit, soit $4$ fois plus que $2,50$ g, la concentration serait $4$ fois plus grande : $C \approx 4 \times 9,84 \times 10^{-2} \approx 0,39$ mol·L⁻¹. Si la loi s’appliquait encore, on aurait $A \approx 12,2 \times 0,39 \approx 4,8$. Cette absorbance dépasse largement celle de l’étalon le plus concentré ($1,22$) : on ne sait pas si la loi de Beer-Lambert reste valable, et une mesure aussi élevée est imprécise. Il faudrait diluer la solution avant la mesure. Peser une masse plus grande n’apporte rien : $2,50$ g pesés au centième de gramme suffisent.

  **À retenir.** Pour doser une espèce colorée, on prépare des étalons (par dissolution puis dilution), on vérifie la loi de Beer-Lambert et on calcule $k$, puis $C = \dfrac{A}{k}$ pour la solution étudiée, à condition que son absorbance soit dans le domaine des étalons. On remonte ensuite à la quantité de matière ($n = C \times V$) et à la masse ($m = n \times M$).
---
