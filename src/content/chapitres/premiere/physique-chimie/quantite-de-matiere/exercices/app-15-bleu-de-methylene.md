---
titre: Le bleu de méthylène d’un traitement pour aquarium
type: application
notion: Absorbance et loi de Beer-Lambert
difficulte: Moyen
ordre: 15

enonce: |
  Un traitement contre les champignons des poissons d’aquarium est vendu en flacon de $50$ mL. L’étiquette indique : « bleu de méthylène : $1,0$ g·L⁻¹ ». On veut vérifier cette indication avec un spectrophotomètre.

  Données :
  - masse molaire du bleu de méthylène : $M = 319,9$ g·mol⁻¹ ;
  - son spectre d’absorption présente un maximum à $\lambda_{\max} = 664$ nm, dans l’orangé-rouge ;
  - à $664$ nm, la loi de Beer-Lambert s’écrit $A = k \times C$ avec $k = 7,4 \times 10^{4}$ L·mol⁻¹, pour des absorbances inférieures à $2$ ;
  - verrerie disponible : pipettes jaugées de $1,0$ mL, $2,0$ mL, $5,0$ mL et $10,0$ mL ; fioles jaugées de $50,0$ mL, $100,0$ mL, $250,0$ mL et $500,0$ mL.

  1. Quelle est la couleur du produit ? Justifier.
  2. Calculer la concentration $C$ en quantité de matière annoncée par l’étiquette, puis l’absorbance qu’aurait le produit pur. Peut-on mesurer directement l’absorbance du produit ?
  3. On dilue le produit $500$ fois. Choisir la verrerie et décrire la préparation.
  4. La solution diluée a une absorbance $A = 0,47$. Calculer sa concentration, puis celle du produit.
  5. En déduire la concentration en masse du produit, puis la masse de bleu de méthylène dans un flacon. L’indication de l’étiquette est-elle vérifiée ?

indices:
  - |
    Pour la question 2, passe de la concentration en masse à la concentration en quantité de matière avec $C = \dfrac{C_\mathrm{m}}{M}$, puis utilise $A = k \times C$. Pour la question 3, le facteur de dilution est le rapport des volumes $\dfrac{V_\text{fiole}}{V_\text{pipette}}$.
  - |
    Question 4 : $C_\text{diluée} = \dfrac{A}{k}$, puis $C_\text{produit} = 500 \times C_\text{diluée}$. Question 5 : $C_\mathrm{m} = C \times M$ et $m = C_\mathrm{m} \times V$.

correction: |
  > **1. Démarche.** Une solution prend la couleur complémentaire de celle qu’elle absorbe le plus. On lit la couleur absorbée à $\lambda_{\max}$.

  Le bleu de méthylène absorbe surtout l’orangé-rouge ($664$ nm). Il transmet le reste de la lumière blanche et paraît bleu, la couleur complémentaire de l’orangé-rouge.

  > **2. Démarche.** On convertit la concentration en masse de l’étiquette en concentration en quantité de matière, puis la loi de Beer-Lambert donne l’absorbance attendue. On la compare au domaine de validité ($A < 2$).

  $$
  C = \frac{C_\mathrm{m}}{M} = \frac{1,0\ \text{g·L}^{-1}}{319,9\ \text{g·mol}^{-1}} \approx 3,1 \times 10^{-3}\ \text{mol·L}^{-1}
  $$

  $$
  A = k \times C = 7,4 \times 10^{4} \times 3,1 \times 10^{-3} \approx 2,3 \times 10^{2}.
  $$

  Une absorbance d’environ $230$ est très loin du domaine de validité ($A < 2$) : le produit est beaucoup trop coloré, presque aucune lumière ne le traverse. Il faut le diluer avant la mesure.

  > **3. Démarche.** Le facteur de dilution est le rapport du volume de la fiole au volume prélevé : on cherche une pipette et une fiole dont les volumes sont dans le rapport $500$.

  $F = \dfrac{500,0\ \text{mL}}{1,0\ \text{mL}} = 500$ : on utilise la pipette jaugée de $1,0$ mL et la fiole jaugée de $500,0$ mL. On prélève $1,0$ mL de produit à la pipette jaugée, on le verse dans la fiole, on ajoute de l’eau distillée aux trois quarts, on agite, puis on complète jusqu’au trait de jauge et on homogénéise.

  > **4. Démarche.** L’absorbance $0,47$ est dans le domaine de validité : on applique la loi à la solution diluée, puis on remonte au produit, $500$ fois plus concentré.

  $$
  C_\text{diluée} = \frac{A}{k} = \frac{0,47}{7,4 \times 10^{4}} \approx 6,4 \times 10^{-6}\ \text{mol·L}^{-1}
  $$

  $$
  C_\text{produit} = 500 \times C_\text{diluée} \approx 3,2 \times 10^{-3}\ \text{mol·L}^{-1}.
  $$

  > **5. Démarche.** La concentration en masse s’obtient en multipliant par la masse molaire ; la masse dans le flacon, en multipliant par le volume du flacon.

  $$
  C_\mathrm{m} = C \times M = 3,18 \times 10^{-3} \times 319,9 \approx 1,0\ \text{g·L}^{-1}
  $$

  $$
  m = C_\mathrm{m} \times V = 1,02 \times 0,050 \approx 5,1 \times 10^{-2}\ \text{g}.
  $$

  On trouve $1,0$ g·L⁻¹, soit environ $51$ mg de bleu de méthylène par flacon : l’indication de l’étiquette est vérifiée.

  **À retenir.** Une solution trop colorée se dilue d’un facteur connu avant la mesure, pour que son absorbance soit dans le domaine de validité de la loi de Beer-Lambert. On calcule la concentration de la solution diluée avec $C = \dfrac{A}{k}$, puis on multiplie par le facteur de dilution.
---
