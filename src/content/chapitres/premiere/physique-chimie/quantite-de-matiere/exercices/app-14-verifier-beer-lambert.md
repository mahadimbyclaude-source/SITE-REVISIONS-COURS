---
titre: Vérifier la loi de Beer-Lambert
type: application
notion: Absorbance et loi de Beer-Lambert
difficulte: Moyen
ordre: 14

enonce: |
  On a mesuré à $800$ nm l’absorbance de solutions de sulfate de cuivre(II), qui contiennent des ions $\mathrm{Cu^{2+}}$ et sont bleues.

  | $C$ (mol·L⁻¹) | $0,020$ | $0,040$ | $0,060$ | $0,080$ | $0,100$ | $0,300$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,24$ | $0,48$ | $0,73$ | $0,96$ | $1,20$ | $2,45$ |

  Donnée : masse molaire du sulfate de cuivre pentahydraté $\mathrm{CuSO_4,5H_2O}$ : $M = 249,7$ g·mol⁻¹.

  1. Calculer le rapport $\dfrac{A}{C}$ pour chaque solution. La loi de Beer-Lambert est-elle vérifiée ? Pour quelles solutions ?
  2. En déduire la valeur du coefficient $k$.
  3. Une solution $S$ de sulfate de cuivre(II) a une absorbance $A = 0,66$. Déterminer sa concentration.
  4. La solution $S$ a été préparée en dissolvant une masse $m$ de sulfate de cuivre pentahydraté dans une fiole jaugée de $200,0$ mL. Calculer $m$.
  5. Une autre solution $S'$ a une absorbance de $2,9$. Un élève calcule $C' = \dfrac{2,9}{k}$. Pourquoi son résultat n’est-il pas fiable ? On dilue $S'$ cinq fois : la solution obtenue a une absorbance de $0,78$. Calculer la concentration de $S'$.

indices:
  - |
    Si la loi de Beer-Lambert est vérifiée, $A = k \times C$, donc le rapport $\dfrac{A}{C}$ est le même pour toutes les solutions. Regarde s’il y a une solution pour laquelle il est nettement différent.
  - |
    La loi ne s’applique que pour des solutions assez diluées, dans le domaine des étalons. Pour la question 5, calcule la concentration de la solution diluée avec $C = \dfrac{A}{k}$, puis multiplie par le facteur de dilution.

correction: |
  > **1. Démarche.** La loi de Beer-Lambert affirme que $A = k \times C$. Elle est vérifiée si le rapport $\dfrac{A}{C}$ est constant, c’est-à-dire si les points $(C\,;A)$ sont alignés sur une droite passant par l’origine.

  | $C$ (mol·L⁻¹) | $0,020$ | $0,040$ | $0,060$ | $0,080$ | $0,100$ | $0,300$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $\dfrac{A}{C}$ (L·mol⁻¹) | $12$ | $12$ | $12,2$ | $12$ | $12$ | $8,2$ |

  Pour les cinq premières solutions, le rapport vaut environ $12$ L·mol⁻¹ : la loi de Beer-Lambert est vérifiée. Pour la solution la plus concentrée ($0,300$ mol·L⁻¹), le rapport est beaucoup plus petit : l’absorbance mesurée ($2,45$) est bien inférieure à celle que prévoit la loi ($12 \times 0,300 = 3,6$). Cette solution est trop concentrée, elle sort du domaine de validité de la loi.

  > **2. Démarche.** Le coefficient $k$ est la valeur commune du rapport $\dfrac{A}{C}$, calculée seulement avec les solutions pour lesquelles la loi est vérifiée.

  $k \approx 12$ L·mol⁻¹.

  > **3. Démarche.** L’absorbance $0,66$ est comprise entre celles des étalons ($0,24$ et $1,20$) : la loi s’applique et on isole $C$ dans $A = k \times C$.

  $$
  C = \frac{A}{k} = \frac{0,66}{12} = 0,055\ \text{mol·L}^{-1}.
  $$

  > **4. Démarche.** On calcule la quantité de matière d’ions cuivre(II) dans la fiole, puis la masse de solide correspondante. Chaque entité $\mathrm{CuSO_4,5H_2O}$ dissoute libère un ion $\mathrm{Cu^{2+}}$ : les quantités de matière sont égales.

  $$
  n = C \times V = 0,055 \times 0,2000 = 1,1 \times 10^{-2}\ \text{mol}
  $$

  $$
  m = n \times M = 1,1 \times 10^{-2} \times 249,7 \approx 2,7\ \text{g}.
  $$

  > **5. Démarche.** On vérifie d’abord que la mesure est dans le domaine des étalons. Si ce n’est pas le cas, on dilue d’un facteur connu pour y revenir, on applique la loi à la solution diluée, puis on remonte à la solution de départ.

  L’absorbance $2,9$ dépasse largement celle de l’étalon le plus concentré ($1,20$), dans une zone où la loi n’est plus vérifiée (voir la solution à $0,300$ mol·L⁻¹). Le calcul de l’élève, $\dfrac{2,9}{12} \approx 0,24$ mol·L⁻¹, sous-estime la concentration.

  Après dilution, $A = 0,78$ est dans le domaine des étalons :

  $$
  C_\text{diluée} = \frac{0,78}{12} = 0,065\ \text{mol·L}^{-1}
  \qquad \text{donc} \qquad
  C' = 5 \times 0,065 \approx 0,33\ \text{mol·L}^{-1}.
  $$

  La concentration réelle ($0,33$ mol·L⁻¹) est bien plus grande que celle calculée par l’élève ($0,24$ mol·L⁻¹).

  **À retenir.** La loi de Beer-Lambert se vérifie en calculant $\dfrac{A}{C}$ (ou en traçant $A$ en fonction de $C$) : le rapport doit être constant. On ne l’utilise que dans le domaine des étalons. Une solution trop absorbante est diluée d’un facteur connu $F$, et on multiplie la concentration trouvée par $F$.
---
