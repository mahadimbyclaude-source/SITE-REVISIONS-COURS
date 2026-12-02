---
titre: Doser une solution grâce à sa couleur
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - couleurs-et-vision
  - quantite-de-matiere
ordre: 3

enonce: |
  Une solution aqueuse de sulfate de cuivre est de couleur bleu-vert. On veut déterminer sa concentration grâce à un spectrophotomètre, appareil qui mesure l’**absorbance** $A$ d’une solution (une grandeur sans unité, d’autant plus grande que la solution absorbe la lumière) pour une longueur d’onde choisie.

  **Partie A. Couleur de la solution**

  1. Le spectre d’absorption de la solution présente un maximum vers $800$ nm, et une absorption très faible entre $400$ et $550$ nm. Quelles radiations la solution absorbe-t-elle ? Expliquer sa couleur.
  2. Pourquoi règle-t-on le spectrophotomètre sur la longueur d’onde du maximum d’absorption ?

  **Partie B. Courbe d’étalonnage**

  On mesure à $800$ nm l’absorbance de solutions de concentrations connues :

  | $C$ (mol·L⁻¹) | $0,020$ | $0,040$ | $0,060$ | $0,080$ | $0,100$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,24$ | $0,48$ | $0,72$ | $0,96$ | $1,20$ |

  3. Montrer que l’absorbance est proportionnelle à la concentration, et calculer le coefficient de proportionnalité $k$ tel que $A = k \times C$ (préciser son unité).
  4. Pourquoi une solution plus concentrée absorbe-t-elle davantage ? Donner une explication à l’échelle des entités.

  **Partie C. Dosage**

  5. La solution étudiée a une absorbance $A = 0,66$. Calculer sa concentration en sulfate de cuivre.
  6. On dispose de $100$ mL de cette solution. Calculer la quantité de matière puis la masse de sulfate de cuivre dissous ($M(\mathrm{CuSO_4}) = 159,6$ g·mol⁻¹).
  7. Une autre solution donne $A = 1,8$. Peut-on utiliser directement la courbe d’étalonnage ? Que proposer ?

indices:
  - |
    Une solution absorbe certaines radiations et transmet les autres : elle prend la couleur complémentaire de la couleur absorbée. Pour la proportionnalité, calcule le quotient $\dfrac{A}{C}$ pour chaque colonne.
  - |
    $C = \dfrac{A}{k}$, puis $n = C \times V$ (avec $V$ en litres) et $m = n \times M$. Pour la question 7, la valeur est en dehors des mesures d’étalonnage : pense à une dilution.

correction: |
  > **1. Démarche.** On repère la couleur absorbée sur le spectre, puis on prend sa complémentaire.

  La solution absorbe surtout le **rouge** (vers $800$ nm) et transmet le violet, le bleu et le vert. Elle paraît donc **bleu-vert** (cyan), couleur complémentaire du rouge.

  > **2. Démarche.** On cherche la longueur d’onde à laquelle l’absorbance varie le plus avec la concentration.

  C’est au maximum d’absorption que l’absorbance est la plus grande : une petite variation de concentration y produit la plus grande variation d’absorbance. La mesure est donc plus précise.

  > **3. Démarche.** Deux grandeurs sont proportionnelles si leur quotient est constant.

  $\dfrac{0,24}{0,020} = \dfrac{0,48}{0,040} = \dfrac{0,72}{0,060} = \dfrac{0,96}{0,080} = \dfrac{1,20}{0,100} = 12$ : l’absorbance est proportionnelle à la concentration, avec $k = 12$ L·mol⁻¹ (car $A$ est sans unité et $C$ en mol·L⁻¹).

  > **4. Démarche.** On raisonne sur le nombre d’entités rencontrées par la lumière.

  Dans une solution deux fois plus concentrée, la lumière rencontre deux fois plus d’ions cuivre sur son trajet : chacun absorbe une partie de la lumière rouge, donc l’absorption est plus forte.

  > **5. Démarche.** On utilise la relation de proportionnalité « à l’envers ».

  $C = \dfrac{A}{k} = \dfrac{0,66}{12} = 0,055$ mol·L⁻¹.

  > **6. Démarche.** Quantité de matière à partir de la concentration ($n = C \times V$), puis masse ($m = n \times M$).

  $n = 0,055 \times 0,100 = 5,5 \times 10^{-3}$ mol, et $m = 5,5 \times 10^{-3} \times 159,6 \approx 0,88$ g.

  > **7. Démarche.** On vérifie que la mesure est dans le domaine où la proportionnalité a été vérifiée.

  $A = 1,8$ dépasse la plus grande absorbance de l’étalonnage ($1,20$) : rien ne garantit que la proportionnalité reste valable (elle cesse de l’être pour les solutions trop concentrées). On dilue la solution, par exemple $2$ fois ($F = 2$), on mesure l’absorbance de la solution diluée (environ $0,9$, dans le domaine étalonné), on en déduit sa concentration, puis on multiplie par $2$.

  **À retenir.** La couleur d’une solution indique ce qu’elle absorbe. Au maximum d’absorption, l’absorbance est proportionnelle à la concentration (pour des solutions assez diluées) : une gamme d’étalonnage permet alors de doser une solution par spectrophotométrie.
---
