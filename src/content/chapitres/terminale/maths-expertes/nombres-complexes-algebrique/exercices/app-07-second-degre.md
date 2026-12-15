---
titre: Équations du second degré à discriminant négatif
type: application
notion: Équations du second degré
difficulte: Facile
ordre: 7

enonce: |
  Résoudre dans $\C$ les équations suivantes.

  1. $z^2 - 4z + 13 = 0$
  2. $z^2 + 9 = 0$
  3. $z^2 + z + 1 = 0$
  4. $3z^2 - 2z + 1 = 0$

indices:
  - |
    Calcule le discriminant $\Delta = b^2 - 4ac$. S’il est négatif, les solutions sont $\dfrac{-b \pm \mathrm{i}\sqrt{-\Delta}}{2a}$.
  - |
    Pour la question 2, on peut aussi écrire $z^2 + 9 = z^2 - (3\mathrm{i})^2$ et factoriser.

correction: |
  > **1. Démarche.** Les coefficients sont réels : on calcule $\Delta$ et on applique la formule adaptée à son signe.

  $\Delta = (-4)^2 - 4 \times 1 \times 13 = 16 - 52 = -36 < 0$, et $\sqrt{-\Delta} = 6$. Les solutions sont

  $$
  z_1 = \frac{4 - 6\mathrm{i}}{2} = 2 - 3\mathrm{i}
  \qquad\text{et}\qquad
  z_2 = \frac{4 + 6\mathrm{i}}{2} = 2 + 3\mathrm{i}.
  $$

  > **2. Démarche.** Pas besoin de discriminant : on factorise une différence de deux carrés, puisque $-9 = (3\mathrm{i})^2$.

  $z^2 + 9 = z^2 - (3\mathrm{i})^2 = (z - 3\mathrm{i})(z + 3\mathrm{i})$. Un produit est nul si et seulement si l’un des facteurs est nul : les solutions sont $3\mathrm{i}$ et $-3\mathrm{i}$.

  > **3. Démarche.** On calcule $\Delta$ ; les solutions ne sont pas entières, on les écrit sous forme algébrique.

  $\Delta = 1 - 4 = -3 < 0$. Les solutions sont

  $$
  z_1 = \frac{-1 - \mathrm{i}\sqrt{3}}{2} = -\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}
  \qquad\text{et}\qquad
  z_2 = -\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}.
  $$

  > **4. Démarche.** Attention au coefficient $a = 3$ dans le dénominateur $2a$.

  $\Delta = 4 - 12 = -8 < 0$ et $\sqrt{-\Delta} = \sqrt{8} = 2\sqrt{2}$. Les solutions sont

  $$
  z_1 = \frac{2 - 2\mathrm{i}\sqrt{2}}{6} = \frac{1}{3} - \frac{\sqrt{2}}{3}\mathrm{i}
  \qquad\text{et}\qquad
  z_2 = \frac{1}{3} + \frac{\sqrt{2}}{3}\mathrm{i}.
  $$

  Conclusion : les solutions sont $2 \pm 3\mathrm{i}$, puis $\pm 3\mathrm{i}$, puis $-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}\mathrm{i}$, puis $\dfrac{1}{3} \pm \dfrac{\sqrt{2}}{3}\mathrm{i}$. Dans chaque cas, elles sont conjuguées, comme le prévoit le cours pour des coefficients réels.

  **À retenir.** Avec $\Delta < 0$, on écrit $\Delta = \left(\mathrm{i}\sqrt{-\Delta}\right)^2$ et on obtient deux solutions conjuguées $\dfrac{-b \pm \mathrm{i}\sqrt{-\Delta}}{2a}$. Vérification rapide : leur somme vaut $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$ (par exemple $(2 - 3\mathrm{i})(2 + 3\mathrm{i}) = 13$).
---
