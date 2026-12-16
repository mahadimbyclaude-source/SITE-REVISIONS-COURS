---
titre: Une solution tampon
type: application
notion: Solutions tampons
difficulte: Moyen
ordre: 6

enonce: |
  On prépare $100$ mL d’une solution contenant $1,0 \times 10^{-2}$ mol d’acide éthanoïque et $1,0 \times 10^{-2}$ mol d’éthanoate de sodium ($\mathrm{p}K_A = 4,8$).

  1. Calculer le pH de cette solution.
  2. On ajoute $1,0 \times 10^{-3}$ mol d’ions $\mathrm{H_3O^+}$ (quelques gouttes d’acide chlorhydrique concentré). Écrire la réaction qui se produit, puis calculer le nouveau pH.
  3. On ajoute à la place $1,0 \times 10^{-3}$ mol d’ions $\mathrm{HO^-}$. Calculer le pH.
  4. Comparer avec l’effet des mêmes ajouts sur $100$ mL d’eau pure. Conclure.
  5. Que devient le pH si l’on dilue la solution tampon $10$ fois ?

indices:
  - |
    $\mathrm{pH} = \mathrm{p}K_A + \log\dfrac{n(\mathrm{A^-})}{n(\mathrm{AH})}$ (le volume se simplifie).
  - |
    Les ions $\mathrm{H_3O^+}$ ajoutés réagissent totalement avec la base $\mathrm{CH_3COO^-}$.

correction: |
  > **1. Démarche.** $n(\mathrm{A^-}) = n(\mathrm{AH})$.

  $\mathrm{pH} = \mathrm{p}K_A = 4,8$.

  > **2. Démarche.** $\mathrm{CH_3COO^- + H_3O^+ \longrightarrow CH_3COOH + H_2O}$ (totale).

  $n(\mathrm{A^-}) = 9,0 \times 10^{-3}$ mol, $n(\mathrm{AH}) = 1,1 \times 10^{-2}$ mol : $\mathrm{pH} = 4,8 + \log\dfrac{9,0}{11} \approx 4,7$.

  > **3. Démarche.** $\mathrm{CH_3COOH + HO^- \longrightarrow CH_3COO^- + H_2O}$.

  $\mathrm{pH} = 4,8 + \log\dfrac{11}{9,0} \approx 4,9$.

  > **4. Démarche.** Dans l’eau pure, $[\mathrm{H_3O^+}]$ ou $[\mathrm{HO^-}]$ vaut $1,0 \times 10^{-2}$ mol·L⁻¹.

  Le pH passerait de $7$ à $2$, ou de $7$ à $12$. La solution tampon, elle, ne varie que de $0,1$ unité.

  > **5. Démarche.** Le rapport $\dfrac{n(\mathrm{A^-})}{n(\mathrm{AH})}$ ne change pas.

  Le pH reste égal à $4,8$ (tant que la solution n’est pas trop diluée).

  **À retenir.** Un mélange d’un acide faible et de sa base conjuguée en quantités voisines est une solution tampon : son pH, proche du $\mathrm{p}K_A$, varie peu par ajout modéré d’acide, de base ou par dilution.
---
