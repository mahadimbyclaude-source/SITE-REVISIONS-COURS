---
titre: L’alcootest chimique
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - oxydo-reduction
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 3

enonce: |
  Les alcootests jetables contiennent des cristaux orangés imprégnés d’ions dichromate $\mathrm{Cr_2O_7^{2-}}$ en milieu acide. L’éthanol $\mathrm{C_2H_6O}$ de l’air expiré les réduit en ions chrome(III) $\mathrm{Cr^{3+}}$, verts ; l’éthanol est oxydé en acide éthanoïque $\mathrm{C_2H_4O_2}$.

  Données :
  - couples : $\couple{Cr_2O_7^{2-}}{Cr^{3+}}$ et $\couple{C_2H_4O_2}{C_2H_6O}$ ;
  - $M(\mathrm{C_2H_6O}) = 46,0$ g·mol⁻¹ ;
  - en France, la limite légale pour un conducteur est de $0,25$ mg d’éthanol par litre d’air expiré.

  **Partie A. La réaction**

  1. Écrire la demi-équation du couple de l’ion dichromate.
  2. Écrire la demi-équation du couple acide éthanoïque/éthanol.
  3. En déduire l’équation de la réaction qui se produit dans l’alcootest.
  4. Comment le changement de couleur permet-il de détecter l’alcool ?

  **Partie B. Exploiter le test**

  Le conducteur souffle $1,0$ L d’air dans le tube.

  5. Quelle quantité d’éthanol contient ce litre d’air si le conducteur est exactement à la limite légale ?
  6. Quelle quantité d’ions dichromate est alors réduite ?
  7. Le tube contient $1,0 \times 10^{-5}$ mol d’ions dichromate, et toute la longueur du tube est devenue verte. Que peut-on dire de la quantité d’éthanol soufflée ? Le conducteur est-il en infraction ?

indices:
  - |
    Pour l’éthanol : ajuste le carbone (déjà fait), l’oxygène avec une molécule d’eau, l’hydrogène avec des $\mathrm{H^+}$. Tu dois trouver $4$ électrons.
  - |
    Le dichromate échange $6$ électrons, l’éthanol $4$ : multiplie par $2$ et par $3$ pour échanger $12$ électrons. Dans l’équation, $2$ ions dichromate réagissent avec $3$ molécules d’éthanol.

correction: |
  > **1. Démarche.** Deux atomes de chrome à droite, $7\,\mathrm{H_2O}$ pour l’oxygène, $14\,\mathrm{H^+}$ pour l’hydrogène, puis les électrons.

  $$
  \mathrm{Cr_2O_7^{2-}} + 14\,\mathrm{H^+} + 6\,\mathrm{e^-} = 2\,\mathrm{Cr^{3+}} + 7\,\mathrm{H_2O}
  $$

  > **2. Démarche.** L’oxydant est l’acide éthanoïque (plus riche en oxygène, moins riche en hydrogène). Carbone ajusté ; un $\mathrm{H_2O}$ à droite pour l’oxygène ; il y a alors $8$ H à droite contre $4$ à gauche, donc $4\,\mathrm{H^+}$ à gauche ; charges : $+4$ à gauche, il faut $4$ électrons.

  $$
  \mathrm{C_2H_4O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-} = \mathrm{C_2H_6O} + \mathrm{H_2O}
  $$

  > **3. Démarche.** Le dichromate est réduit, l’éthanol est oxydé. On échange $12$ électrons, on additionne, puis on simplifie $\mathrm{H^+}$ et $\mathrm{H_2O}$.

  $$
  \begin{aligned}
  \mathrm{Cr_2O_7^{2-}} + 14\,\mathrm{H^+} + 6\,\mathrm{e^-} &\to 2\,\mathrm{Cr^{3+}} + 7\,\mathrm{H_2O} \qquad (\times 2) \\
  \mathrm{C_2H_6O} + \mathrm{H_2O} &\to \mathrm{C_2H_4O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-} \qquad (\times 3)
  \end{aligned}
  $$

  La somme contient $28\,\mathrm{H^+}$ à gauche et $12$ à droite, $3\,\mathrm{H_2O}$ à gauche et $14$ à droite :

  $$
  2\,\mathrm{Cr_2O_7^{2-}} + 3\,\mathrm{C_2H_6O} + 16\,\mathrm{H^+} \to 4\,\mathrm{Cr^{3+}} + 3\,\mathrm{C_2H_4O_2} + 11\,\mathrm{H_2O}
  $$

  Vérification : $4$ Cr ; O : $14 + 3 = 17$ et $6 + 11 = 17$ ; H : $18 + 16 = 34$ et $12 + 22 = 34$ ; charges : $-4 + 16 = +12$ et $4 \times 3 = +12$.

  > **4. Démarche.** On associe chaque couleur à une espèce.

  Les ions dichromate sont orangés, les ions $\mathrm{Cr^{3+}}$ sont verts. Si l’air contient de l’éthanol, une partie des cristaux vire au vert ; plus il y a d’éthanol, plus la zone verte est longue.

  > **5. Démarche.** On convertit la masse limite en grammes, puis en quantité de matière.

  $$
  n(\mathrm{C_2H_6O}) = \frac{0,25 \times 10^{-3}}{46,0} \approx 5,4 \times 10^{-6}\ \text{mol}.
  $$

  > **6. Démarche.** D’après l’équation, $2$ ions dichromate réagissent avec $3$ molécules d’éthanol : $\dfrac{n(\mathrm{Cr_2O_7^{2-}})}{2} = \dfrac{n(\mathrm{C_2H_6O})}{3}$.

  $$
  n(\mathrm{Cr_2O_7^{2-}}) = \frac{2}{3} \times 5,4 \times 10^{-6} \approx 3,6 \times 10^{-6}\ \text{mol}.
  $$

  > **7. Démarche.** Si tout le dichromate a réagi, c’est qu’il était limitant : l’éthanol était au moins en proportion stœchiométrique.

  Tout le dichromate a été réduit, donc l’éthanol soufflé vaut au moins :

  $$
  n(\mathrm{C_2H_6O}) \geqslant \frac{3}{2} \times 1,0 \times 10^{-5} = 1,5 \times 10^{-5}\ \text{mol}
  \qquad
  m \geqslant 1,5 \times 10^{-5} \times 46,0 \approx 6,9 \times 10^{-4}\ \text{g} = 0,69\ \text{mg}.
  $$

  Le litre d’air contenait au moins $0,69$ mg d’éthanol, soit près de trois fois la limite légale : le conducteur est en infraction.

  **À retenir.** Pour une réaction d’oxydo-réduction compliquée, la méthode reste la même ; les coefficients de l’équation finale servent ensuite à relier les quantités de matière, comme dans tout bilan.
---
