---
titre: L’éclairage au sodium
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - lumiere-ondes-et-photons
  - couleurs-et-vision
ordre: 5

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J. Niveaux d’énergie du sodium : $E_0 = -5,14$ eV (état fondamental), $E_1 = -3,03$ eV, $E_2 = -1,94$ eV.

  Les lampes à vapeur de sodium à basse pression, longtemps utilisées pour l’éclairage des routes, émettent presque uniquement une lumière jaune orangé de longueur d’onde dans le vide $589$ nm.

  1. Quel type de spectre une telle lampe produit-elle ? Le décrire.
  2. Calculer la fréquence de la radiation émise, puis l’énergie d’un photon en joules et en électronvolts.
  3. Montrer que cette émission correspond à une transition entre deux niveaux du sodium, que l’on précisera.
  4. Une lampe consomme une puissance électrique de $90$ W ; $30$ % de cette puissance est émise sous forme de lumière à $589$ nm. Calculer la puissance lumineuse émise et le nombre de photons émis par seconde.
  5. Sous cet éclairage, de quelle couleur apparaissent une feuille blanche, un citron jaune et une voiture bleue ? Pourquoi a-t-on remplacé ces lampes par des LED blanches ?
  6. On place une flamme contenant de la vapeur de sodium devant une lampe à vapeur de sodium : la flamme projette une ombre sombre sur un écran. Éclairée par une lampe à lumière blanche, elle ne projette presque pas d’ombre. Expliquer.
  7. La même flamme est éclairée par un laser rouge de longueur d’onde $650$ nm. Projette-t-elle une ombre ?

indices:
  - |
    $\nu = \dfrac{c}{\lambda}$ et $E = h\,\nu$.
  - |
    Un objet ne peut renvoyer que la lumière qu’il reçoit.
  - |
    Les atomes de sodium dans l’état fondamental absorbent les photons dont l’énergie vaut exactement $E_1 - E_0$ ou $E_2 - E_0$.

correction: |
  > **Démarche générale.** La lampe émet les photons d’une seule transition du sodium. On en déduit leur énergie et leur nombre, puis on explique, avec la vision des couleurs et l’absorption, ce que l’on observe sous cet éclairage.

  > **1. Démarche.** La lampe contient un gaz à basse pression excité.

  C’est un **spectre de raies d’émission** : sur fond noir, une seule raie jaune orangé à $589$ nm (en fait un doublet très serré).

  > **2. Démarche.** $\nu = \dfrac{c}{\lambda}$, puis $E = h\,\nu$ et conversion.

  $$
  \nu = \frac{3,00 \times 10^{8}}{589 \times 10^{-9}} \approx 5,09 \times 10^{14}\ \text{Hz}
  $$

  $$
  E = 6,63 \times 10^{-34} \times 5,09 \times 10^{14} \approx 3,37 \times 10^{-19}\ \text{J}, \qquad E = \frac{3,37 \times 10^{-19}}{1,60 \times 10^{-19}} \approx 2,11\ \text{eV}
  $$

  > **3. Démarche.** On cherche deux niveaux dont l’écart vaut $2,11$ eV.

  $E_1 - E_0 = -3,03 - (-5,14) = 2,11$ eV : l’émission correspond à la désexcitation du niveau $E_1$ vers l’état fondamental $E_0$.

  > **4. Démarche.** $\mathcal{P}_\text{lum} = 0,30 \times \mathcal{P}_\text{élec}$, puis $N = \dfrac{\mathcal{P}_\text{lum}}{E}$.

  $$
  \mathcal{P}_\text{lum} = 0,30 \times 90 = 27\ \text{W}, \qquad N = \frac{27}{3,37 \times 10^{-19}} \approx 8,0 \times 10^{19}\ \text{photons par seconde}
  $$

  > **5. Démarche.** Un objet ne renvoie qu’une partie de la lumière qu’il reçoit ; ici, il ne reçoit que du jaune orangé.

  - La feuille blanche renvoie toute la lumière reçue : elle paraît jaune orangé.
  - Le citron jaune diffuse le jaune et l’orangé : il paraît jaune orangé, comme la feuille.
  - La voiture bleue absorbe le jaune orangé et ne diffuse que le bleu, absent de l’éclairage : elle paraît noire.

  Sous cet éclairage monochromatique, on ne distingue plus les couleurs : tout paraît jaune orangé, plus ou moins sombre. Les LED blanches, au spectre continu, permettent de voir les vraies couleurs.

  > **6. Démarche.** On se demande quels photons les atomes de sodium de la flamme peuvent absorber.

  Les photons de la lampe au sodium ont exactement l’énergie $E_1 - E_0$ : les atomes de sodium de la flamme les absorbent (puis les réémettent dans toutes les directions). Derrière la flamme, l’écran reçoit beaucoup moins de lumière : une ombre apparaît. En lumière blanche, la flamme n’absorbe que la radiation de $589$ nm, une part infime de toutes les radiations reçues : l’ombre est à peine visible.

  > **7. Démarche.** On calcule l’énergie des photons du laser et on la compare aux écarts $E_1 - E_0 = 2,11$ eV et $E_2 - E_0 = 3,20$ eV.

  $$
  E = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{650 \times 10^{-9}} \approx 3,06 \times 10^{-19}\ \text{J} \approx 1,91\ \text{eV}
  $$

  Cette énergie ne correspond à aucun écart entre l’état fondamental et un niveau supérieur : les photons ne sont pas absorbés et la flamme ne projette pas d’ombre.

  **À retenir.** Une lampe à vapeur métallique émet les raies de son élément. Les atomes du même élément, dans leur état fondamental, absorbent ces mêmes radiations et laissent passer celles qui ne correspondent à aucun écart entre leurs niveaux : c’est la base de l’identification des éléments par spectroscopie. La couleur perçue d’un objet dépend de la lumière qui l’éclaire.
---
