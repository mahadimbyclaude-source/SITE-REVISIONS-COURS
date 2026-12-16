---
titre: Le méthane dans un cube
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - lewis-et-geometrie
  - Produit scalaire (Première)
ordre: 2
enonce: |
  Le cours affirme que les quatre liaisons du méthane $\mathrm{CH_4}$ forment entre elles des angles de $109,5°$. D’où vient cette valeur ? Et comment savait-on, avant de pouvoir « voir » les molécules, qu’elles n’étaient pas planes ?

  Données : longueur de la liaison $\mathrm{C{-}H}$ dans le méthane : $109$ pm ; électronégativités : $\mathrm{H}$ : $2,20$ ; $\mathrm{C}$ : $2,55$ ; $\mathrm{Cl}$ : $3,16$.

  **Partie A. Pourquoi pas une molécule plane ?**

  Au XIXᵉ siècle, on hésitait entre deux modèles pour le méthane : un carré plan, le carbone au centre et les hydrogènes aux sommets, ou un tétraèdre.

  1. Dans le modèle du carré plan, dessiner toutes les molécules différentes de formule $\mathrm{CH_2Cl_2}$ (dichlorométhane) que l’on pourrait obtenir. Combien y en a-t-il ?
  2. Dans le modèle du tétraèdre, montrer qu’il n’existe qu’un seul dichlorométhane.
  3. Les chimistes n’ont jamais réussi à préparer deux dichlorométhanes différents. Quel modèle cela favorise-t-il ?

  **Partie B. L’angle de $109,5°$**

  On place le carbone au centre $O$ d’un cube, dans un repère orthonormé où les sommets du cube ont pour coordonnées $(\pm 1\,;\,\pm 1\,;\,\pm 1)$. Les quatre hydrogènes occupent quatre sommets non voisins : $H_1(1\,;\,1\,;\,1)$, $H_2(1\,;\,-1\,;\,-1)$, $H_3(-1\,;\,1\,;\,-1)$ et $H_4(-1\,;\,-1\,;\,1)$.

  4. Vérifier que les quatre distances $OH_i$ sont égales, ainsi que les six distances $H_iH_j$. Pourquoi les doublets liants doivent-ils occuper une telle disposition ?
  5. À l’aide du produit scalaire $\overrightarrow{OH_1} \cdot \overrightarrow{OH_2}$, montrer que l’angle $\theta = \widehat{H_1OH_2}$ vérifie $\cos\theta = -\dfrac{1}{3}$. En déduire une valeur approchée de $\theta$.
  6. Calculer, à l’échelle réelle, la distance entre deux atomes d’hydrogène du méthane.

  **Partie C. Polarité des chlorométhanes**

  On considère que la liaison $\mathrm{C{-}H}$ est très peu polarisée, et on représente chaque liaison $\mathrm{C{-}Cl}$ par un vecteur de même longueur, dirigé du carbone vers le chlore, qui indique de quel côté se trouve la charge partielle négative.

  7. Calculer $\overrightarrow{OH_1} + \overrightarrow{OH_2} + \overrightarrow{OH_3} + \overrightarrow{OH_4}$. En déduire que le tétrachlorométhane $\mathrm{CCl_4}$ est apolaire, bien que ses liaisons soient polarisées.
  8. En remplaçant un, deux ou trois hydrogènes du méthane par du chlore, montrer que $\mathrm{CH_3Cl}$, $\mathrm{CH_2Cl_2}$ et $\mathrm{CHCl_3}$ sont polaires. Dans ce modèle, lequel des trois est le plus polaire ?
indices:
  - |
    Piste générale : dans un carré, deux sommets peuvent être voisins (côté) ou opposés (diagonale). Dans un tétraèdre régulier, deux sommets quelconques sont toujours reliés par une arête. Pour un angle, $\overrightarrow{u} \cdot \overrightarrow{v} = \lVert \overrightarrow{u} \rVert \times \lVert \overrightarrow{v} \rVert \times \cos\theta$.
  - |
    Plus précis : $\overrightarrow{OH_1} \cdot \overrightarrow{OH_2} = 1 - 1 - 1 = -1$ et $OH_1^2 = OH_2^2 = 3$. La distance $\mathrm{H{-}H}$ est la diagonale d’une face du cube, et la liaison $\mathrm{C{-}H}$ une demi-diagonale du cube. Pour la partie C, la molécule est polaire si la somme des vecteurs « $\mathrm{C{-}Cl}$ » n’est pas nulle.
correction: |
  > **1. Démarche.** On cherche les positions relatives possibles de deux sommets d’un carré.

  Dans un carré, deux atomes de chlore peuvent occuper deux sommets **voisins** (sur un même côté) ou deux sommets **opposés** (sur une diagonale). Ces deux molécules sont différentes : la distance entre les deux chlores n’est pas la même. Le modèle plan prévoit **deux** dichlorométhanes.

  > **2. Démarche.** On regarde si deux sommets d’un tétraèdre peuvent occuper des positions relatives différentes.

  Dans un tétraèdre régulier, chaque sommet est relié aux trois autres par des arêtes de même longueur : deux sommets quelconques sont toujours dans la même position relative. Quels que soient les deux hydrogènes remplacés par du chlore, on obtient la même molécule (on passe de l’une à l’autre par une rotation). Il n’existe qu’un seul dichlorométhane.

  > **3. Démarche.** On confronte les prévisions des deux modèles à l’expérience.

  Un seul dichlorométhane existe : c’est la prévision du modèle tétraédrique. Le modèle plan est réfuté. C’est l’un des arguments utilisés par van ’t Hoff et Le Bel en 1874.

  > **4. Démarche.** On calcule les distances avec les coordonnées : $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.

  $OH_i = \sqrt{1 + 1 + 1} = \sqrt{3}$ pour les quatre hydrogènes. Pour deux hydrogènes, deux coordonnées diffèrent de $2$ et une est égale : par exemple $H_1H_2 = \sqrt{0 + 4 + 4} = 2\sqrt{2}$, et il en est de même pour les six paires. Les quatre doublets liants, qui se repoussent, s’éloignent le plus possible les uns des autres : ils se placent de façon que toutes les distances entre eux soient égales, ce que réalise le tétraèdre régulier.

  > **5. Démarche.** On calcule le produit scalaire de deux façons : avec les coordonnées, puis avec les normes et l’angle.

  $$
  \overrightarrow{OH_1} \cdot \overrightarrow{OH_2} = 1 \times 1 + 1 \times (-1) + 1 \times (-1) = -1 \qquad \text{et} \qquad \overrightarrow{OH_1} \cdot \overrightarrow{OH_2} = \sqrt{3} \times \sqrt{3} \times \cos\theta = 3\cos\theta.
  $$

  Donc $\cos\theta = -\dfrac{1}{3}$, et $\theta \approx 109,47°$ : on retrouve la valeur du cours.

  > **6. Démarche.** Dans le repère, $OH = \sqrt{3}$ et $HH = 2\sqrt{2}$ ; le rapport $\dfrac{HH}{OH}$ ne dépend pas de l’échelle.

  $$
  d(\mathrm{H}, \mathrm{H}) = 109 \times \frac{2\sqrt{2}}{\sqrt{3}} \approx 109 \times 1,633 \approx 178\ \text{pm}.
  $$

  > **7. Démarche.** On additionne les coordonnées des quatre vecteurs ; si la somme est nulle, les effets des quatre liaisons se compensent.

  $$
  \overrightarrow{OH_1} + \overrightarrow{OH_2} + \overrightarrow{OH_3} + \overrightarrow{OH_4} = (1 + 1 - 1 - 1\,;\,1 - 1 + 1 - 1\,;\,1 - 1 - 1 + 1) = (0\,;\,0\,;\,0).
  $$

  Dans $\mathrm{CCl_4}$, les quatre liaisons $\mathrm{C{-}Cl}$ sont polarisées ($\Delta\chi = 0,61$), mais leurs vecteurs ont une somme nulle : le centre des charges partielles négatives (portées par les chlores) coïncide avec celui des charges positives (sur le carbone). La molécule est apolaire.

  > **8. Démarche.** On fait la somme des vecteurs correspondant aux seules liaisons $\mathrm{C{-}Cl}$, et on compare les normes.

  On prend des vecteurs de norme $\sqrt{3}$, comme les $\overrightarrow{OH_i}$.

  - $\mathrm{CH_3Cl}$ : un seul vecteur, $\overrightarrow{OH_1}$, de norme $\sqrt{3} \approx 1,73$ : non nul, la molécule est polaire.
  - $\mathrm{CH_2Cl_2}$ : $\overrightarrow{OH_1} + \overrightarrow{OH_2} = (2\,;\,0\,;\,0)$, de norme $2$ : polaire.
  - $\mathrm{CHCl_3}$ : $\overrightarrow{OH_1} + \overrightarrow{OH_2} + \overrightarrow{OH_3} = -\overrightarrow{OH_4}$ d’après la question 7, de norme $\sqrt{3}$ : polaire.

  Dans ce modèle, le dichlorométhane est le plus polaire. (En réalité, la faible polarisation des liaisons $\mathrm{C{-}H}$ et la déformation des angles modifient ce classement : le modèle reste qualitatif.)

  **À retenir.** La géométrie tétraédrique est celle qui écarte le plus possible quatre groupes de doublets ; l’angle de $109,5°$ vérifie $\cos\theta = -\dfrac{1}{3}$. Une molécule dont les liaisons sont polarisées est apolaire si la somme des « vecteurs liaisons » est nulle, ce qui dépend de sa géométrie.
---
