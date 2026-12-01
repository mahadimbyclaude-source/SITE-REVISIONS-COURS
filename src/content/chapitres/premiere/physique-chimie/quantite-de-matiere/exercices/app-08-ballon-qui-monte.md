---
titre: Pourquoi un ballon d’hélium s’envole-t-il ?
type: application
notion: Gaz et volume molaire
difficulte: Moyen
ordre: 8

enonce: |
  Deux flacons identiques de $1,0$ L, à $20$ °C et sous la pression atmosphérique normale, contiennent l’un du dioxygène $\mathrm{O_2}$, l’autre du dihydrogène $\mathrm{H_2}$.

  Données : $V_\mathrm{m} = 24,0$ L·mol⁻¹ à $20$ °C ; $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹ ; masses molaires atomiques, en g·mol⁻¹ : $\mathrm{H} : 1,0$ ; $\mathrm{He} : 4,0$ ; $\mathrm{O} : 16,0$ ; masse molaire moyenne de l’air : $M_\text{air} = 29,0$ g·mol⁻¹.

  1. Sans calcul, les deux flacons contiennent-ils le même nombre de molécules ? Justifier.
  2. Calculer la quantité de matière de gaz dans chaque flacon, puis le nombre de molécules.
  3. Calculer la masse de gaz contenue dans chaque flacon.
  4. La masse volumique d’un gaz est sa masse par litre.
     1. Montrer que la masse volumique d’un gaz s’écrit $\rho = \dfrac{M}{V_\mathrm{m}}$.
     2. Calculer la masse volumique du dioxygène, du dihydrogène, de l’hélium et de l’air à $20$ °C.
     3. Expliquer pourquoi un ballon gonflé à l’hélium s’élève dans l’air, alors qu’un ballon gonflé à l’air retombe.

indices:
  - |
    Rappelle-toi la loi d’Avogadro-Ampère : à même température et même pression, des volumes égaux de gaz différents contiennent le même nombre de molécules. Ensuite, $n = \dfrac{V}{V_\mathrm{m}}$ et $m = n \times M$.
  - |
    Pour la question 4.a, prends un volume égal au volume molaire : il contient exactement $1$ mol de gaz, donc une masse $M$. Un gaz monte dans l’air s’il est moins dense que l’air, comme un bouchon de liège dans l’eau.

correction: |
  > **1. Démarche.** On cherche une loi qui relie le volume d’un gaz au nombre de molécules, sans dépendre de la nature du gaz : c’est la loi d’Avogadro-Ampère.

  Oui : les deux flacons ont le même volume, à la même température et à la même pression. D’après la loi d’Avogadro-Ampère, ils contiennent le même nombre de molécules, même si une molécule de dioxygène est bien plus lourde qu’une molécule de dihydrogène.

  > **2. Démarche.** Le volume molaire est le même pour tous les gaz : on obtient donc la même quantité de matière dans les deux flacons, puis le nombre de molécules avec $N = n \times N_\mathrm{A}$.

  $$
  n = \frac{V}{V_\mathrm{m}} = \frac{1,0}{24,0} \approx 4,2 \times 10^{-2}\ \text{mol}
  $$

  $$
  N = n \times N_\mathrm{A} \approx 4,17 \times 10^{-2} \times 6,02 \times 10^{23} \approx 2,5 \times 10^{22}.
  $$

  Chaque flacon contient environ $2,5 \times 10^{22}$ molécules, ce qui confirme la question 1.

  > **3. Démarche.** Même quantité de matière, mais masses molaires différentes : on calcule $m = n \times M$ pour chaque gaz, en gardant $n$ non arrondi.

  - Dioxygène : $M = 32,0$ g·mol⁻¹, donc $m = 4,17 \times 10^{-2} \times 32,0 \approx 1,3$ g.
  - Dihydrogène : $M = 2,0$ g·mol⁻¹, donc $m = 4,17 \times 10^{-2} \times 2,0 \approx 0,083$ g.

  Le flacon de dioxygène est $16$ fois plus lourd, alors qu’il contient autant de molécules.

  > **4.a. Démarche.** La masse volumique est la masse divisée par le volume. On choisit un volume pratique : le volume molaire, qui contient exactement une mole de gaz, donc une masse égale à $M$.

  Un volume $V_\mathrm{m}$ de gaz contient $1$ mol de gaz, de masse $M$. Donc :

  $$
  \rho = \frac{m}{V} = \frac{M}{V_\mathrm{m}}.
  $$

  Plus généralement, $\rho = \dfrac{n \times M}{n \times V_\mathrm{m}} = \dfrac{M}{V_\mathrm{m}}$ pour n’importe quelle quantité $n$.

  > **4.b. Démarche.** On applique la formule avec $V_\mathrm{m} = 24,0$ L·mol⁻¹ : la masse volumique d’un gaz est proportionnelle à sa masse molaire.

  | Gaz | $M$ (g·mol⁻¹) | $\rho = \dfrac{M}{V_\mathrm{m}}$ (g·L⁻¹) |
  | --- | --- | --- |
  | dioxygène | $32,0$ | $1,33$ |
  | dihydrogène | $2,0$ | $0,083$ |
  | hélium | $4,0$ | $0,17$ |
  | air | $29,0$ | $1,21$ |

  > **4.c. Démarche.** Un objet léger monte dans un fluide plus dense que lui. On compare donc la masse volumique du gaz du ballon à celle de l’air.

  L’hélium a une masse volumique d’environ $0,17$ g·L⁻¹, environ $7$ fois plus petite que celle de l’air ($1,2$ g·L⁻¹) : le gaz du ballon est beaucoup plus léger que l’air qu’il déplace, et cet écart suffit à compenser le poids de l’enveloppe, donc le ballon monte. Un ballon gonflé à l’air contient un gaz de même masse volumique que l’air qui l’entoure : rien ne compense le poids de l’enveloppe, et le ballon retombe.

  **À retenir.** À même température et même pression, des volumes égaux de gaz contiennent le même nombre de molécules, mais pas la même masse. La masse volumique d’un gaz vaut $\rho = \dfrac{M}{V_\mathrm{m}}$ : plus sa masse molaire est petite, plus le gaz est léger.
---
