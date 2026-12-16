---
titre: Un mélange de deux acides
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - titrages
  - acides-et-bases
  - methodes-physiques-d-analyse
ordre: 4

enonce: |
  Une solution contient de l’acide chlorhydrique (acide fort) et de l’acide éthanoïque (acide faible), de concentrations inconnues $c_1$ et $c_2$. On en prélève $10,0$ mL, on ajoute $190$ mL d’eau, puis on titre par la soude à $c_B = 0,100$ mol·L⁻¹, avec un suivi conductimétrique. La courbe présente **trois segments** de droite, qui se coupent à $V_1 = 5,0$ mL et $V_2 = 13,0$ mL.

  Données (mS·m²·mol⁻¹) : $\lambda(\mathrm{H_3O^+}) = 35,0$ ; $\lambda(\mathrm{Na^+}) = 5,01$ ; $\lambda(\mathrm{HO^-}) = 19,9$ ; $\lambda(\mathrm{Cl^-}) = 7,63$ ; $\lambda(\mathrm{CH_3COO^-}) = 4,09$. On néglige la dilution due à la soude (volume total $\approx 200$ mL), ainsi que les ions apportés par l’acide éthanoïque au départ.

  **Partie A. L’ordre des réactions**

  1. Écrire les deux réactions possibles des ions hydroxyde. On admet que les ions oxonium réagissent en premier. Quelle réaction se produit entre $0$ et $V_1$ ? Entre $V_1$ et $V_2$ ?
  2. Pourquoi la solution initiale contient-elle beaucoup d’ions $\mathrm{H_3O^+}$ provenant de l’acide chlorhydrique et presque aucun provenant de l’acide éthanoïque ?

  **Partie B. Les concentrations**

  3. Calculer $c_1$ à partir de $V_1$, puis $c_2$ à partir de $V_2 - V_1$.

  **Partie C. Prévoir la courbe**

  4. Montrer que l’ajout de $1,0$ mL de soude augmente de $0,50$ mol·m⁻³ la concentration des ions ajoutés ou formés.
  5. Calculer la conductivité initiale $\sigma_0$.
  6. Calculer la pente (en mS·m⁻¹ par mL) de chacun des trois segments, puis les conductivités en $V_1$, en $V_2$ et pour $V = 18,0$ mL. Esquisser la courbe.
  7. Avec un suivi pH-métrique, on observerait deux sauts de pH. Lequel serait le moins net ? Pourquoi le suivi conductimétrique est-il ici préférable ?

indices:
  - |
    Segment 1 : $\mathrm{H_3O^+}$ remplacé par $\mathrm{Na^+}$ ; segment 2 : formation de $\mathrm{Na^+}$ et $\mathrm{CH_3COO^-}$ ; segment 3 : ajout de $\mathrm{Na^+}$ et $\mathrm{HO^-}$.
  - |
    $1,0$ mL de soude apporte $1,0 \times 10^{-4}$ mol dans $2,0 \times 10^{-4}$ m³. Pente $= 0,50 \times \sum (\pm \lambda)$.

correction: |
  > **1. Démarche.** Deux acides, une base.

  $\mathrm{H_3O^+ + HO^- \longrightarrow 2\,H_2O}$ et $\mathrm{CH_3COOH + HO^- \longrightarrow CH_3COO^- + H_2O}$. De $0$ à $V_1$, les ions oxonium sont titrés ; de $V_1$ à $V_2$, c’est l’acide éthanoïque.

  > **2. Démarche.** Acide fort, acide faible.

  L’acide chlorhydrique a réagi totalement avec l’eau ; l’acide éthanoïque, faible, réagit très peu, et d’autant moins que le milieu est déjà acide.

  > **3. Démarche.** $c_1 = \dfrac{c_B\,V_1}{V}$ et $c_2 = \dfrac{c_B\,(V_2 - V_1)}{V}$.

  $c_1 = \dfrac{0,100 \times 5,0}{10,0} = 5,0 \times 10^{-2}$ mol·L⁻¹ ; $c_2 = \dfrac{0,100 \times 8,0}{10,0} = 8,0 \times 10^{-2}$ mol·L⁻¹.

  > **4. Démarche.** $\dfrac{n}{V_\text{tot}}$.

  $\dfrac{1,0 \times 10^{-4}}{2,0 \times 10^{-4}} = 0,50$ mol·m⁻³.

  > **5. Démarche.** $[\mathrm{H_3O^+}] = [\mathrm{Cl^-}] = \dfrac{5,0 \times 10^{-4}}{2,0 \times 10^{-4}} = 2,5$ mol·m⁻³.

  $\sigma_0 = (35,0 + 7,63) \times 2,5 \approx 107$ mS·m⁻¹.

  > **6. Démarche.** Pente $= 0,50 \times$ (somme des $\lambda$ des ions qui apparaissent, moins ceux qui disparaissent).

  - Segment 1 : $0,50 \times (5,01 - 35,0) \approx -15,0$ mS·m⁻¹ par mL.
  - Segment 2 : $0,50 \times (5,01 + 4,09) \approx +4,6$ mS·m⁻¹ par mL.
  - Segment 3 : $0,50 \times (5,01 + 19,9) \approx +12,5$ mS·m⁻¹ par mL.

  $\sigma(V_1) \approx 107 - 15,0 \times 5,0 \approx 32$ mS·m⁻¹ ; $\sigma(V_2) \approx 32 + 4,6 \times 8,0 \approx 68$ mS·m⁻¹ ; $\sigma(18,0) \approx 68 + 12,5 \times 5,0 \approx 130$ mS·m⁻¹. La courbe descend fortement, remonte doucement, puis remonte plus fort : trois segments, deux cassures nettes.

  > **7. Démarche.** On pense aux pentes des courbes de pH.

  Le premier saut (fin du titrage de l’acide fort) serait peu marqué, car l’acide éthanoïque commence à réagir et « amortit » la montée du pH : $V_1$ serait difficile à lire. En conductimétrie, les deux changements de pente sont nets : on mesure $V_1$ et $V_2$ avec la même précision.

  **À retenir.** Dans un mélange, les acides sont titrés successivement, le plus fort d’abord ; un suivi conductimétrique permet de distinguer les étapes grâce aux changements de pente.
---
