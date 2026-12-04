---
titre: La soudure des rails par aluminothermie
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 3

enonce: |
  Pour souder deux rails de chemin de fer, on enflamme dans un moule, juste au-dessus de l’espace entre les rails, un mélange de poudre d’oxyde de fer $\mathrm{Fe_2O_3}$ et de poudre d’aluminium. La réaction est si exothermique que le fer formé est liquide : il coule entre les rails et les soude en refroidissant.

  $$
  \mathrm{Fe_2O_3} + 2\,\mathrm{Al} \to 2\,\mathrm{Fe} + \mathrm{Al_2O_3}
  $$

  Données, en g·mol⁻¹ : $M(\mathrm{Fe}) = 55,8$ ; $M(\mathrm{Al}) = 27,0$ ; $M(\mathrm{O}) = 16,0$.

  **Partie A. Une charge d’essai**

  On fait réagir $160$ g d’oxyde de fer et $60,0$ g d’aluminium.

  1. Vérifier que l’équation est ajustée, puis calculer les masses molaires de $\mathrm{Fe_2O_3}$ et de $\mathrm{Al_2O_3}$.
  2. Calculer les quantités initiales des réactifs.
  3. Déterminer l’avancement maximal et le réactif limitant.
  4. Calculer la masse de fer obtenue et la masse du réactif en excès restant.
  5. Vérifier, aux arrondis près, la conservation de la masse.

  **Partie B. Préparer une soudure**

  6. Quelle masse d’aluminium aurait-il fallu mélanger aux $160$ g d’oxyde de fer pour obtenir un mélange stœchiométrique ?
  7. Une soudure nécessite $15,0$ kg de fer. Calculer les masses d’oxyde de fer et d’aluminium à mélanger dans les proportions stœchiométriques.

indices:
  - |
    $M(\mathrm{Fe_2O_3}) = 2 \times 55,8 + 3 \times 16,0$. Ensuite, compare $\dfrac{n_\mathrm{i}(\mathrm{Fe_2O_3})}{1}$ et $\dfrac{n_\mathrm{i}(\mathrm{Al})}{2}$.
  - |
    Pour la question 7, pars du fer : $n(\mathrm{Fe}) = 2x$ donne l’avancement nécessaire, puis $n(\mathrm{Fe_2O_3}) = x$ et $n(\mathrm{Al}) = 2x$.

correction: |
  > **1. Démarche.** On compte les atomes de chaque élément de part et d’autre, puis on additionne les masses molaires atomiques.

  À gauche comme à droite : $2$ Fe, $3$ O et $2$ Al. L’équation est ajustée.

  $$
  M(\mathrm{Fe_2O_3}) = 2 \times 55,8 + 3 \times 16,0 = 159,6\ \text{g·mol}^{-1}
  \qquad
  M(\mathrm{Al_2O_3}) = 2 \times 27,0 + 3 \times 16,0 = 102,0\ \text{g·mol}^{-1}.
  $$

  > **2. Démarche.** On convertit chaque masse en quantité de matière.

  $$
  n_\mathrm{i}(\mathrm{Fe_2O_3}) = \frac{160}{159,6} \approx 1,00\ \text{mol}
  \qquad
  n_\mathrm{i}(\mathrm{Al}) = \frac{60,0}{27,0} \approx 2,22\ \text{mol}.
  $$

  > **3. Démarche.** On compare les rapports $\dfrac{n_\mathrm{i}}{a}$.

  $\dfrac{1,00}{1} = 1,00$ pour l’oxyde de fer et $\dfrac{2,22}{2} = 1,11$ pour l’aluminium. Donc $x_{\max} = 1,00$ mol et l’oxyde de fer est limitant.

  > **4. Démarche.** On lit l’état final dans le tableau d’avancement, puis on revient aux masses.

  - Fer : $n = 2 \times 1,00 = 2,00$ mol, soit $m = 2,00 \times 55,8 = 112$ g.
  - Aluminium restant : $n = 2,22 - 2,00 = 0,22$ mol, soit $m \approx 0,22 \times 27,0 \approx 6,0$ g.

  > **5. Démarche.** On calcule la masse de toutes les espèces à l’état final, sans oublier l’oxyde d’aluminium, et on compare à la masse initiale.

  Oxyde d’aluminium : $n = x_{\max} = 1,00$ mol, soit $102$ g. Masse finale : $112 + 6,0 + 102 = 220$ g, égale à la masse initiale $160 + 60,0 = 220$ g.

  > **6. Démarche.** Un mélange stœchiométrique vérifie $\dfrac{n(\mathrm{Al})}{2} = \dfrac{n(\mathrm{Fe_2O_3})}{1}$.

  $n(\mathrm{Al}) = 2 \times 1,00 = 2,00$ mol, soit $m = 2,00 \times 27,0 = 54,0$ g. La charge d’essai contenait donc un léger excès d’aluminium, ce qui garantit que tout l’oxyde de fer est transformé.

  > **7. Démarche.** On part du produit voulu pour remonter à l’avancement, puis aux réactifs. Il faut travailler en grammes.

  $$
  n(\mathrm{Fe}) = \frac{15\,000}{55,8} \approx 269\ \text{mol}
  \quad\text{donc}\quad
  x = \frac{269}{2} \approx 134\ \text{mol}.
  $$

  - Oxyde de fer : $n = x \approx 134,4$ mol, soit $m \approx 134,4 \times 159,6 \approx 21\,500$ g $= 21,5$ kg.
  - Aluminium : $n = 2x \approx 268,8$ mol, soit $m \approx 268,8 \times 27,0 \approx 7\,260$ g $= 7,26$ kg.

  Il faut donc environ $29$ kg de mélange pour obtenir $15$ kg de fer.

  **À retenir.** On peut utiliser le tableau d’avancement « à l’envers » : partir de la quantité de produit voulue pour trouver l’avancement nécessaire, puis les quantités de réactifs à introduire.
---
