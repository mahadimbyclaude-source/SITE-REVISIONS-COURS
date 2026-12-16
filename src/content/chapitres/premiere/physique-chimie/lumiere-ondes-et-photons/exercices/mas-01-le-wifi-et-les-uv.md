---
titre: Le Wi-Fi est-il plus dangereux que les UV ?
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - lumiere-ondes-et-photons
  - synthese-et-combustions
ordre: 1
enonce: |
  Une box Wi-Fi émet une puissance d’environ $0,10$ W, sous forme d’ondes électromagnétiques de fréquence $2,4$ GHz. Une petite lampe UV émet une puissance du même ordre, à la longueur d’onde de $250$ nm. Pourtant, les UV peuvent abîmer la peau et l’ADN, alors que le Wi-Fi, à cette puissance, ne casse aucune molécule. Pourquoi ?

  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J ; $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹ ; énergie de la liaison $\mathrm{C{-}C}$ : $348$ kJ·mol⁻¹.

  **Partie A. Des photons très différents**

  1. Calculer la longueur d’onde des ondes Wi-Fi. Situer ces ondes et les UV dans le spectre électromagnétique.
  2. Calculer l’énergie d’un photon Wi-Fi et celle d’un photon UV de $250$ nm, en joules puis en électronvolts.
  3. Combien de photons la box Wi-Fi émet-elle par seconde ? Et une lampe UV de même puissance ?

  **Partie B. Casser une liaison**

  4. Calculer l’énergie nécessaire pour rompre **une** liaison $\mathrm{C{-}C}$, en joules puis en électronvolts.
  5. Un photon peut-il rompre une liaison $\mathrm{C{-}C}$ ? Déterminer la longueur d’onde maximale d’un photon capable de le faire. Dans quel domaine se situe-t-elle ?
  6. On admet qu’une molécule n’absorbe qu’un photon à la fois, et qu’elle ne peut pas « accumuler » l’énergie de plusieurs photons. Expliquer pourquoi, même très nombreux, les photons Wi-Fi ne peuvent pas rompre de liaison, alors qu’un seul photon UV le peut.

  **Partie C. Et la lumière visible ?**

  7. Calculer l’énergie d’un photon de lumière rouge ($700$ nm) et d’un photon violet ($400$ nm). Peuvent-ils rompre une liaison $\mathrm{C{-}C}$ ? Pourquoi les crèmes solaires filtrent-elles les UV, et pas la lumière visible ?
  8. Quel est alors l’effet principal des ondes Wi-Fi sur la matière ? Pourquoi un four à micro-ondes, de fréquence voisine, chauffe-t-il les aliments ?
indices:
  - |
    Piste générale : $\lambda = \dfrac{c}{\nu}$ et $E = h\,\nu = \dfrac{h\,c}{\lambda}$. Le nombre de photons par seconde est la puissance divisée par l’énergie d’un photon. L’énergie d’une liaison, pour une seule liaison, s’obtient en divisant l’énergie molaire par $N_\mathrm{A}$.
  - |
    Plus précis : photon Wi-Fi : $E \approx 1,6 \times 10^{-24}$ J $\approx 1 \times 10^{-5}$ eV ; photon UV : $E \approx 8,0 \times 10^{-19}$ J $\approx 5,0$ eV. Une liaison $\mathrm{C{-}C}$ : $\dfrac{348 \times 10^{3}}{6,02 \times 10^{23}} \approx 5,8 \times 10^{-19}$ J $\approx 3,6$ eV.
correction: |
  > **1. Démarche.** $\lambda = \dfrac{c}{\nu}$, puis on situe dans le spectre.

  $\lambda = \dfrac{3,00 \times 10^{8}}{2,4 \times 10^{9}} \approx 0,13$ m $= 13$ cm : ce sont des ondes radio (micro-ondes), de longueur d’onde bien plus grande que celle de la lumière visible. Les UV à $250$ nm ont une longueur d’onde plus courte que le violet ($400$ nm) : ils sont au-delà du visible, du côté des grandes énergies.

  > **2. Démarche.** $E = h\,\nu$ pour le Wi-Fi, $E = \dfrac{h\,c}{\lambda}$ pour les UV ; puis on divise par $1,60 \times 10^{-19}$ pour avoir des eV.

  $$
  E_\text{Wi-Fi} = 6,63 \times 10^{-34} \times 2,4 \times 10^{9} \approx 1,6 \times 10^{-24}\ \text{J} \approx 9,9 \times 10^{-6}\ \text{eV}.
  $$

  $$
  E_\text{UV} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{250 \times 10^{-9}} \approx 8,0 \times 10^{-19}\ \text{J} \approx 5,0\ \text{eV}.
  $$

  Un photon UV transporte environ $500\,000$ fois plus d’énergie qu’un photon Wi-Fi.

  > **3. Démarche.** Nombre de photons par seconde $= \dfrac{\mathcal{P}}{E}$.

  Box Wi-Fi : $\dfrac{0,10}{1,59 \times 10^{-24}} \approx 6,3 \times 10^{22}$ photons par seconde. Lampe UV : $\dfrac{0,10}{7,96 \times 10^{-19}} \approx 1,3 \times 10^{17}$ photons par seconde. À puissance égale, la box émet beaucoup plus de photons, mais chacun est très peu énergétique.

  > **4. Démarche.** L’énergie de liaison est donnée pour une mole de liaisons ; on divise par $N_\mathrm{A}$.

  $$
  E_1 = \frac{348 \times 10^{3}}{6,02 \times 10^{23}} \approx 5,8 \times 10^{-19}\ \text{J} \approx 3,6\ \text{eV}.
  $$

  > **5. Démarche.** Il faut $E \geq E_1$, soit $\dfrac{h\,c}{\lambda} \geq E_1$ : $\lambda \leq \dfrac{h\,c}{E_1}$.

  $$
  \lambda_\text{max} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{5,78 \times 10^{-19}} \approx 3,4 \times 10^{-7}\ \text{m} = 344\ \text{nm}.
  $$

  Seuls les photons de longueur d’onde inférieure à environ $340$ nm, c’est-à-dire des UV, peuvent rompre une liaison $\mathrm{C{-}C}$. Un photon UV de $250$ nm ($5,0$ eV) le peut ; un photon Wi-Fi ($10^{-5}$ eV), non.

  > **6. Démarche.** L’effet d’un rayonnement sur une liaison dépend de l’énergie de **chaque** photon, pas du nombre de photons.

  Chaque photon Wi-Fi apporte $10^{-5}$ eV, environ $360\,000$ fois moins que l’énergie d’une liaison $\mathrm{C{-}C}$. Comme une molécule absorbe les photons un par un sans accumuler leur énergie dans la liaison, aucun photon Wi-Fi ne peut la rompre, même s’ils sont très nombreux. Un seul photon UV, en revanche, apporte assez d’énergie : c’est l’énergie du photon, et non la puissance de la source, qui décide.

  > **7. Démarche.** On calcule $E = \dfrac{h\,c}{\lambda}$ aux deux extrémités du visible et on compare à $3,6$ eV.

  $E_\text{rouge} = \dfrac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{700 \times 10^{-9}} \approx 2,8 \times 10^{-19}$ J $\approx 1,8$ eV ; $E_\text{violet} \approx 5,0 \times 10^{-19}$ J $\approx 3,1$ eV. Les deux sont inférieures à $3,6$ eV : la lumière visible ne rompt pas les liaisons $\mathrm{C{-}C}$. Les crèmes solaires filtrent les UV, dont les photons sont assez énergétiques pour endommager les molécules de la peau (et l’ADN) ; le visible n’est pas dangereux à ce titre.

  > **8. Démarche.** L’énergie des photons Wi-Fi ne peut pas rompre de liaison ; elle se convertit en agitation des molécules.

  L’énergie absorbée sert seulement à agiter les molécules, en particulier les molécules d’eau, polaires, qui tournent sous l’effet de l’onde : c’est un échauffement. À $0,10$ W réparti dans toute une pièce, cet échauffement est imperceptible. Un four à micro-ondes concentre environ $1\,000$ W dans une petite enceinte métallique : l’agitation des molécules d’eau des aliments les chauffe rapidement.

  **À retenir.** L’énergie d’un photon, $E = h\,\nu = \dfrac{h\,c}{\lambda}$, augmente quand la longueur d’onde diminue. Une molécule absorbe les photons un à un : pour rompre une liaison, il faut qu’un seul photon ait assez d’énergie. C’est ce qui rend les UV dangereux et les ondes radio inoffensives pour les molécules.
---
