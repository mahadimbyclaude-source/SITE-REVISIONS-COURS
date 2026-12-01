---
titre: Sérum physiologique et perfusion
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - quantite-de-matiere
  - Solutions aqueuses (Seconde)
ordre: 4

enonce: |
  Le sérum physiologique est une solution aqueuse de chlorure de sodium $\mathrm{NaCl}$ de concentration en masse $C_\mathrm{m} = 9,00$ g·L⁻¹. On l’utilise pour rincer les yeux ou pour certaines perfusions.

  Données : masses molaires, en g·mol⁻¹ : $\mathrm{Na} : 23,0$ ; $\mathrm{Cl} : 35,5$ ; $\mathrm{K} : 39,1$ ; glucose $\mathrm{C_6H_{12}O_6} : 180,0$.

  **Partie A. Préparer du sérum physiologique**

  1. Calculer la concentration en quantité de matière $C$ du chlorure de sodium dans le sérum physiologique.
  2. On veut préparer $250,0$ mL de sérum physiologique par dissolution. Quelle masse de chlorure de sodium faut-il peser ? Citer la verrerie nécessaire.
  3. Au laboratoire, on dispose aussi d’une solution mère de chlorure de sodium de concentration en masse $90,0$ g·L⁻¹. Quel volume de cette solution faut-il prélever pour préparer $250,0$ mL de sérum physiologique par dilution ?

  **Partie B. Pourquoi 9 g par litre ?**

  Quand on dissout du chlorure de sodium dans l’eau, chaque entité $\mathrm{NaCl}$ se sépare en deux ions : un ion $\mathrm{Na^+}$ et un ion $\mathrm{Cl^-}$. Ce n’est pas le cas du glucose, dont les molécules restent entières. Pour qu’une solution injectée ne fasse ni gonfler ni se ratatiner les globules rouges, elle doit contenir environ la même **concentration totale de particules dissoutes** que le sang, soit environ $0,3$ mol·L⁻¹.

  4. Calculer la concentration totale de particules dissoutes (ions $\mathrm{Na^+}$ et ions $\mathrm{Cl^-}$) dans le sérum physiologique.
  5. Une autre solution utilisée en perfusion contient du glucose à $50,0$ g·L⁻¹. Calculer la concentration de particules dissoutes de cette solution et la comparer à celle du sérum physiologique.
  6. Les deux solutions conviennent pour une perfusion, alors que leurs concentrations en masse sont très différentes. Expliquer pourquoi.
  7. Quelle concentration en masse de chlorure de potassium $\mathrm{KCl}$ (qui se sépare en ions $\mathrm{K^+}$ et $\mathrm{Cl^-}$) donnerait la même concentration de particules dissoutes que le sérum physiologique ?

indices:
  - |
    Le lien entre les deux concentrations est $C = \dfrac{C_\mathrm{m}}{M}$. Pour la dissolution, $m = C_\mathrm{m} \times V$ ; pour la dilution, le facteur de dilution est $F = \dfrac{C_0}{C_1}$ et le volume à prélever est $V_0 = \dfrac{V_1}{F}$.
  - |
    Une mole de $\mathrm{NaCl}$ dissoute donne une mole d’ions $\mathrm{Na^+}$ et une mole d’ions $\mathrm{Cl^-}$, soit deux moles de particules. Ce qui compte pour les globules rouges, c’est le **nombre** de particules dissoutes, pas leur masse.

correction: |
  > **1. Démarche.** On passe de la concentration en masse à la concentration en quantité de matière en divisant par la masse molaire, puisque $C_\mathrm{m} = C \times M$.

  $M(\mathrm{NaCl}) = 23,0 + 35,5 = 58,5$ g·mol⁻¹, donc :

  $$
  C = \frac{C_\mathrm{m}}{M} = \frac{9,00}{58,5} \approx 0,154\ \text{mol·L}^{-1}.
  $$

  > **2. Démarche.** La concentration en masse est la masse de soluté par litre : pour un volume $V$, il faut $m = C_\mathrm{m} \times V$, avec $V$ en litres.

  $$
  m = C_\mathrm{m} \times V = 9,00 \times 0,2500 = 2,25\ \text{g}.
  $$

  Verrerie : une coupelle et une balance pour peser, un entonnoir, une fiole jaugée de $250,0$ mL avec son bouchon, et une pissette d’eau distillée.

  > **3. Démarche.** La solution mère est $10$ fois plus concentrée que le sérum : il faut la diluer $10$ fois. Le volume à prélever est donc $10$ fois plus petit que le volume final.

  $$
  F = \frac{C_0}{C_1} = \frac{90,0}{9,00} = 10
  $$

  $$
  V_0 = \frac{V_1}{F} = \frac{250,0}{10} = 25,0\ \text{mL}.
  $$

  On prélève $25,0$ mL de solution mère à la pipette jaugée, on les verse dans une fiole jaugée de $250,0$ mL et on complète jusqu’au trait de jauge.

  > **4. Démarche.** On compte les particules : chaque entité $\mathrm{NaCl}$ dissoute donne deux ions. La concentration totale de particules est donc le double de la concentration en chlorure de sodium apporté.

  $$
  C_\text{particules} = 2 \times C \approx 2 \times 0,1538 \approx 0,308\ \text{mol·L}^{-1}.
  $$

  > **5. Démarche.** Le glucose ne se sépare pas : chaque molécule dissoute compte pour une seule particule. Sa concentration de particules est donc simplement sa concentration en quantité de matière, $C = \dfrac{C_\mathrm{m}}{M}$.

  $$
  C_\text{particules} = \frac{50,0}{180,0} \approx 0,278\ \text{mol·L}^{-1}.
  $$

  Les deux solutions ont des concentrations de particules proches, d’environ $0,3$ mol·L⁻¹, comme le sang.

  > **6. Démarche.** On compare ce que l’on sait des deux solutions : masses très différentes ($9$ contre $50$ g·L⁻¹), mais concentrations de particules voisines. On se demande laquelle de ces grandeurs compte pour les globules rouges.

  Ce qui compte pour les globules rouges, c’est le **nombre de particules dissoutes** par litre, pas leur masse. Une molécule de glucose ($180,0$ g·mol⁻¹) est beaucoup plus lourde qu’un ion $\mathrm{Na^+}$ ou $\mathrm{Cl^-}$, et chaque entité $\mathrm{NaCl}$ donne deux particules. Il faut donc une masse bien plus grande de glucose pour obtenir le même nombre de particules. C’est exactement pour cette raison que les chimistes comptent en moles : la quantité de matière mesure un nombre d’entités, alors que la masse dépend de leur nature.

  > **7. Démarche.** Le chlorure de potassium se sépare lui aussi en deux ions : pour obtenir la même concentration de particules, il faut la même concentration en quantité de matière que le chlorure de sodium, soit $C \approx 0,154$ mol·L⁻¹. On passe ensuite à la concentration en masse avec $C_\mathrm{m} = C \times M$.

  $M(\mathrm{KCl}) = 39,1 + 35,5 = 74,6$ g·mol⁻¹, donc :

  $$
  C_\mathrm{m} = C \times M \approx 0,1538 \times 74,6 \approx 11,5\ \text{g·L}^{-1}.
  $$

  Il faut $11,5$ g·L⁻¹ de chlorure de potassium, et non $9,00$ g·L⁻¹ : ses entités sont plus lourdes que celles du chlorure de sodium.

  **À retenir.** $C = \dfrac{C_\mathrm{m}}{M}$ permet de passer de la masse au nombre d’entités. Quand un effet dépend du nombre de particules, comme ici pour les globules rouges, c’est la concentration en quantité de matière qu’il faut comparer, pas la concentration en masse.
---
