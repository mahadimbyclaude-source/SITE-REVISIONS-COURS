---
titre: L’électrolyse de l’eau
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - energie-electrique
  - quantite-de-matiere
  - oxydo-reduction
ordre: 5

enonce: |
  Pour produire du dihydrogène, on réalise l’électrolyse d’une eau acidifiée : deux électrodes plongent dans la solution et sont reliées à un générateur. L’électrolyseur fonctionne sous une tension $U = 2,5$ V, avec un courant d’intensité $I = 2,0$ A, pendant $1,0$ h.

  Données : $e = 1,6 \times 10^{-19}$ C ; $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹ ; volume molaire des gaz $V_\mathrm{m} = 24$ L·mol⁻¹ ; la combustion d’une mole de dihydrogène libère $286$ kJ. Couples : $\couple{H^+}{H_2}$ et $\couple{O_2}{H_2O}$.

  1. Calculer la charge qui a traversé l’électrolyseur.
  2. Calculer le nombre d’électrons correspondant, puis la quantité de matière d’électrons $n(\mathrm{e^-})$.
  3. À l’électrode reliée à la borne $-$ du générateur, les ions $\mathrm{H^+}$ captent des électrons et forment du dihydrogène.
     - a. Écrire la demi-équation correspondante. S’agit-il d’une oxydation ou d’une réduction ?
     - b. En déduire la quantité de matière et le volume de dihydrogène produits.
  4. À l’autre électrode, l’eau est oxydée en dioxygène. Écrire la demi-équation, puis calculer le volume de dioxygène produit. Comparer au volume de dihydrogène.
  5. Calculer l’énergie électrique reçue par l’électrolyseur.
  6. Calculer l’énergie que libérerait la combustion du dihydrogène produit. En déduire le rendement de l’électrolyse, considérée comme un moyen de stocker de l’énergie.
  7. Montrer que ce rendement s’écrit $\eta = \dfrac{1,48}{U}$, avec $U$ en volts. Que faudrait-il faire pour l’améliorer ?
  8. Sous quelle forme l’énergie perdue est-elle dissipée ?

indices:
  - |
    $Q = I\,\Delta t$ ; $N = \dfrac{Q}{e}$ ; $n = \dfrac{N}{N_\mathrm{A}}$.
  - |
    Il faut $2$ électrons pour former une molécule de $\mathrm{H_2}$, et il s’en libère $4$ pour chaque molécule de $\mathrm{O_2}$ formée.
  - |
    Pour la question 7, exprimer $n(\mathrm{H_2})$ en fonction de $Q$, puis écrire $\eta = \dfrac{286 \times 10^{3} \times n(\mathrm{H_2})}{U\,Q}$ : la charge $Q$ se simplifie.

correction: |
  > **Démarche générale.** La charge électrique qui traverse l’électrolyseur fixe le nombre d’électrons échangés, donc, grâce aux demi-équations, les quantités de gaz produites. On compare ensuite l’énergie électrique dépensée à l’énergie chimique stockée dans le dihydrogène.

  > **1. Démarche.** $Q = I\,\Delta t$ avec $\Delta t = 3\,600$ s.

  $$
  Q = 2,0 \times 3\,600 = 7,2 \times 10^{3}\ \text{C}
  $$

  > **2. Démarche.** On divise par la charge d’un électron, puis par la constante d’Avogadro.

  $$
  N = \frac{7,2 \times 10^{3}}{1,6 \times 10^{-19}} = 4,5 \times 10^{22}, \qquad n(\mathrm{e^-}) = \frac{4,5 \times 10^{22}}{6,02 \times 10^{23}} \approx 7,5 \times 10^{-2}\ \text{mol}
  $$

  > **3. Démarche.** On écrit la demi-équation du couple $\couple{H^+}{H_2}$ dans le sens où des électrons sont captés, puis on utilise les proportions.

  - a. $2\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{H_2}$. Les ions $\mathrm{H^+}$ gagnent des électrons : c’est une **réduction**.
  - b. Il faut $2$ moles d’électrons par mole de $\mathrm{H_2}$ :

  $$
  n(\mathrm{H_2}) = \frac{n(\mathrm{e^-})}{2} \approx 3,7 \times 10^{-2}\ \text{mol}, \qquad V(\mathrm{H_2}) = n\,V_\mathrm{m} \approx 3,74 \times 10^{-2} \times 24 \approx 0,90\ \text{L}
  $$

  > **4. Démarche.** On ajuste la demi-équation du couple $\couple{O_2}{H_2O}$ (oxygène avec l’eau, hydrogène avec $\mathrm{H^+}$, charges avec les électrons).

  $$
  2\,\mathrm{H_2O} = \mathrm{O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-}
  $$

  Il se libère $4$ moles d’électrons par mole de $\mathrm{O_2}$ :

  $$
  n(\mathrm{O_2}) = \frac{n(\mathrm{e^-})}{4} \approx 1,9 \times 10^{-2}\ \text{mol}, \qquad V(\mathrm{O_2}) \approx 1,87 \times 10^{-2} \times 24 \approx 0,45\ \text{L}
  $$

  On obtient deux fois moins de dioxygène que de dihydrogène, comme le prévoit la formule de l’eau $\mathrm{H_2O}$.

  > **5. Démarche.** $\mathcal{E} = U\,I\,\Delta t$.

  $$
  \mathcal{E}_\text{électrique} = 2,5 \times 2,0 \times 3\,600 = 1,8 \times 10^{4}\ \text{J}
  $$

  > **6. Démarche.** On multiplie la quantité de dihydrogène par l’énergie libérée par mole, puis on compare à l’énergie dépensée.

  $$
  \mathcal{E}_\text{chimique} = 3,74 \times 10^{-2} \times 286 \times 10^{3} \approx 1,07 \times 10^{4}\ \text{J}, \qquad \eta = \frac{1,07 \times 10^{4}}{1,8 \times 10^{4}} \approx 0,59
  $$

  Seuls $59$ % environ de l’énergie électrique sont stockés sous forme chimique.

  > **7. Démarche.** On exprime l’énergie chimique et l’énergie électrique en fonction de $Q$, puis on simplifie.

  $n(\mathrm{H_2}) = \dfrac{Q}{2\,N_\mathrm{A}\,e}$ et $\mathcal{E}_\text{électrique} = U\,Q$, donc

  $$
  \eta = \frac{286 \times 10^{3} \times Q}{2\,N_\mathrm{A}\,e \times U\,Q} = \frac{286 \times 10^{3}}{2 \times 6,02 \times 10^{23} \times 1,6 \times 10^{-19} \times U} \approx \frac{1,48}{U}
  $$

  Le rendement ne dépend que de la tension de fonctionnement : il faudrait faire fonctionner l’électrolyseur sous une tension plus proche de $1,48$ V (meilleures électrodes, solution plus conductrice, électrodes plus rapprochées).

  > **8. Démarche.** On cherche où passe l’énergie électrique qui ne sert pas à la réaction.

  Elle est dissipée sous forme **thermique**, en grande partie par effet Joule dans la solution et les électrodes : l’électrolyseur chauffe.

  **À retenir.** La charge $Q = I\,\Delta t$ relie l’électricité à la chimie : divisée par $N_\mathrm{A}\,e$, elle donne la quantité d’électrons échangés, et les demi-équations donnent les quantités de produits. Le rendement compare l’énergie stockée à l’énergie électrique $U\,I\,\Delta t$ dépensée.
---
