---
titre: Protéger une coque de bateau
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - oxydo-reduction
  - quantite-de-matiere
ordre: 5

enonce: |
  La coque en acier d’un bateau est attaquée par le dioxygène dissous dans l’eau de mer : c’est la corrosion. Pour la protéger, on fixe sur la coque des blocs de zinc, appelés « anodes sacrificielles ». On modélise l’eau de mer par un milieu légèrement acide.

  Données :
  - couples : $\couple{Fe^{2+}}{Fe}$, $\couple{Zn^{2+}}{Zn}$, $\couple{O_2}{H_2O}$ ;
  - le zinc est un réducteur plus fort que le fer, et le fer est un réducteur plus fort que le cuivre : quand deux métaux sont en contact, c’est le meilleur réducteur qui est oxydé ;
  - $M(\mathrm{Zn}) = 65,4$ g·mol⁻¹ ; $M(\mathrm{Fe}) = 55,8$ g·mol⁻¹.

  **Partie A. La corrosion du fer**

  1. Écrire les demi-équations des trois couples (milieu acide pour le dioxygène).
  2. Écrire l’équation de l’oxydation du fer par le dioxygène. Préciser l’oxydant et le réducteur.

  **Partie B. Le rôle du zinc**

  3. En présence de zinc, c’est le zinc qui est oxydé. Écrire l’équation de la réaction correspondante.
  4. Le zinc peut aussi réagir avec les ions $\mathrm{Fe^{2+}}$ déjà formés. Écrire l’équation. Que devient le fer ?
  5. Pourquoi parle-t-on d’anode « sacrificielle » ? Pourquoi ne pourrait-on pas utiliser un bloc de cuivre ?

  **Partie C. Durée de vie d’une anode**

  Un bloc de zinc de $5,0$ kg est entièrement consommé en deux ans.

  6. Calculer la quantité de zinc oxydée, puis la quantité d’électrons cédés.
  7. Quelle masse de fer de la coque ce bloc a-t-il protégée de la corrosion, en considérant que chaque électron cédé par le zinc l’aurait été, sinon, par le fer ?

indices:
  - |
    $\mathrm{O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-} = 2\,\mathrm{H_2O}$ : il faut deux atomes de fer (ou de zinc) pour fournir les $4$ électrons.
  - |
    Le fer et le zinc cèdent chacun $2$ électrons par atome : le même nombre d’électrons correspond au même nombre d’atomes, donc $n(\mathrm{Fe})_\text{protégé} = n(\mathrm{Zn})$.

correction: |
  > **1. Démarche.** Métaux : on égalise les charges avec des électrons. Dioxygène : méthode en milieu acide.

  $$
  \mathrm{Fe^{2+}} + 2\,\mathrm{e^-} = \mathrm{Fe}
  \qquad
  \mathrm{Zn^{2+}} + 2\,\mathrm{e^-} = \mathrm{Zn}
  \qquad
  \mathrm{O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-} = 2\,\mathrm{H_2O}
  $$

  > **2. Démarche.** Le fer est oxydé, le dioxygène est réduit ; on échange $4$ électrons.

  $$
  2\,\mathrm{Fe} + \mathrm{O_2} + 4\,\mathrm{H^+} \to 2\,\mathrm{Fe^{2+}} + 2\,\mathrm{H_2O}
  $$

  L’oxydant est le dioxygène $\mathrm{O_2}$, le réducteur est le fer $\mathrm{Fe}$.

  > **3. Démarche.** Même raisonnement en remplaçant le fer par le zinc.

  $$
  2\,\mathrm{Zn} + \mathrm{O_2} + 4\,\mathrm{H^+} \to 2\,\mathrm{Zn^{2+}} + 2\,\mathrm{H_2O}
  $$

  > **4. Démarche.** Le zinc est le réducteur, l’ion $\mathrm{Fe^{2+}}$ l’oxydant ; chacun échange $2$ électrons.

  $$
  \mathrm{Zn} + \mathrm{Fe^{2+}} \to \mathrm{Zn^{2+}} + \mathrm{Fe}
  $$

  Les ions $\mathrm{Fe^{2+}}$ sont réduits : le fer est reformé.

  > **5. Démarche.** On utilise la donnée sur le classement des réducteurs.

  Le zinc, meilleur réducteur que le fer, est oxydé à sa place : il se « sacrifie » et disparaît peu à peu, tandis que la coque est préservée. Le cuivre est un réducteur moins fort que le fer : en contact avec la coque, c’est le fer qui serait oxydé, et la corrosion de la coque serait même accélérée.

  > **6. Démarche.** On convertit la masse en quantité de matière ; chaque atome de zinc cède $2$ électrons.

  $$
  n(\mathrm{Zn}) = \frac{5\,000}{65,4} \approx 76\ \text{mol}
  \qquad
  n(\mathrm{e^-}) = 2 \times 76 \approx 1,5 \times 10^{2}\ \text{mol}.
  $$

  > **7. Démarche.** Ces électrons auraient été cédés par le fer, à raison de $2$ par atome : $n(\mathrm{Fe}) = n(\mathrm{Zn})$.

  $$
  m(\mathrm{Fe}) = 76 \times 55,8 \approx 4,3 \times 10^{3}\ \text{g} = 4,3\ \text{kg}.
  $$

  Le bloc a évité la disparition d’environ $4,3$ kg d’acier en deux ans ; il faut le remplacer régulièrement.

  **À retenir.** Quand plusieurs réducteurs sont en présence d’un oxydant, c’est le plus fort qui réagit : on protège un métal en le reliant à un métal plus réducteur, qui est oxydé à sa place.
---
