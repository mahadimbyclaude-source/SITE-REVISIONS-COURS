---
titre: Pression et altitude en avion
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - fluides-au-repos
ordre: 5

enonce: |
  En altitude de croisière, la cabine d’un avion de ligne est pressurisée à $P_\text{cab} = 0,80 \times 10^{5}$ Pa. Au sol, la pression vaut $P_\text{sol} = 1,013 \times 10^{5}$ Pa. On suppose la température constante dans la cabine.

  Données : masse volumique de l’air au sol $\rho_\text{air} = 1,2$ kg·m⁻³ ; masse volumique de l’eau $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹ ; aire d’un tympan $S = 0,60$ cm².

  **Partie A. La bouteille écrasée**

  1. Pendant le vol, un passager vide sa bouteille de $1,5$ L et la referme. À l’atterrissage, la bouteille est écrasée. Expliquer pourquoi.
  2. Calculer le volume de l’air enfermé dans la bouteille au sol.

  **Partie B. Les oreilles**

  3. Pendant la descente, la trompe d’Eustache d’un passager enrhumé reste bouchée : l’air de son oreille moyenne reste à $P_\text{cab}$, alors que la cabine revient progressivement à $P_\text{sol}$. Calculer la valeur de la force pressante résultante sur son tympan à l’atterrissage. Dans quel sens est-elle dirigée ?
  4. Pourquoi conseille-t-on de déglutir ou de bâiller pendant la descente ?

  **Partie C. Comparaisons**

  5. À quelle profondeur sous l’eau la pression augmente-t-elle de $P_\text{sol} - P_\text{cab}$ par rapport à la surface ? Commenter.
  6. En utilisant la loi de la statique des fluides avec la masse volumique de l’air au sol, estimer l’altitude à laquelle la pression extérieure vaut $P_\text{cab}$. Cette estimation est-elle fiable ?

indices:
  - |
    La quantité d’air dans la bouteille fermée ne change pas : loi de Mariotte.
  - |
    La force résultante sur le tympan vaut $(P_\text{sol} - P_\text{cab}) \times S$.
  - |
    $h = \dfrac{\Delta P}{\rho\,g}$.

correction: |
  > **1. Démarche.** On compare la pression de l’air enfermé à la pression extérieure, avant et après l’atterrissage.

  La bouteille a été fermée à $0,80 \times 10^{5}$ Pa. Au sol, l’air extérieur est à une pression plus grande : ses particules frappent plus souvent la face extérieure de la bouteille que l’air intérieur ne frappe la face intérieure. La force pressante extérieure l’emporte et écrase la bouteille, jusqu’à ce que l’air intérieur, comprimé, atteigne la pression extérieure.

  > **2. Démarche.** On applique la loi de Mariotte à l’air enfermé.

  $$
  V_\text{sol} = \frac{P_\text{cab}\,V_\text{cab}}{P_\text{sol}} = \frac{0,80 \times 10^{5} \times 1,5}{1,013 \times 10^{5}} \approx 1,2\ \text{L}
  $$

  > **3. Démarche.** On calcule la différence de pression entre les deux faces du tympan, puis la force résultante.

  $\Delta P = 1,013 \times 10^{5} - 0,80 \times 10^{5} = 2,13 \times 10^{4}$ Pa et $S = 0,60 \times 10^{-4}$ m².

  $$
  F = \Delta P \times S = 2,13 \times 10^{4} \times 0,60 \times 10^{-4} \approx 1,3\ \text{N}
  $$

  La pression est plus grande côté extérieur : la force pousse le tympan vers l’intérieur de l’oreille, ce qui est douloureux.

  > **4. Démarche.** On cherche comment égaliser les pressions de part et d’autre du tympan.

  Déglutir ou bâiller ouvre la trompe d’Eustache, qui relie l’oreille moyenne à la gorge : de l’air y entre, la pression de l’oreille moyenne devient égale à celle de la cabine, et les forces sur les deux faces du tympan se compensent.

  > **5. Démarche.** On applique $\Delta P = \rho_\text{eau}\,g\,h$ et on isole $h$.

  $$
  h = \frac{\Delta P}{\rho_\text{eau}\,g} = \frac{2,13 \times 10^{4}}{1,0 \times 10^{3} \times 9,81} \approx 2,2\ \text{m}
  $$

  Toute la descente de l’avion correspond, pour les oreilles, à une plongée de seulement $2,2$ m : c’est pourquoi on peut ressentir une gêne dès le fond d’une piscine.

  > **6. Démarche.** Même calcul avec la masse volumique de l’air au sol, puis discussion de l’hypothèse.

  $$
  h = \frac{2,13 \times 10^{4}}{1,2 \times 9,81} \approx 1,8 \times 10^{3}\ \text{m}
  $$

  La cabine serait à la pression régnant vers $1\,800$ m d’altitude. L’estimation est approximative : sur près de deux kilomètres, la masse volumique de l’air diminue notablement, et la loi de la statique avec $\rho$ constante sous-estime l’altitude (la valeur réelle est d’environ $2\,000$ m).

  **À retenir.** Ce sont les différences de pression entre les deux faces d’une paroi qui créent une force résultante. La loi de Mariotte et la loi de la statique des fluides permettent d’estimer ces différences et leurs effets.
---
