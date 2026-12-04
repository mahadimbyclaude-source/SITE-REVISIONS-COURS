---
titre: Le barrage
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - fluides-au-repos
ordre: 3

enonce: |
  Un barrage retient un lac de $40$ m de profondeur. Sa paroi verticale, côté lac, mesure $200$ m de large. L’air, de l’autre côté du barrage et à la surface du lac, est à la pression atmosphérique.

  Données : $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  **Partie A. La pression sur la paroi**

  1. Pourquoi peut-on ne pas tenir compte de la pression atmosphérique pour calculer les forces qui s’exercent sur le barrage ?
  2. Calculer la surpression due à l’eau, $\Delta P = P - P_\text{atm}$, à $10$, $20$, $30$ et $40$ m de profondeur. Comment varie-t-elle avec la profondeur ?
  3. Pourquoi les barrages-poids sont-ils beaucoup plus épais à la base qu’au sommet ?

  **Partie B. La vanne de vidange**

  Une vanne rectangulaire de $1,5$ m sur $2,0$ m, située au bas du barrage, a son centre à $35$ m de profondeur. On admet que la force pressante sur la vanne se calcule avec la pression en son centre.

  4. Calculer la valeur de la force pressante exercée par l’eau sur la vanne (surpression seulement). Préciser sa direction et son sens.
  5. Un autre lac, $10$ fois plus long mais de même profondeur, est retenu par un barrage identique. La force sur la vanne est-elle plus grande ? Justifier.

  **Partie C. La force sur tout le barrage**

  6. La surpression varie de $0$ à la surface jusqu’à sa valeur maximale au fond, de façon affine. On admet que la force pressante totale se calcule avec la moyenne de ces deux valeurs. Calculer l’aire de la paroi en contact avec l’eau, puis la valeur de la force pressante totale.

indices:
  - |
    La pression atmosphérique s’exerce des deux côtés du barrage : ses effets se compensent.
  - |
    $\Delta P = \rho\,g\,h$ ; $F = \Delta P \times S$.
  - |
    La pression ne dépend que de la profondeur, pas de la quantité d’eau.

correction: |
  > **1. Démarche.** On regarde ce qui presse chaque face du barrage.

  La pression atmosphérique s’exerce sur la surface du lac, donc s’ajoute à la pression de l’eau côté lac, mais elle s’exerce aussi sur la face aval du barrage. Ses effets se compensent : seule la surpression due à l’eau, $\Delta P = \rho\,g\,h$, crée une force résultante sur le barrage.

  > **2. Démarche.** On applique $\Delta P = \rho\,g\,h$ pour chaque profondeur.

  <div class="tableau-defilant">

  | Profondeur (m) | $10$ | $20$ | $30$ | $40$ |
  | --- | --- | --- | --- | --- |
  | $\Delta P$ ($10^{5}$ Pa) | $0,98$ | $1,96$ | $2,94$ | $3,92$ |

  </div>

  La surpression est proportionnelle à la profondeur : elle augmente d’environ $1$ bar tous les $10$ m.

  > **3. Démarche.** On relie l’épaisseur du barrage à la pression qu’il doit supporter à chaque hauteur.

  La pression est quatre fois plus grande au fond qu’à $10$ m de profondeur, et nulle (en surpression) en surface. Le bas du barrage subit des forces beaucoup plus grandes : il doit être plus épais et plus résistant. Le haut, peu sollicité, peut être mince.

  > **4. Démarche.** On calcule la surpression au centre de la vanne et l’aire de la vanne, puis $F = \Delta P \times S$.

  $\Delta P = 1,0 \times 10^{3} \times 9,81 \times 35 \approx 3,43 \times 10^{5}$ Pa et $S = 1,5 \times 2,0 = 3,0$ m².

  $$
  F = \Delta P \times S \approx 3,43 \times 10^{5} \times 3,0 \approx 1,0 \times 10^{6}\ \text{N}
  $$

  La force est horizontale, perpendiculaire à la vanne, dirigée du lac vers la vanne (vers l’aval). C’est l’équivalent du poids d’une masse de $100$ tonnes.

  > **5. Démarche.** On utilise le fait que la pression ne dépend que de la profondeur.

  Non : la pression au niveau de la vanne ne dépend que de la profondeur ($35$ m), pas de la longueur du lac ni de la quantité d’eau. La force sur la vanne est la même.

  > **6. Démarche.** On calcule la surpression moyenne sur la paroi, puis on la multiplie par l’aire mouillée.

  Surpression moyenne : $\dfrac{0 + 3,92 \times 10^{5}}{2} = 1,96 \times 10^{5}$ Pa. Aire mouillée : $S = 200 \times 40 = 8\,000$ m².

  $$
  F = 1,96 \times 10^{5} \times 8\,000 \approx 1,6 \times 10^{9}\ \text{N}
  $$

  **À retenir.** La pression dans un liquide ne dépend que de la profondeur ; elle croît linéairement avec elle. Pour calculer une force pressante, on multiplie la pression (ou la surpression utile) par l’aire, en m².
---
