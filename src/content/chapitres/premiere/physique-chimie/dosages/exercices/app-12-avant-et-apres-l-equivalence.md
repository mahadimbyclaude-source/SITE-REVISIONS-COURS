---
titre: Avant et après l’équivalence
type: application
notion: Titrage et équivalence
difficulte: Moyen
ordre: 12

enonce: |
  Un erlenmeyer contient $1,0 \times 10^{-3}$ mol d’ions $\mathrm{Fe^{2+}}$ en milieu acide. On y verse une solution de permanganate de potassium de concentration $C_\mathrm{B} = 2,0 \times 10^{-2}$ mol·L⁻¹.

  $$
  \mathrm{MnO_4^-} + 5\,\mathrm{Fe^{2+}} + 8\,\mathrm{H^+} \to \mathrm{Mn^{2+}} + 5\,\mathrm{Fe^{3+}} + 4\,\mathrm{H_2O}
  $$

  1. Calculer le volume équivalent $V_\mathrm{E}$.
  2. On a versé $V = 5,0$ mL de permanganate. Déterminer le réactif limitant et la quantité d’ions $\mathrm{Fe^{2+}}$ restante. De quelle couleur est la solution ?
  3. Même question pour $V = 15,0$ mL. Quelle quantité d’ions permanganate reste-t-il ?
  4. Expliquer pourquoi on dit que l’équivalence correspond à un changement de réactif limitant.

indices:
  - |
    À l’équivalence, $n_\mathrm{E}(\mathrm{MnO_4^-}) = \dfrac{n_\mathrm{i}(\mathrm{Fe^{2+}})}{5}$, puis $V_\mathrm{E} = \dfrac{n_\mathrm{E}}{C_\mathrm{B}}$.
  - |
    Pour chaque volume versé, compare $n(\mathrm{MnO_4^-})$ et $\dfrac{n(\mathrm{Fe^{2+}})}{5}$ : la plus petite valeur donne $x_{\max}$.

correction: |
  > **1. Démarche.** On calcule la quantité de permanganate nécessaire pour consommer tous les ions fer(II), puis le volume correspondant.

  $$
  n_\mathrm{E}(\mathrm{MnO_4^-}) = \frac{1,0 \times 10^{-3}}{5} = 2,0 \times 10^{-4}\ \text{mol}
  \qquad
  V_\mathrm{E} = \frac{2,0 \times 10^{-4}}{2,0 \times 10^{-2}} = 1,0 \times 10^{-2}\ \text{L} = 10,0\ \text{mL}.
  $$

  > **2. Démarche.** On calcule la quantité de permanganate versée et on cherche $x_{\max}$ en comparant $\dfrac{n_\mathrm{i}}{a}$ pour les deux réactifs.

  $n(\mathrm{MnO_4^-}) = 2,0 \times 10^{-2} \times 5,0 \times 10^{-3} = 1,0 \times 10^{-4}$ mol, et $\dfrac{1,0 \times 10^{-3}}{5} = 2,0 \times 10^{-4}$ mol. La plus petite valeur est $1,0 \times 10^{-4}$ mol : le **permanganate** est limitant, $x_{\max} = 1,0 \times 10^{-4}$ mol.

  $$
  n(\mathrm{Fe^{2+}})_\text{restant} = 1,0 \times 10^{-3} - 5 \times 1,0 \times 10^{-4} = 5,0 \times 10^{-4}\ \text{mol}.
  $$

  Il ne reste pas d’ions permanganate : la solution est presque **incolore**.

  > **3. Démarche.** Même méthode avec $V = 15,0$ mL.

  $n(\mathrm{MnO_4^-}) = 2,0 \times 10^{-2} \times 15,0 \times 10^{-3} = 3,0 \times 10^{-4}$ mol, supérieure à $2,0 \times 10^{-4}$ mol : ce sont les ions **fer(II)** qui sont limitants, $x_{\max} = 2,0 \times 10^{-4}$ mol.

  $$
  n(\mathrm{MnO_4^-})_\text{restant} = 3,0 \times 10^{-4} - 2,0 \times 10^{-4} = 1,0 \times 10^{-4}\ \text{mol}.
  $$

  Il reste des ions permanganate : la solution est **violette**.

  > **4. Démarche.** On compare les deux situations, de part et d’autre de $V_\mathrm{E}$.

  Pour $V < V_\mathrm{E}$, le titrant (permanganate) est limitant ; pour $V > V_\mathrm{E}$, c’est le titré (fer(II)). À $V = V_\mathrm{E}$, les deux sont épuisés en même temps : c’est le moment où le réactif limitant change.

  **À retenir.** Un titrage est une suite d’états finaux : avant l’équivalence, le titrant est limitant ; après, c’est le titré. La couleur de la solution permet de savoir de quel côté de l’équivalence on se trouve.
---
