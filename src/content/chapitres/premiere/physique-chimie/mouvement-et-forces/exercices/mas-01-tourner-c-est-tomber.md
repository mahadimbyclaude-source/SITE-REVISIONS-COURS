---
titre: Tourner, c’est tomber
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - mouvement-et-forces
  - interactions-et-champs
  - Trigonométrie (spé maths)
ordre: 1
enonce: |
  Un objet qui tourne à vitesse constante a-t-il un mouvement « sans force » ? Non : son vecteur vitesse change de direction. Cet exercice relie le mouvement circulaire à la force qui le provoque, d’un palet sur une table jusqu’aux satellites.

  Données : $g_0 = 9,81$ N·kg⁻¹ au niveau du sol ; rayon de la Terre $R = 6,37 \times 10^{6}$ m ; à la distance $r$ du centre de la Terre, le champ de pesanteur vaut $g_0 \times \left(\dfrac{R}{r}\right)^2$. Pour un petit angle $\theta$ exprimé en radians, $\sin\theta \approx \theta$.

  **Partie A. Le palet**

  Un palet de masse $m = 0,20$ kg, attaché par un fil à un clou, glisse sans frottement sur une table horizontale. Il décrit un cercle de rayon $R_0 = 0,50$ m à la vitesse constante $v = 2,0$ m·s⁻¹. On le photographie toutes les $\Delta t = 50$ ms.

  1. Le mouvement est uniforme. Le vecteur vitesse est-il constant ? Le principe d’inertie s’applique-t-il ?
  2. Montrer que, entre deux photos, le palet tourne d’un angle $\theta = \dfrac{v\,\Delta t}{R_0}$ (en radians) autour du clou. Le calculer.
  3. Les vecteurs $\vec{v}_1$ et $\vec{v}_2$ de deux positions successives ont la même valeur $v$ et font entre eux l’angle $\theta$. En construisant $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ à partir d’un même point, montrer que $\Delta v = 2v\,\sin\dfrac{\theta}{2} \approx v\,\theta$, et que $\Delta\vec{v}$ est dirigé vers le centre du cercle.
  4. En déduire que $\dfrac{\Delta v}{\Delta t} \approx \dfrac{v^2}{R_0}$, et le calculer.
  5. À l’aide de la relation entre forces et variation du vecteur vitesse, déterminer la direction, le sens et la valeur de la force exercée par le fil. Que se passe-t-il si le fil casse ?

  **Partie B. La Station spatiale internationale**

  L’ISS tourne autour de la Terre à $400$ km d’altitude, à la vitesse $v = 7,67$ km·s⁻¹.

  6. Calculer $\dfrac{v^2}{r}$ pour l’ISS, puis le champ de pesanteur à son altitude. Conclure : quelle force fait tourner l’ISS ?
  7. Les astronautes « flottent » dans l’ISS. Est-ce parce qu’ils ne sont plus soumis à la pesanteur ? Expliquer.

  **Partie C. Le satellite géostationnaire**

  8. Un satellite géostationnaire fait un tour en $T = 86\,164$ s, sur une orbite circulaire. Montrer que le rayon de son orbite vérifie $r^3 = \dfrac{g_0\,R^2\,T^2}{4\pi^2}$, puis calculer son altitude.
indices:
  - |
    Piste générale : la longueur de l’arc parcouru pendant $\Delta t$ vaut $v\,\Delta t = R_0\,\theta$. Le triangle formé par $\vec{v}_1$, $\vec{v}_2$ et $\Delta\vec{v}$ est isocèle ; sa hauteur coupe l’angle $\theta$ en deux. Pour un satellite, la seule force est son poids : $\dfrac{v^2}{r} = g_0 \times \left(\dfrac{R}{r}\right)^2$.
  - |
    Plus précis : $\theta = \dfrac{2,0 \times 0,050}{0,50} = 0,20$ rad ; $\Delta v \approx 0,40$ m·s⁻¹ ; $\dfrac{v^2}{R_0} = 8,0$ m·s⁻². Pour l’orbite géostationnaire, $v = \dfrac{2\pi r}{T}$.
correction: |
  > **1. Démarche.** Un vecteur est constant si sa valeur **et** sa direction **et** son sens sont constants.

  La valeur de la vitesse est constante, mais sa direction (tangente au cercle) change sans cesse : le vecteur vitesse n’est pas constant. Le mouvement n’est pas rectiligne uniforme : d’après le principe d’inertie, les forces exercées sur le palet ne se compensent pas.

  > **2. Démarche.** La longueur d’un arc de cercle de rayon $R_0$ et d’angle $\theta$ (en radians) vaut $R_0\,\theta$.

  Pendant $\Delta t$, le palet parcourt l’arc de longueur $v\,\Delta t$, donc $R_0\,\theta = v\,\Delta t$ et

  $$
  \theta = \frac{v\,\Delta t}{R_0} = \frac{2,0 \times 0,050}{0,50} = 0,20\ \text{rad} \approx 11°.
  $$

  > **3. Démarche.** On trace $\vec{v}_1$ et $\vec{v}_2$ à partir d’un même point : $\Delta\vec{v}$ va de l’extrémité de $\vec{v}_1$ à celle de $\vec{v}_2$. Le triangle est isocèle, on le coupe en deux triangles rectangles.

  Le triangle formé par $\vec{v}_1$, $\vec{v}_2$ et $\Delta\vec{v}$ a deux côtés de longueur $v$ qui font l’angle $\theta$. Sa hauteur issue du sommet commun le partage en deux triangles rectangles d’angle $\dfrac{\theta}{2}$ et d’hypoténuse $v$ : chacun a un côté opposé de longueur $v\,\sin\dfrac{\theta}{2}$. Donc $\Delta v = 2v\,\sin\dfrac{\theta}{2} \approx 2v \times \dfrac{\theta}{2} = v\,\theta$, soit $\Delta v \approx 2,0 \times 0,20 = 0,40$ m·s⁻¹.

  $\Delta\vec{v}$ est perpendiculaire à la bissectrice des deux vecteurs vitesse. Or les vitesses sont tangentes au cercle, donc perpendiculaires aux rayons : la direction perpendiculaire à leur bissectrice est celle du rayon passant par le milieu de l’arc. $\Delta\vec{v}$ est dirigé vers l’intérieur du virage, c’est-à-dire vers le centre.

  > **4. Démarche.** On divise $\Delta v \approx v\,\theta$ par $\Delta t$, en remplaçant $\theta$ par $\dfrac{v\,\Delta t}{R_0}$.

  $$
  \frac{\Delta v}{\Delta t} \approx \frac{v\,\theta}{\Delta t} = \frac{v}{\Delta t} \times \frac{v\,\Delta t}{R_0} = \frac{v^2}{R_0} = \frac{2,0^2}{0,50} = 8,0\ \text{m·s}^{-2}.
  $$

  > **5. Démarche.** $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$ ; le poids et la réaction de la table se compensent, il reste la force du fil.

  Le poids et la réaction de la table, verticaux, se compensent. La force du fil est donc dirigée comme $\Delta\vec{v}$ : selon le fil, vers le centre, de valeur $F \approx m\,\dfrac{v^2}{R_0} = 0,20 \times 8,0 = 1,6$ N. Si le fil casse, les forces se compensent : d’après le principe d’inertie, le palet part en ligne droite, selon la tangente au cercle au point où il se trouvait.

  > **6. Démarche.** On calcule $r = R + 400$ km, puis $\dfrac{v^2}{r}$ et $g_0\left(\dfrac{R}{r}\right)^2$.

  $r = 6,77 \times 10^{6}$ m. $\dfrac{v^2}{r} = \dfrac{\left(7,67 \times 10^{3}\right)^2}{6,77 \times 10^{6}} \approx 8,69$ m·s⁻², et $g = 9,81 \times \left(\dfrac{6,37}{6,77}\right)^2 \approx 8,69$ N·kg⁻¹. Les deux valeurs sont égales : la relation $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$ est vérifiée avec le seul poids. C’est le poids de l’ISS, c’est-à-dire l’attraction de la Terre, qui la fait tourner.

  > **7. Démarche.** On compare la variation de vitesse des astronautes et celle de la station.

  À $400$ km d’altitude, la pesanteur vaut encore $89$ % de sa valeur au sol : les astronautes y sont bien soumis. Mais la station et les astronautes subissent seulement leur poids, et ont donc la même variation de vitesse $\dfrac{\Delta\vec{v}}{\Delta t} = \vec{g}$ : ils « tombent » ensemble, sans cesse, autour de la Terre. Le plancher ne pousse pas les astronautes : ils flottent par rapport à la station. On parle d’impesanteur, pas d’absence de pesanteur.

  > **8. Démarche.** On écrit $\dfrac{v^2}{r} = g_0\left(\dfrac{R}{r}\right)^2$ avec $v = \dfrac{2\pi r}{T}$, puis on isole $r^3$.

  $$
  \frac{4\pi^2 r^2}{T^2\,r} = \frac{g_0\,R^2}{r^2} \iff r^3 = \frac{g_0\,R^2\,T^2}{4\pi^2} = \frac{9,81 \times \left(6,37 \times 10^{6}\right)^2 \times 86\,164^2}{4\pi^2} \approx 7,49 \times 10^{22}\ \text{m}^3.
  $$

  Donc $r \approx 4,21 \times 10^{7}$ m, soit une altitude $r - R \approx 3,58 \times 10^{7}$ m, environ $36\,000$ km.

  **À retenir.** Dans un mouvement circulaire uniforme, la vitesse garde la même valeur, mais $\Delta\vec{v}$ est dirigé vers le centre, avec $\dfrac{\Delta v}{\Delta t} \approx \dfrac{v^2}{r}$ : il faut une force dirigée vers le centre. Pour un satellite, cette force est son poids ; il est en chute libre permanente autour de la Terre.
---
