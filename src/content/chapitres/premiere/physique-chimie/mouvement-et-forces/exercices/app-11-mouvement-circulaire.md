---
titre: Un mouvement circulaire
type: application
notion: Somme des forces et variation de vitesse
difficulte: Moyen
ordre: 11

enonce: |
  Une balle de $200$ g, attachée à un fil, tourne sur une table horizontale autour d’un point fixe O. Sa trajectoire est un cercle de rayon $R = 0,50$ m, parcouru à la vitesse de valeur constante $v = 2,0$ m·s⁻¹. On néglige les frottements.

  1. Quelle est la nature du mouvement ? Le vecteur vitesse est-il constant ?
  2. Calculer la durée $T$ d’un tour.
  3. Les points A et B de la trajectoire sont séparés d’un quart de tour. Construire $\Delta\vec{v} = \vec{v}_\mathrm{B} - \vec{v}_\mathrm{A}$ et calculer sa valeur. Vers où est-il dirigé quand on le place au milieu de l’arc AB ?
  4. Estimer la valeur de la somme des forces qui s’exercent sur la balle.
  5. Quelles forces s’exercent sur la balle ? Laquelle est responsable de la somme trouvée ?
  6. Le fil casse quand la balle passe en A. Décrire le mouvement de la balle ensuite.

indices:
  - |
    En un tour, la balle parcourt le périmètre $2\pi R$ du cercle.
  - |
    Les vecteurs $\vec{v}_\mathrm{A}$ et $\vec{v}_\mathrm{B}$, tangents au cercle, sont perpendiculaires et ont la même valeur : $\Delta\vec{v}$ est l’hypoténuse d’un triangle rectangle isocèle.
  - |
    La durée entre A et B vaut $\dfrac{T}{4}$.

correction: |
  > **1. Démarche.** On regarde la trajectoire, puis la valeur et la direction de la vitesse.

  Le mouvement est **circulaire uniforme**. La valeur de la vitesse est constante, mais sa direction, tangente au cercle, change sans cesse : le vecteur vitesse n’est pas constant.

  > **2. Démarche.** Durée d’un tour : périmètre divisé par la vitesse.

  $$
  T = \frac{2\pi R}{v} = \frac{2\pi \times 0,50}{2,0} \approx 1,57\ \text{s}
  $$

  > **3. Démarche.** On trace $\vec{v}_\mathrm{A}$ et $\vec{v}_\mathrm{B}$ depuis un même point : ils forment un angle droit, et $\Delta\vec{v}$ joint leurs extrémités.

  $$
  \Delta v = \sqrt{2,0^2 + 2,0^2} = 2,0\sqrt{2} \approx 2,8\ \text{m·s}^{-1}
  $$

  Placé au milieu de l’arc AB, $\Delta\vec{v}$ est dirigé **vers le centre O** du cercle.

  > **4. Démarche.** On applique $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$ avec $\Delta t = \dfrac{T}{4}$.

  $$
  \Delta t = \frac{1,57}{4} \approx 0,39\ \text{s}, \qquad \sum F \approx 0,200 \times \frac{2,83}{0,393} \approx 1,4\ \text{N}
  $$

  La somme des forces est dirigée vers O. Un quart de tour est une durée assez longue : avec des positions plus rapprochées, l’estimation s’affine et tend vers $1,6$ N.

  > **5. Démarche.** On fait l’inventaire des forces et on regarde lesquelles se compensent.

  Le poids et la réaction de la table, verticaux, se compensent. La **tension du fil**, dirigée le long du fil vers O, est la seule force horizontale : c’est elle qui fait tourner la balle, et elle vaut environ $1,4$ N.

  > **6. Démarche.** Une fois le fil cassé, les forces restantes se compensent : on applique le principe d’inertie.

  La balle garde le vecteur vitesse qu’elle avait en A : elle part **en ligne droite, tangentiellement au cercle**, à $2,0$ m·s⁻¹ (mouvement rectiligne uniforme). Elle ne s’éloigne pas « vers l’extérieur » le long du rayon.

  **À retenir.** Dans un mouvement circulaire uniforme, $\Delta\vec{v}$ et la somme des forces sont dirigés vers le centre. Sans cette force, l’objet continuerait en ligne droite, selon le principe d’inertie.
---
