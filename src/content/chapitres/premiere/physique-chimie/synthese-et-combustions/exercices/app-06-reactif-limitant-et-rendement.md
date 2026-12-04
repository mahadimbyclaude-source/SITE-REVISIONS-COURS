---
titre: Réactif limitant et rendement
type: application
notion: Rendement
difficulte: Moyen
ordre: 6

enonce: |
  L’arôme de banane (acétate d’isoamyle) se synthétise à partir d’alcool isoamylique et d’acide éthanoïque, selon l’équation :

  $$
  \mathrm{C_5H_{12}O + C_2H_4O_2 \longrightarrow C_7H_{14}O_2 + H_2O}
  $$

  On mélange $V_1 = 15,0$ mL d’alcool isoamylique et $V_2 = 10,0$ mL d’acide éthanoïque. Après chauffage à reflux, isolement et purification, on recueille $m = 10,4$ g d’acétate d’isoamyle.

  <div class="tableau-defilant">

  | Espèce | alcool isoamylique | acide éthanoïque | acétate d’isoamyle |
  | --- | --- | --- | --- |
  | Masse molaire (g·mol⁻¹) | $88,0$ | $60,0$ | $130$ |
  | Masse volumique (g·mL⁻¹) | $0,81$ | $1,05$ | $0,87$ |

  </div>

  1. Calculer les quantités de matière initiales des deux réactifs.
  2. Déterminer le réactif limitant et l’avancement maximal.
  3. Calculer la masse maximale d’acétate d’isoamyle.
  4. Calculer le rendement de la synthèse.
  5. Pourquoi a-t-on intérêt à mettre l’un des réactifs en excès ? Lequel vaut-il mieux choisir, si l’acide éthanoïque est le moins cher ?

indices:
  - |
    Pour un liquide : $m = \rho \times V$, puis $n = \dfrac{m}{M}$.
  - |
    Les coefficients valent tous $1$ : le réactif limitant est celui dont la quantité initiale est la plus petite.

correction: |
  > **1. Démarche.** Pour chaque liquide, on calcule la masse avec la masse volumique, puis la quantité de matière avec la masse molaire.

  $$
  n_1 = \frac{\rho_1 V_1}{M_1} = \frac{0,81 \times 15,0}{88,0} = \frac{12,15}{88,0} \approx 0,138\ \text{mol}
  $$

  $$
  n_2 = \frac{\rho_2 V_2}{M_2} = \frac{1,05 \times 10,0}{60,0} = \frac{10,5}{60,0} = 0,175\ \text{mol}
  $$

  > **2. Démarche.** Avec des coefficients égaux à $1$, chaque réactif disparaît à raison de $x$ ; on cherche celui qui est épuisé en premier.

  L’alcool est épuisé si $0,138 - x = 0$, soit $x = 0,138$ mol ; l’acide, si $x = 0,175$ mol. La plus petite valeur l’emporte : l’**alcool isoamylique** est le réactif limitant et $x_\text{max} \approx 0,138$ mol.

  > **3. Démarche.** Il se forme $x_\text{max}$ mole d’acétate d’isoamyle au maximum ; on multiplie par sa masse molaire.

  $$
  m_\text{max} = x_\text{max} \times M \approx 0,138 \times 130 \approx 17,9\ \text{g}
  $$

  > **4. Démarche.** On divise la masse obtenue par la masse maximale.

  $$
  \eta = \frac{m}{m_\text{max}} \approx \frac{10,4}{17,9} \approx 0,58 \text{, soit environ } 58\ \%
  $$

  > **5. Démarche.** On réfléchit à l’effet d’un excès sur la consommation de l’autre réactif, puis au coût.

  Mettre un réactif en excès permet de consommer davantage l’autre, donc d’augmenter la quantité de produit, notamment quand la transformation n’est pas totale (c’est le cas ici). On choisit de mettre en excès le réactif **le moins cher** ou le plus facile à éliminer ensuite : ici, l’acide éthanoïque.

  **À retenir.** La masse maximale de produit se calcule toujours à partir du réactif limitant. Mettre en excès le réactif le moins coûteux améliore le rendement par rapport au réactif le plus précieux.
---
