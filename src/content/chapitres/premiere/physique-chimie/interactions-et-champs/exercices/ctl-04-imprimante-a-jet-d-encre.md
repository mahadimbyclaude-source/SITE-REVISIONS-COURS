---
titre: L’imprimante à jet d’encre
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - interactions-et-champs
ordre: 4

enonce: |
  Dans une imprimante industrielle à jet d’encre continu, une buse émet des gouttes d’encre qui tombent verticalement. Certaines gouttes reçoivent une charge électrique négative, puis passent entre deux plaques verticales qui forment un condensateur plan : elles sont déviées vers le papier. Les gouttes non chargées ne sont pas déviées et sont récupérées dans une gouttière.

  Données : masse d’une goutte : $m = 1,0 \times 10^{-10}$ kg ; charge d’une goutte chargée : $q = -2,0 \times 10^{-13}$ C ; distance entre les plaques : $d = 2,0$ mm ; tension : $U = 2,0$ kV ; $e = 1,6 \times 10^{-19}$ C ; $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $g = 9,81$ N·kg⁻¹.

  **Partie A. La charge des gouttes**

  1. Combien d’électrons en excès une goutte chargée porte-t-elle ?

  **Partie B. La déviation**

  2. Calculer la valeur du champ électrostatique entre les plaques.
  3. Le papier se trouve du côté de la plaque de gauche. Quelle plaque doit être reliée à la borne positive pour que les gouttes chargées soient déviées vers le papier ? Justifier par un schéma montrant le champ et la force.
  4. Calculer la valeur de la force électrostatique subie par une goutte chargée.
  5. Calculer le poids d’une goutte. Comparer les deux forces. Pourquoi les gouttes non chargées continuent-elles tout droit ?
  6. Comment l’imprimante peut-elle envoyer des gouttes à des endroits différents de la feuille ?

  **Partie C. L’interaction entre deux gouttes**

  7. Deux gouttes chargées successives sont distantes de $0,10$ mm. Calculer la valeur de la force électrostatique qu’elles exercent l’une sur l’autre. Est-elle attractive ou répulsive ?
  8. Comparer cette force à la force due au condensateur. Pourquoi les fabricants intercalent-ils souvent des gouttes non chargées entre deux gouttes chargées ?

indices:
  - |
    $N = \dfrac{|q|}{e}$ ; $E = \dfrac{U}{d}$ avec $d$ en mètres.
  - |
    Une charge négative subit une force de sens opposé au champ ; le champ va de la plaque positive vers la plaque négative.
  - |
    Deux gouttes de même charge se repoussent : $F = k\,\dfrac{q^2}{r^2}$.

correction: |
  > **1. Démarche.** On divise la valeur absolue de la charge par la charge élémentaire.

  $$
  N = \frac{|q|}{e} = \frac{2,0 \times 10^{-13}}{1,6 \times 10^{-19}} \approx 1,3 \times 10^{6}\ \text{électrons}
  $$

  > **2. Démarche.** On applique $E = \dfrac{U}{d}$ en unités du système international.

  $$
  E = \frac{2,0 \times 10^{3}}{2,0 \times 10^{-3}} = 1,0 \times 10^{6}\ \text{V·m}^{-1}
  $$

  > **3. Démarche.** On veut une force vers la gauche ; la charge étant négative, le champ doit être dirigé vers la droite ; il va de la plaque positive vers la plaque négative.

  La force doit être horizontale, dirigée vers la gauche (vers le papier). La goutte étant négative, le champ est de sens opposé : horizontal, vers la droite. Le champ allant de la plaque positive vers la plaque négative, la plaque de **gauche** doit être positive. C’est cohérent : la goutte négative est attirée par la plaque positive.

  > **4. Démarche.** On applique $F = |q|\,E$.

  $$
  F = |q|\,E = 2,0 \times 10^{-13} \times 1,0 \times 10^{6} = 2,0 \times 10^{-7}\ \text{N}
  $$

  > **5. Démarche.** On calcule $P = mg$, puis le quotient des deux forces.

  $P = 1,0 \times 10^{-10} \times 9,81 \approx 9,8 \times 10^{-10}$ N, et $\dfrac{F}{P} \approx \dfrac{2,0 \times 10^{-7}}{9,8 \times 10^{-10}} \approx 200$.

  La force électrostatique est environ $200$ fois plus grande que le poids : elle dévie nettement la goutte horizontalement. Une goutte non chargée ne subit aucune force électrostatique ; seul son poids, vertical, agit (en négligeant l’air) : elle continue tout droit vers la gouttière.

  > **6. Démarche.** La force est proportionnelle à la charge : on peut jouer sur la charge de chaque goutte.

  En donnant à chaque goutte une charge différente, l’imprimante modifie la force électrostatique, donc la déviation : plus une goutte est chargée, plus elle est déviée et plus elle atterrit loin sur la feuille.

  > **7. Démarche.** On applique la loi de Coulomb entre deux gouttes de même charge, avec $r = 0,10$ mm $= 1,0 \times 10^{-4}$ m.

  $$
  F_{\text{gouttes}} = k\,\frac{q^2}{r^2} = 9,0 \times 10^{9} \times \frac{(2,0 \times 10^{-13})^2}{(1,0 \times 10^{-4})^2} = 9,0 \times 10^{9} \times \frac{4,0 \times 10^{-26}}{1,0 \times 10^{-8}} = 3,6 \times 10^{-8}\ \text{N}
  $$

  Les deux gouttes ont des charges de même signe : la force est **répulsive**.

  > **8. Démarche.** On calcule le quotient de cette force par la force due au condensateur.

  $\dfrac{3,6 \times 10^{-8}}{2,0 \times 10^{-7}} = 0,18$ : la répulsion entre gouttes vaut environ $18$ % de la force de déviation. Elle n’est pas négligeable et perturberait la trajectoire des gouttes, donc la précision de l’impression. En intercalant des gouttes non chargées, on double la distance entre gouttes chargées, ce qui divise cette répulsion par $4$.

  **À retenir.** Dans un champ uniforme, une charge subit une force $\vec{F} = q\,\vec{E}$, opposée au champ si $q < 0$. Il faut toujours comparer les forces en présence (poids, forces entre charges voisines) avant d’en négliger une.
---
