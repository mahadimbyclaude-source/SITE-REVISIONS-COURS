---
titre: Un tube en U et deux liquides
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - fluides-au-repos
ordre: 1
enonce: |
  Un tube en U, ouvert aux deux extrémités, contient de l’eau. On verse doucement de l’huile dans la branche de gauche : l’huile, qui ne se mélange pas à l’eau, reste au-dessus. Quand tout est immobile, la colonne d’huile a une hauteur $h = 10,0$ cm, et l’on observe que la surface libre de l’huile (à gauche) est **plus haute** que celle de l’eau (à droite).

  Données : $\rho_\text{eau} = 1\,000$ kg·m⁻³ ; $\rho_\text{huile} = 920$ kg·m⁻³ ; $g = 9,8$ N·kg⁻¹ ; $P_\text{atm} = 1,013 \times 10^{5}$ Pa. On utilise la loi de la statique des fluides $P_\mathrm{B} - P_\mathrm{A} = \rho\,g\,(z_\mathrm{A} - z_\mathrm{B})$, axe $z$ vers le haut, valable entre deux points d’un **même** fluide au repos.

  **Partie A. Le principe**

  1. On note $I$ le point de séparation entre l’huile et l’eau, dans la branche de gauche, et $J$ le point de la branche de droite situé à la même hauteur que $I$. Justifier que $P_I = P_J$. Pourquoi ne pourrait-on pas comparer de la même façon deux points situés à la même hauteur, mais dans l’huile à gauche et dans l’eau à droite ?
  2. Exprimer $P_I$ en fonction de $P_\text{atm}$, $\rho_\text{huile}$, $g$ et $h$.
  3. Exprimer $P_J$ en fonction de $P_\text{atm}$, $\rho_\text{eau}$, $g$ et de la hauteur $h'$ de la surface de l’eau au-dessus de $J$.
  4. En déduire $h'$, puis la différence de hauteur entre les deux surfaces libres. Retrouver le fait que l’huile est plus haute.

  **Partie B. Mesurer une masse volumique**

  5. Pourquoi ne peut-on pas utiliser la même méthode en versant, dans un tube en U contenant de l’eau, un liquide **plus dense** que l’eau et non miscible avec elle ? Comment faut-il procéder pour étudier un tel liquide ?
  6. On dispose d’un tube en U contenant un liquide de masse volumique inconnue $\rho_x$, non miscible à l’eau. On verse de l’eau dans la branche de gauche : une colonne d’eau de $9,6$ cm équilibre une dénivellation de $8,0$ cm du liquide inconnu (mesurée entre le niveau de l’interface et la surface libre de droite). Calculer $\rho_x$.

  **Partie C. Pressions et forces**

  7. Calculer la différence de pression $P_I - P_\text{atm}$. Le tube a une section de $1,0$ cm² : quelle force supplémentaire, due à l’huile, s’exerce sur la section du tube au niveau de $I$ ? Comparer au poids de la colonne d’huile.
indices:
  - |
    Piste générale : la loi de la statique des fluides ne s’applique qu’à l’intérieur d’un même fluide, continu. $I$ et $J$ sont reliés par un chemin qui reste dans l’eau. À une surface libre, la pression vaut $P_\text{atm}$.
  - |
    Plus précis : $P_I = P_\text{atm} + \rho_\text{huile}\,g\,h$ et $P_J = P_\text{atm} + \rho_\text{eau}\,g\,h'$. L’égalité donne $h' = \dfrac{\rho_\text{huile}}{\rho_\text{eau}}\,h = 9,2$ cm. Pour la question 6, $\rho_x \times 8,0 = 1\,000 \times 9,6$.
correction: |
  > **1. Démarche.** On cherche un chemin qui relie $I$ à $J$ en restant dans un seul fluide.

  $I$ et $J$ sont à la même hauteur et reliés par un chemin qui reste dans l’eau (par le bas du tube) : d’après la loi de la statique des fluides, $P_J - P_I = \rho_\text{eau}\,g\,(z_I - z_J) = 0$. En revanche, au-dessus de $I$, la branche de gauche contient de l’huile et celle de droite de l’eau : deux points à la même hauteur ne sont plus dans le même fluide, et la loi ne s’applique pas entre eux.

  > **2. Démarche.** Loi de la statique dans l’huile, entre la surface libre (pression $P_\text{atm}$, altitude $z_I + h$) et $I$.

  $P_I - P_\text{atm} = \rho_\text{huile}\,g\,\left((z_I + h) - z_I\right)$, donc $P_I = P_\text{atm} + \rho_\text{huile}\,g\,h$.

  > **3. Démarche.** Même chose dans l’eau de la branche de droite.

  $P_J = P_\text{atm} + \rho_\text{eau}\,g\,h'$.

  > **4. Démarche.** On égale les deux expressions.

  $$
  \rho_\text{huile}\,g\,h = \rho_\text{eau}\,g\,h' \iff h' = \frac{\rho_\text{huile}}{\rho_\text{eau}}\,h = \frac{920}{1\,000} \times 10,0 = 9,2\ \text{cm}.
  $$

  La surface de l’huile est à $10,0$ cm au-dessus de $I$, celle de l’eau à $9,2$ cm au-dessus de $J$, c’est-à-dire de $I$ : la surface de l’huile est $0,8$ cm plus haute. C’est logique : l’huile étant moins dense, il en faut une colonne plus haute pour créer la même différence de pression.

  > **5. Démarche.** Un liquide plus dense que l’eau, versé sur l’eau, coule au fond.

  Un liquide plus dense que l’eau, versé dans l’eau, ne reste pas au-dessus : il coule au fond du tube et s’y accumule, en chassant l’eau. Pour obtenir une interface stable, il faut que le liquide le plus dense soit en dessous. Pour étudier un liquide dense, on le place donc au fond du tube et on verse au-dessus un liquide moins dense (par exemple de l’eau) dans l’une des branches : c’est la situation de la question 6.

  > **6. Démarche.** Même raisonnement qu’à la partie A : l’interface eau-liquide est à la même pression que le point du liquide inconnu situé à la même hauteur dans l’autre branche.

  $$
  \rho_\text{eau}\,g \times 9,6 = \rho_x\,g \times 8,0 \iff \rho_x = \frac{9,6}{8,0} \times 1\,000 = 1,2 \times 10^{3}\ \text{kg·m}^{-3}.
  $$

  > **7. Démarche.** $P_I - P_\text{atm} = \rho_\text{huile}\,g\,h$, puis $F = (P_I - P_\text{atm}) \times S$ ; le poids de la colonne est $\rho_\text{huile} \times S \times h \times g$.

  $P_I - P_\text{atm} = 920 \times 9,8 \times 0,100 \approx 9,0 \times 10^{2}$ Pa. Sur $S = 1,0 \times 10^{-4}$ m², la force supplémentaire vaut $9,0 \times 10^{2} \times 1,0 \times 10^{-4} \approx 9,0 \times 10^{-2}$ N. Le poids de la colonne d’huile vaut $920 \times 1,0 \times 10^{-4} \times 0,100 \times 9,8 \approx 9,0 \times 10^{-2}$ N : c’est la même valeur. La surpression au bas de la colonne est simplement le poids de la colonne réparti sur la section.

  **À retenir.** La loi de la statique des fluides ne s’applique qu’entre deux points d’un même fluide continu. Dans un tube en U à deux liquides, on écrit l’égalité des pressions au niveau de l’interface : les hauteurs de liquide au-dessus de ce niveau sont inversement proportionnelles aux masses volumiques.
---
