---
titre: Diluer à l’extrême
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - acides-et-bases
ordre: 4

enonce: |
  On part d’une solution d’acide chlorhydrique à $c_0 = 1,0 \times 10^{-2}$ mol·L⁻¹, que l’on dilue de plus en plus.

  **Partie A. Le paradoxe**

  1. Calculer le pH de la solution initiale, puis après des dilutions par $10^{3}$ et par $10^{6}$, en appliquant la relation $\mathrm{pH} = -\log c$.
  2. Que penser du dernier résultat ?

  **Partie B. Le rôle de l’eau**

  L’eau pure contient des ions $\mathrm{H_3O^+}$ et $\mathrm{HO^-}$ formés par la réaction $\mathrm{2\,H_2O \rightleftarrows H_3O^+ + HO^-}$ ; à $25$ °C, dans toute solution aqueuse diluée, on a (en mol·L⁻¹) $[\mathrm{H_3O^+}] \times [\mathrm{HO^-}] = 1,0 \times 10^{-14}$.

  3. Retrouver le pH de l’eau pure.
  4. Dans une solution d’acide chlorhydrique de concentration $c$, la solution est électriquement neutre : $[\mathrm{H_3O^+}] = [\mathrm{Cl^-}] + [\mathrm{HO^-}]$, avec $[\mathrm{Cl^-}] = c$. En notant $h = [\mathrm{H_3O^+}]$, montrer que $h^2 - c\,h - 1,0 \times 10^{-14} = 0$.
  5. Résoudre cette équation pour $c = 1,0 \times 10^{-8}$ mol·L⁻¹ et calculer le pH. Conclure sur le paradoxe.
  6. Montrer que, pour $c \geq 1,0 \times 10^{-6}$ mol·L⁻¹, la relation $\mathrm{pH} = -\log c$ donne le pH à $0,01$ près. On pourra calculer $h$ pour $c = 1,0 \times 10^{-6}$ mol·L⁻¹.

  **Partie C. Une dilution réaliste**

  7. On veut obtenir une solution d’acide chlorhydrique de pH $6,00$ à partir de $1,0$ mL d’acide à $1,0$ mol·L⁻¹. Déterminer la concentration $c$ nécessaire, puis le volume final. Pourquoi est-ce, en pratique, irréalisable ?

indices:
  - |
    $[\mathrm{HO^-}] = \dfrac{1,0 \times 10^{-14}}{h}$ ; on remplace dans la relation de neutralité, puis on multiplie par $h$.
  - |
    Une seule des deux solutions de l’équation du second degré est positive : $h = \dfrac{c + \sqrt{c^2 + 4,0 \times 10^{-14}}}{2}$. Question 7 : on connaît $h = 10^{-6}$ mol·L⁻¹ et l’on cherche $c = h - \dfrac{10^{-14}}{h}$.

correction: |
  > **1. Démarche.** $\mathrm{pH} = -\log c$.

  $\mathrm{pH} = 2,0$ ; puis $c = 10^{-5}$ mol·L⁻¹ et $\mathrm{pH} = 5,0$ ; puis $c = 10^{-8}$ mol·L⁻¹ et $\mathrm{pH} = 8,0$.

  > **2. Démarche.** On compare à la neutralité.

  Un pH de $8$ signifierait qu’une solution d’**acide** est basique : c’est absurde. La relation $\mathrm{pH} = -\log c$ ne s’applique plus.

  > **3. Démarche.** Dans l’eau pure, $[\mathrm{H_3O^+}] = [\mathrm{HO^-}]$.

  $h^2 = 1,0 \times 10^{-14}$, donc $h = 1,0 \times 10^{-7}$ mol·L⁻¹ et $\mathrm{pH} = 7,0$.

  > **4. Démarche.** On remplace $[\mathrm{HO^-}]$.

  $h = c + \dfrac{1,0 \times 10^{-14}}{h}$ ; en multipliant par $h > 0$ : $h^2 - c\,h - 1,0 \times 10^{-14} = 0$.

  > **5. Démarche.** Racine positive du trinôme.

  $h = \dfrac{10^{-8} + \sqrt{10^{-16} + 4,0 \times 10^{-14}}}{2} \approx 1,05 \times 10^{-7}$ mol·L⁻¹, soit $\mathrm{pH} \approx 6,98$. La solution est très légèrement acide : à cette dilution, les ions oxonium apportés par l’acide sont moins nombreux que ceux de l’eau elle-même. Le paradoxe venait d’avoir oublié l’eau.

  > **6. Démarche.** Même calcul pour $c = 10^{-6}$ mol·L⁻¹.

  $h \approx 1,01 \times 10^{-6}$ mol·L⁻¹, soit $\mathrm{pH} \approx 5,996$, contre $6,000$ avec la relation simple : l’écart ($0,004$) est inférieur à $0,01$. Pour des concentrations plus grandes, il est encore plus petit.

  > **7. Démarche.** $c = h - \dfrac{10^{-14}}{h}$ avec $h = 10^{-6}$ mol·L⁻¹, puis $V = \dfrac{c_0\,V_0}{c}$.

  $c = 10^{-6} - 10^{-8} = 9,9 \times 10^{-7}$ mol·L⁻¹ et $V = \dfrac{1,0 \times 1,0 \times 10^{-3}}{9,9 \times 10^{-7}} \approx 1,0 \times 10^{3}$ L, soit une tonne d’eau ! En pratique, on procède par dilutions successives ; mais à ce niveau, le dioxyde de carbone de l’air, qui se dissout dans l’eau (pH $5,6$ environ), et les impuretés imposent leur pH : la solution n’aurait pas le pH prévu.

  **À retenir.** La relation $\mathrm{pH} = -\log c$ suppose que l’acide est la seule source d’ions oxonium. Pour des concentrations inférieures à environ $10^{-6}$ mol·L⁻¹, il faut tenir compte de l’eau, et le pH d’une solution acide ne dépasse jamais $7$.
---
