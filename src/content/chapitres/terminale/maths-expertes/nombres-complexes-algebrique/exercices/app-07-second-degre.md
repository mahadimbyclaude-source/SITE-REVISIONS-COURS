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

  **Étape 1 : discriminant.** $\Delta = (-4)^2 - 4 \times 1 \times 13 = 16 - 52 = -36$.

  **Étape 2 : solutions.** $\Delta < 0$ et $\sqrt{-\Delta} = \sqrt{36} = 6$. Il y a deux solutions complexes conjuguées :

  $$
  \begin{aligned}
  z_1 &= \frac{4 - 6\mathrm{i}}{2} = 2 - 3\mathrm{i} \\
  z_2 &= \frac{4 + 6\mathrm{i}}{2} = 2 + 3\mathrm{i}
  \end{aligned}
  $$

  **Conclusion.** Les solutions sont $2 - 3\mathrm{i}$ et $2 + 3\mathrm{i}$.

  > **2. Démarche.** Pas besoin de discriminant : on factorise une différence de deux carrés, puisque $-9 = (3\mathrm{i})^2$.

  **Étape 1 : factorisation.** $-9 = (3\mathrm{i})^2$, donc :

  $$
  \begin{aligned}
  z^2 + 9 &= z^2 - (3\mathrm{i})^2 \\
  &= (z - 3\mathrm{i})(z + 3\mathrm{i}).
  \end{aligned}
  $$

  **Étape 2 : produit nul.** $z - 3\mathrm{i} = 0$ ou $z + 3\mathrm{i} = 0$.

  **Conclusion.** Les solutions sont $3\mathrm{i}$ et $-3\mathrm{i}$.

  > **3. Démarche.** On calcule $\Delta$ ; les solutions ne sont pas entières, on les écrit sous forme algébrique.

  **Étape 1 : discriminant.** $\Delta = 1^2 - 4 \times 1 \times 1 = -3$.

  **Étape 2 : solutions.** $\Delta < 0$ et $\sqrt{-\Delta} = \sqrt{3}$ :

  $$
  \begin{aligned}
  z_1 &= \frac{-1 - \mathrm{i}\sqrt{3}}{2} = -\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i} \\
  z_2 &= \frac{-1 + \mathrm{i}\sqrt{3}}{2} = -\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}
  \end{aligned}
  $$

  **Conclusion.** Les solutions sont $-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$ et $-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$.

  > **4. Démarche.** Attention au coefficient $a = 3$ dans le dénominateur $2a$.

  **Étape 1 : discriminant.** $\Delta = (-2)^2 - 4 \times 3 \times 1 = 4 - 12 = -8$.

  **Étape 2 : solutions.** $\Delta < 0$ et $\sqrt{-\Delta} = \sqrt{8} = 2\sqrt{2}$. Le dénominateur est $2a = 6$ :

  $$
  \begin{aligned}
  z_1 &= \frac{2 - 2\mathrm{i}\sqrt{2}}{6} = \frac{1}{3} - \frac{\sqrt{2}}{3}\mathrm{i} \\
  z_2 &= \frac{2 + 2\mathrm{i}\sqrt{2}}{6} = \frac{1}{3} + \frac{\sqrt{2}}{3}\mathrm{i}
  \end{aligned}
  $$

  **Conclusion.** Les solutions sont $\dfrac{1}{3} - \dfrac{\sqrt{2}}{3}\mathrm{i}$ et $\dfrac{1}{3} + \dfrac{\sqrt{2}}{3}\mathrm{i}$.

  *Remarque :* dans les quatre cas, les solutions sont conjuguées, comme le prévoit le cours pour des coefficients réels.

  **À retenir.** Avec $\Delta < 0$, on écrit $\Delta = \left(\mathrm{i}\sqrt{-\Delta}\right)^2$ et on obtient deux solutions conjuguées $\dfrac{-b \pm \mathrm{i}\sqrt{-\Delta}}{2a}$. Vérification rapide : leur somme vaut $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$ (par exemple $(2 - 3\mathrm{i})(2 + 3\mathrm{i}) = 13$).
---
