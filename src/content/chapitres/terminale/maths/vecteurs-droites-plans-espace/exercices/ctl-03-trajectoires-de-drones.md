---
titre: Deux drones risquent-ils de se percuter ?
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - vecteurs-droites-plans-espace
  - Second degré (Première)
ordre: 3

enonce: |
  L’espace est muni d’un repère orthonormé dont l’unité est $100$ m ; le plan d’équation $z = 0$ représente le sol. Deux drones volent en ligne droite à vitesse constante. À l’instant $t$ (en minutes, $t \geq 0$), leurs positions sont

  $$
  M(t)\,(2t\,;\,1 + t\,;\,1 + t) \qquad \text{et} \qquad N(t)\,(6 - 2t\,;\,1 + 2t\,;\,2 + t).
  $$

  1. Donner les positions des deux drones à l’instant $t = 0$, et leurs altitudes en mètres.
  2. Justifier que la trajectoire de chaque drone est une droite, dont on donnera un vecteur directeur. Calculer la distance parcourue par chaque drone en une minute, en mètres, à $1$ m près.
  3. Montrer que les deux trajectoires se coupent en un point $P$ dont on donnera les coordonnées.
  4. Les deux drones se percutent-ils ?
  5. Montrer que la distance $MN$ entre les deux drones à l’instant $t$ vérifie $MN^2 = 17t^2 - 48t + 37$.
  6. Les règles de sécurité imposent que deux drones ne soient jamais à moins de $150$ m l’un de l’autre. Sont-elles respectées ?

indices:
  - |
    Question 2 : $M(t)$ s’écrit $(0\,;\,1\,;\,1) + t\,(2\,;\,1\,;\,1)$, c’est une représentation paramétrique. En une minute, le drone se déplace du vecteur $(2\,;\,1\,;\,1)$. Question 3 : cherche $t$ et $s$ tels que $M(t) = N(s)$, avec **deux** paramètres différents.
  - |
    Question 4 : il faudrait que les drones soient au même point **au même instant**. Question 6 : le minimum d’un trinôme $at^2 + bt + c$ avec $a > 0$ est atteint en $t = -\dfrac{b}{2a}$.

correction: |
  > **1. Démarche.** On remplace $t$ par $0$ ; l’altitude est la cote, à multiplier par $100$ m.

  $M(0)\,(0\,;\,1\,;\,1)$ et $N(0)\,(6\,;\,1\,;\,2)$. Les altitudes de départ sont $100$ m et $200$ m.

  > **2. Démarche.** On reconnaît une représentation paramétrique : point de départ + $t$ fois un vecteur. La distance parcourue en une minute est la norme de ce vecteur (repère orthonormé).

  - $M(t)$ décrit la droite passant par $(0\,;\,1\,;\,1)$ de vecteur directeur $\vec{u}(2\,;\,1\,;\,1)$ ; en une minute, le drone parcourt $\|\vec{u}\| = \sqrt{4 + 1 + 1} = \sqrt{6} \approx 2,449$ unités, soit environ $245$ m.
  - $N(t)$ décrit la droite passant par $(6\,;\,1\,;\,2)$ de vecteur directeur $\vec{v}(-2\,;\,2\,;\,1)$ ; en une minute, il parcourt $\|\vec{v}\| = \sqrt{4 + 4 + 1} = 3$ unités, soit $300$ m.

  > **3. Démarche.** On cherche un point commun aux deux droites, sans exiger que les drones y passent au même moment : deux paramètres $t$ et $s$.

  $$
  \begin{cases} 2t = 6 - 2s \\ 1 + t = 1 + 2s \\ 1 + t = 2 + s \end{cases}
  \iff
  \begin{cases} 4s = 6 - 2s \\ t = 2s \\ 1 + t = 2 + s \end{cases}
  \iff
  \begin{cases} s = 1 \\ t = 2 \\ 3 = 3 \end{cases}
  $$

  La deuxième équation donne $t = 2s$ ; la première devient $4s = 6 - 2s$, soit $s = 1$, donc $t = 2$. La troisième équation est alors vérifiée : $1 + 2 = 3$ et $2 + 1 = 3$. Les trajectoires se coupent au point $P(4\,;\,3\,;\,3)$.

  > **4. Démarche.** On compare les instants de passage en $P$.

  Le premier drone passe en $P$ à l’instant $t = 2$, le second à l’instant $s = 1$. Ils ne sont pas en $P$ au même moment : ils ne se percutent pas (le second drone est passé une minute plus tôt).

  > **5. Démarche.** On calcule les coordonnées de $\overrightarrow{M(t)N(t)}$, puis le carré de sa norme.

  $\overrightarrow{MN}\,(6 - 4t\,;\,t\,;\,1)$, donc

  $$
  MN^2 = (6 - 4t)^2 + t^2 + 1 = 36 - 48t + 16t^2 + t^2 + 1 = 17t^2 - 48t + 37.
  $$

  > **6. Démarche.** La distance est minimale quand son carré l’est : on cherche le minimum du trinôme.

  Le trinôme $17t^2 - 48t + 37$ ($a = 17 > 0$) atteint son minimum en $t_0 = \dfrac{48}{34} = \dfrac{24}{17} \approx 1,41$ min. Ce minimum vaut

  $$
  17t_0^2 - 48t_0 + 37 = 37 - \frac{48^2}{4 \times 17} = 37 - \frac{576}{17} = \frac{53}{17} \approx 3,12.
  $$

  La distance minimale est donc $\sqrt{\dfrac{53}{17}} \approx 1,766$ unité, soit environ $177$ m. Elle reste supérieure à $150$ m : les règles de sécurité sont respectées.

  **À retenir.** Deux questions différentes : les **trajectoires** se coupent-elles (deux paramètres $t$ et $s$) ? Les **mobiles** se rencontrent-ils (même instant $t$) ? La distance entre deux points mobiles s’étudie en minimisant son carré.
---
