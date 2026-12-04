---
titre: La pression de l’air et l’altitude
type: application
notion: Statique des fluides
difficulte: Moyen
ordre: 11

enonce: |
  Données : masse volumique de l’air près du sol : $\rho_\text{air} = 1,2$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹ ; pression au pied de la tour Eiffel : $1\,013$ hPa.

  1. En appliquant la loi de la statique des fluides à l’air, calculer la différence de pression entre le sol et le sommet de la tour Eiffel ($324$ m). En déduire la pression au sommet, en hPa.
  2. Calculer la différence de pression entre le plancher et le plafond d’une pièce de $2,5$ m de haut. Peut-on considérer que la pression de l’air est uniforme dans une pièce ?
  3. Un élève applique la même méthode pour le sommet de l’Everest ($8\,849$ m) et trouve une pression négative, alors que la pression y est d’environ $330$ hPa. Quelle hypothèse du calcul n’est plus valable sur une telle hauteur ?

indices:
  - |
    Pour un point situé à la hauteur $h$ au-dessus d’un autre, $P_\text{haut} = P_\text{bas} - \rho\,g\,h$.
  - |
    La loi s’applique à un fluide de masse volumique constante.

correction: |
  > **1. Démarche.** On applique la loi de la statique entre le pied (plus bas, pression connue) et le sommet de la tour.

  $$
  \Delta P = \rho_\text{air}\,g\,h = 1,2 \times 9,81 \times 324 \approx 3,8 \times 10^{3}\ \text{Pa, soit } 38\ \text{hPa}
  $$

  Au sommet : $P \approx 1\,013 - 38 = 975$ hPa.

  > **2. Démarche.** Même calcul avec $h = 2,5$ m, puis comparaison avec la pression atmosphérique.

  $\Delta P = 1,2 \times 9,81 \times 2,5 \approx 29$ Pa. C’est environ $0,03$ % de la pression atmosphérique ($1,013 \times 10^{5}$ Pa) : on peut considérer la pression comme uniforme dans la pièce. C’est vrai pour tout gaz sur quelques mètres, car sa masse volumique est faible.

  > **3. Démarche.** On examine l’hypothèse de la loi : une masse volumique constante.

  La loi de la statique, telle qu’on l’utilise, suppose un fluide incompressible, de masse volumique constante. L’air est compressible : quand on s’élève, la pression diminue, l’air se dilate et sa masse volumique diminue (elle est environ trois fois plus faible au sommet de l’Everest). Sur une grande hauteur, on ne peut plus prendre $\rho_\text{air} = 1,2$ kg·m⁻³ partout, et le calcul surestime fortement la baisse de pression : on trouverait $\Delta P = 1,2 \times 9,81 \times 8\,849 \approx 1,04 \times 10^{5}$ Pa, soit plus que la pression au sol, d’où une pression négative absurde au sommet.

  **À retenir.** Dans un gaz, la pression ne varie notablement que sur de grandes hauteurs. La loi $\Delta P = \rho\,g\,h$ suppose $\rho$ constante : elle convient pour l’air sur quelques centaines de mètres, pas sur plusieurs kilomètres.
---
