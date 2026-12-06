---
titre: Absorbance et concentration
type: application
notion: Absorbance et loi de Beer-Lambert
difficulte: Facile
ordre: 13

enonce: |
  Les solutions de permanganate de potassium contiennent des ions permanganate $\mathrm{MnO_4^-}$, qui leur donnent une couleur violette. Le spectre d’absorption de ces ions présente un maximum pour $\lambda_{\max} = 525$ nm, dans le vert.

  Toutes les mesures sont faites à $525$ nm, avec la même cuve. Une solution de concentration $C_1 = 2,0 \times 10^{-4}$ mol·L⁻¹ a une absorbance $A_1 = 0,46$. On admet que la loi de Beer-Lambert s’applique.

  Donnée : masse molaire du permanganate de potassium $\mathrm{KMnO_4}$ : $M = 158,0$ g·mol⁻¹.

  1. Expliquer pourquoi la solution paraît violette (magenta), et pourquoi on fait les mesures à $525$ nm.
  2. Calculer le coefficient $k$ de la loi de Beer-Lambert et préciser son unité.
  3. Sans calculer de concentration, prévoir l’absorbance d’une solution deux fois plus concentrée que la première, puis celle de la première solution diluée $4$ fois.
  4. Une solution $S$ de permanganate de potassium a une absorbance $A = 0,69$. Calculer sa concentration $C$.
  5. Quelle quantité de matière d’ions permanganate contiennent $250,0$ mL de solution $S$ ? Quelle masse de permanganate de potassium a-t-il fallu dissoudre pour les préparer ?

indices:
  - |
    La solution prend la couleur complémentaire de celle qu’elle absorbe le plus. La loi de Beer-Lambert s’écrit $A = k \times C$ : l’absorbance est proportionnelle à la concentration.
  - |
    $k = \dfrac{A_1}{C_1}$ et $C = \dfrac{A}{k}$. Pour la question 5, utilise $n = C \times V$ avec $V$ en litres, puis $m = n \times M$ : chaque entité $\mathrm{KMnO_4}$ dissoute libère un ion $\mathrm{MnO_4^-}$.

correction: |
  > **1. Démarche.** On lit sur le spectre la couleur la plus absorbée, puis on cherche sa complémentaire sur le cercle chromatique. Pour la mesure, on choisit la longueur d’onde où l’absorbance est la plus grande.

  À $525$ nm, la solution absorbe surtout le vert. Elle transmet le rouge et le bleu, dont le mélange donne le magenta : c’est la couleur complémentaire du vert. On mesure à $\lambda_{\max} = 525$ nm parce que c’est là que l’absorbance varie le plus avec la concentration : la mesure est la plus précise.

  > **2. Démarche.** D’après la loi de Beer-Lambert $A = k \times C$, le coefficient $k$ est le rapport de l’absorbance à la concentration.

  $$
  k = \frac{A_1}{C_1} = \frac{0,46}{2,0 \times 10^{-4}\ \text{mol·L}^{-1}} = 2,3 \times 10^{3}\ \text{L·mol}^{-1}.
  $$

  $A$ n’a pas d’unité, donc $k$ a l’unité de $\dfrac{1}{C}$ : des L·mol⁻¹.

  > **3. Démarche.** L’absorbance est proportionnelle à la concentration : si $C$ est multipliée par un nombre, $A$ est multipliée par le même nombre.

  - Concentration doublée : $A = 2 \times 0,46 = 0,92$.
  - Solution diluée $4$ fois : la concentration est divisée par $4$, donc $A = \dfrac{0,46}{4} \approx 0,12$.

  > **4. Démarche.** On connaît $A$ et $k$ : on isole $C$ dans $A = k \times C$.

  $$
  C = \frac{A}{k} = \frac{0,69}{2,3 \times 10^{3}} = 3,0 \times 10^{-4}\ \text{mol·L}^{-1}.
  $$

  Vérification : $0,69 = 1,5 \times 0,46$, et on trouve bien $C = 1,5 \times C_1$.

  > **5. Démarche.** La concentration donne la quantité de matière dans un volume connu ($n = C \times V$). Chaque entité $\mathrm{KMnO_4}$ dissoute donne un ion $\mathrm{MnO_4^-}$ : les deux quantités de matière sont égales.

  $$
  n = C \times V = 3,0 \times 10^{-4} \times 0,2500 = 7,5 \times 10^{-5}\ \text{mol}
  $$

  $$
  m = n \times M = 7,5 \times 10^{-5} \times 158,0 \approx 1,2 \times 10^{-2}\ \text{g}.
  $$

  Il a fallu dissoudre environ $12$ mg de permanganate de potassium : une si petite masse suffit à colorer nettement la solution.

  **À retenir.** $A = k \times C$ : l’absorbance est proportionnelle à la concentration. On calcule $k$ avec une solution de concentration connue, puis $C = \dfrac{A}{k}$ pour n’importe quelle autre solution de la même espèce, mesurée dans les mêmes conditions. Ensuite, $n = C \times V$.
---
