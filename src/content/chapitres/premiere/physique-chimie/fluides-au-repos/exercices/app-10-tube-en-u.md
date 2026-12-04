---
titre: Le tube en U
type: application
notion: Statique des fluides
difficulte: Moyen
ordre: 10

enonce: |
  Un tube en U, ouvert à ses deux extrémités, contient de l’eau. On verse de l’huile dans la branche de gauche ; l’huile, non miscible à l’eau, reste au-dessus. À l’équilibre :

  - la colonne d’huile, dans la branche de gauche, mesure $h_\text{huile} = 10,0$ cm au-dessus de la surface de séparation huile-eau, notée A ;
  - dans la branche de droite, la surface libre de l’eau est à $h_\text{eau} = 8,0$ cm au-dessus du niveau du point A.

  Données : $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  1. On note B le point de la branche de droite situé dans l’eau, à la même altitude que A. Pourquoi les pressions en A et en B sont-elles égales ?
  2. Exprimer $P_\mathrm{A}$ en fonction de $P_\text{atm}$, $\rho_\text{huile}$, $g$ et $h_\text{huile}$, puis $P_\mathrm{B}$ en fonction de $P_\text{atm}$, $\rho_\text{eau}$, $g$ et $h_\text{eau}$.
  3. En déduire la masse volumique de l’huile.
  4. Pourquoi l’huile monte-t-elle plus haut que l’eau ?

indices:
  - |
    A et B sont dans le même liquide (l’eau, qui occupe tout le bas du tube) et à la même altitude.
  - |
    Entre la surface libre de l’huile et A, seule l’huile intervient ; entre la surface libre de l’eau et B, seule l’eau intervient.

correction: |
  > **1. Démarche.** On vérifie que A et B sont dans le même liquide continu, au repos, à la même altitude.

  L’eau occupe tout le bas du tube, de A jusqu’à la surface libre de droite : A et B appartiennent au même liquide au repos et sont à la même altitude. Leurs pressions sont donc égales.

  > **2. Démarche.** Dans chaque branche, on applique la loi de la statique entre la surface libre (à $P_\text{atm}$) et le point considéré, situé plus bas.

  $$
  P_\mathrm{A} = P_\text{atm} + \rho_\text{huile}\,g\,h_\text{huile}
  \qquad
  P_\mathrm{B} = P_\text{atm} + \rho_\text{eau}\,g\,h_\text{eau}
  $$

  > **3. Démarche.** On écrit $P_\mathrm{A} = P_\mathrm{B}$ et on simplifie.

  $$
  \rho_\text{huile}\,g\,h_\text{huile} = \rho_\text{eau}\,g\,h_\text{eau}
  \quad\Longrightarrow\quad
  \rho_\text{huile} = \rho_\text{eau} \times \frac{h_\text{eau}}{h_\text{huile}} = 1,0 \times 10^{3} \times \frac{8,0}{10,0} = 8,0 \times 10^{2}\ \text{kg·m}^{-3}
  $$

  Les hauteurs peuvent rester en cm, puisque seul leur quotient intervient.

  > **4. Démarche.** On compare les masses volumiques.

  L’huile est moins dense que l’eau : pour exercer la même pression au niveau de A, il faut une colonne d’huile plus haute qu’une colonne d’eau.

  **À retenir.** Deux points d’un même liquide au repos, à la même altitude, sont à la même pression. Dans un tube en U, cela permet de comparer les masses volumiques de deux liquides par leurs hauteurs.
---
