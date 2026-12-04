---
titre: Le spectre d’une étoile
type: application
notion: Spectres de raies
difficulte: Moyen
ordre: 12

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J. Niveaux d’énergie de l’hydrogène : $E_2 = -3,40$ eV et $E_3 = -1,51$ eV.

  Le spectre de la lumière d’une étoile présente un fond continu, du violet au rouge, barré de raies noires aux longueurs d’onde suivantes (en nm) : $393$ ; $397$ ; $410$ ; $434$ ; $486$ ; $589$ ; $656$.

  <div class="tableau-defilant">

  | Élément | Raies visibles (nm) |
  | --- | --- |
  | hydrogène | $410$ ; $434$ ; $486$ ; $656$ |
  | calcium | $393$ ; $397$ |
  | sodium | $589$ |
  | hélium | $447$ ; $588$ ; $668$ |

  </div>

  1. De quel type de spectre s’agit-il ?
  2. Expliquer l’origine du fond continu, puis celle des raies noires.
  3. Quels éléments sont présents dans l’atmosphère de l’étoile ? Peut-on affirmer la présence d’hélium ?
  4. Calculer, en électronvolts, l’énergie des photons absorbés à $656$ nm. Montrer qu’elle correspond à une transition de l’atome d’hydrogène entre deux niveaux que l’on précisera.

indices:
  - |
    Un corps dense et chaud émet un spectre continu ; un gaz plus froid placé devant absorbe certaines radiations.
  - |
    $E = \dfrac{h\,c}{\lambda}$ en joules, puis on divise par $1,60 \times 10^{-19}$.

correction: |
  > **1. Démarche.** On reconnaît l’aspect du spectre.

  Des raies noires sur un fond continu : c’est un **spectre de raies d’absorption**.

  > **2. Démarche.** On distingue la surface de l’étoile et son atmosphère.

  La surface de l’étoile, dense et très chaude, émet un spectre continu. Cette lumière traverse ensuite l’atmosphère de l’étoile, gaz plus froid dont les atomes absorbent les radiations correspondant aux écarts entre leurs niveaux d’énergie : ce sont les raies noires.

  > **3. Démarche.** On compare les raies observées au tableau.

  On reconnaît le calcium ($393$ et $397$ nm), l’hydrogène ($410$, $434$, $486$ et $656$ nm) et le sodium ($589$ nm). Les raies de l’hélium ($447$, $588$ et $668$ nm) n’apparaissent pas : on ne peut pas affirmer sa présence. La raie à $589$ nm est celle du sodium, pas celle de l’hélium à $588$ nm, puisque les deux autres raies de l’hélium sont absentes.

  > **4. Démarche.** On calcule l’énergie du photon, puis on cherche un écart entre niveaux de même valeur.

  $$
  E = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{656 \times 10^{-9}} \approx 3,03 \times 10^{-19}\ \text{J}, \qquad E = \frac{3,03 \times 10^{-19}}{1,60 \times 10^{-19}} \approx 1,89\ \text{eV}
  $$

  Or $E_3 - E_2 = -1,51 - (-3,40) = 1,89$ eV : les photons de $656$ nm sont absorbés par des atomes d’hydrogène qui passent du niveau $n = 2$ au niveau $n = 3$.

  **À retenir.** Le spectre d’absorption d’une étoile révèle la composition de son atmosphère : chaque ensemble de raies identifie un élément. Une raie seule ne suffit pas toujours ; on vérifie la présence de plusieurs raies du même élément.
---
