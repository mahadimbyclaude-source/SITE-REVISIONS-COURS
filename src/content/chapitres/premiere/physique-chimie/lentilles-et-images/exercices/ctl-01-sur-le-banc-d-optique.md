---
titre: Une séance au banc d’optique
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - lentilles-et-images
ordre: 1

enonce: |
  En travaux pratiques, un élève place sur un banc d’optique un objet lumineux en forme de lettre « F », de $2,0$ cm de haut, puis une lentille convergente de distance focale inconnue, $30$ cm après l’objet. Il obtient une image nette sur un écran placé $60$ cm après la lentille.

  1. Faire un schéma de la situation en indiquant le sens de propagation de la lumière, puis donner $\overline{OA}$ et $\overline{OA'}$.
  2. Calculer la distance focale de la lentille, puis sa vergence.
  3. Calculer le grandissement. Décrire l’image observée sur l’écran (taille, sens).
  4. L’élève rapproche l’objet : il le place $25$ cm avant la lentille. Où doit-il placer l’écran ? Quelle est alors la taille de l’image ?
  5. Il place enfin l’objet $15$ cm avant la lentille. Il a beau déplacer l’écran, il n’obtient jamais d’image. Expliquer pourquoi par le calcul, puis dire comment il pourrait quand même observer une image.

indices:
  - |
    L’objet est avant la lentille : $\overline{OA} = -30$ cm ; l’écran est après : $\overline{OA'} = +60$ cm. La relation de conjugaison donne $\dfrac{1}{f'} = \dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$.
  - |
    Question 5 : calcule $\overline{OA'}$. S’il est négatif, l’image est du même côté que l’objet : elle est virtuelle. On l’observe en regardant à travers la lentille, comme avec une loupe.

correction: |
  > **1. Démarche.** On oriente l’axe dans le sens de la lumière (de l’objet vers l’écran) ; les points situés avant la lentille ont une mesure algébrique négative.

  Objet, puis lentille, puis écran, de gauche à droite. $\overline{OA} = -30$ cm et $\overline{OA'} = +60$ cm.

  > **2. Démarche.** On isole $\dfrac{1}{f'}$ dans la relation de conjugaison, puis on calcule la vergence avec $f'$ en mètres.

  $$
  \frac{1}{f'} = \frac{1}{60} - \frac{1}{-30} = \frac{1 + 2}{60} = \frac{1}{20}, \qquad f' = 20\ \text{cm} = 0,20\ \text{m}.
  $$

  $C = \dfrac{1}{0,20} = 5,0\ \delta$.

  > **3. Démarche.** Grandissement, puis taille et sens de l’image.

  $\gamma = \dfrac{60}{-30} = -2,0$ : l’image est renversée et deux fois plus grande ; elle mesure $4,0$ cm. Sur l’écran, le « F » apparaît à l’envers (et inversé gauche-droite).

  > **4. Démarche.** On calcule la nouvelle position de l’image avec $\overline{OA} = -25$ cm, puis le grandissement.

  $$
  \frac{1}{\overline{OA'}} = \frac{1}{20} - \frac{1}{25} = \frac{5 - 4}{100} = \frac{1}{100}, \qquad \overline{OA'} = 100\ \text{cm}.
  $$

  Il faut placer l’écran à $1,0$ m de la lentille. $\gamma = \dfrac{100}{-25} = -4,0$ : l’image mesure $8,0$ cm.

  > **5. Démarche.** On calcule $\overline{OA'}$ avec $\overline{OA} = -15$ cm et on interprète son signe.

  $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} - \dfrac{1}{15} = \dfrac{3 - 4}{60} = -\dfrac{1}{60}$, donc $\overline{OA'} = -60$ cm.

  L’image est du côté de l’objet : elle est **virtuelle**. Les rayons divergent après la lentille et ne se croisent nulle part : aucun écran ne peut recueillir l’image. L’objet est entre le foyer objet ($20$ cm) et la lentille. Pour voir l’image, il faut regarder à travers la lentille, du côté opposé à l’objet : elle sert alors de loupe ($\gamma = \dfrac{-60}{-15} = 4,0$, image droite et quatre fois plus grande).

  **À retenir.** Au banc d’optique, une image n’apparaît sur un écran que si elle est réelle, c’est-à-dire si l’objet est au-delà du foyer objet. La relation de conjugaison permet de mesurer $f'$ et de prévoir la position de l’écran.
---
