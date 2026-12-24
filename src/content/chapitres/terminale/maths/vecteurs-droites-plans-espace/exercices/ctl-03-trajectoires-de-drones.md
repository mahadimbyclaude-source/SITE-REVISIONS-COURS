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

  **Étape 1 : positions.** On remplace $t$ par $0$ : $M(0)$ est le point $(0\,;\,1\,;\,1)$ et $N(0)$ est le point $(6\,;\,1\,;\,2)$.

  **Étape 2 : altitudes.** Les cotes sont $1$ et $2$, et une unité représente $100$ m.

  **Conclusion.** Au départ, le premier drone est à $100$ m d’altitude et le second à $200$ m.

  > **2. Démarche.** On reconnaît une représentation paramétrique : point de départ + $t$ fois un vecteur. La distance parcourue en une minute est la norme de ce vecteur (repère orthonormé).

  **Étape 1 : premier drone.** Les coordonnées de $M(t)$ sont $x = 0 + 2t$, $y = 1 + t$, $z = 1 + t$. C’est la représentation paramétrique de la droite passant par $(0\,;\,1\,;\,1)$ et de vecteur directeur $\vec{u}(2\,;\,1\,;\,1)$.

  **Étape 2 : second drone.** Les coordonnées de $N(t)$ sont $x = 6 - 2t$, $y = 1 + 2t$, $z = 2 + t$. C’est la droite passant par $(6\,;\,1\,;\,2)$ et de vecteur directeur $\vec{v}(-2\,;\,2\,;\,1)$.

  **Étape 3 : distances en une minute.** Quand $t$ augmente de $1$, chaque drone se déplace d’un vecteur directeur. Le repère est orthonormé :

  $$
  \begin{aligned}
  \|\vec{u}\| &= \sqrt{2^2 + 1^2 + 1^2} = \sqrt{6} \approx 2{,}449 \\
  \|\vec{v}\| &= \sqrt{(-2)^2 + 2^2 + 1^2} = \sqrt{9} = 3
  \end{aligned}
  $$

  **Conclusion.** En une minute, le premier drone parcourt environ $245$ m et le second $300$ m.

  > **3. Démarche.** On cherche un point commun aux deux droites, sans exiger que les drones y passent au même moment : deux paramètres $t$ et $s$.

  **Étape 1 : deux paramètres.** On cherche un point commun aux trajectoires. Les drones n’y passent pas forcément au même moment : on note $t$ l’instant du premier et $s$ celui du second.

  **Étape 2 : système.**

  $$
  \begin{aligned}
  & \begin{cases} 2t = 6 - 2s \\ 1 + t = 1 + 2s \\ 1 + t = 2 + s \end{cases} \\[6pt]
  \iff\ & \begin{cases} 4s = 6 - 2s \\ t = 2s \\ 1 + t = 2 + s \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = 1 \\ t = 2 \\ 3 = 3 \end{cases}
  \end{aligned}
  $$

  La deuxième équation donne $t = 2s$. La première devient $4s = 6 - 2s$, donc $6s = 6$ et $s = 1$, puis $t = 2$. La troisième est vérifiée : $1 + 2 = 3$ et $2 + 1 = 3$.

  **Étape 3 : coordonnées.** Pour $t = 2$ : $x = 4$, $y = 3$ et $z = 3$.

  **Conclusion.** Les trajectoires se coupent au point $P(4\,;\,3\,;\,3)$.

  > **4. Démarche.** On compare les instants de passage en $P$.

  **Étape 1 : instants de passage en $P$.** D’après la question 3, le premier drone y passe à l’instant $2$, et le second à l’instant $1$.

  **Conclusion.** Non : le second drone est passé en $P$ une minute avant le premier. Les trajectoires se coupent, mais les drones ne se percutent pas.

  > **5. Démarche.** On calcule les coordonnées de $\overrightarrow{M(t)N(t)}$, puis le carré de sa norme.

  **Étape 1 : coordonnées de $\overrightarrow{MN}$ à l’instant $t$.**

  $$
  \begin{aligned}
  x_N - x_M &= 6 - 2t - 2t = 6 - 4t \\
  y_N - y_M &= 1 + 2t - (1 + t) = t \\
  z_N - z_M &= 2 + t - (1 + t) = 1
  \end{aligned}
  $$

  **Étape 2 : carré de la distance.**

  $$
  \begin{aligned}
  MN^2 &= (6 - 4t)^2 + t^2 + 1^2 \\
  &= 36 - 48t + 16t^2 + t^2 + 1 \\
  &= 17t^2 - 48t + 37.
  \end{aligned}
  $$

  > **6. Démarche.** La distance est minimale quand son carré l’est : on cherche le minimum du trinôme.

  **Étape 1 : minimum du trinôme.** $a = 17 > 0$ : le trinôme $17t^2 - 48t + 37$ a un minimum, atteint en :

  $$
  \begin{aligned}
  t_0 &= -\frac{b}{2a} \\
  &= \frac{48}{34} \\
  &= \frac{24}{17} \approx 1{,}41.
  \end{aligned}
  $$

  Cet instant est positif : il convient.

  **Étape 2 : valeur du minimum.** On utilise $c - \dfrac{b^2}{4a}$ :

  $$
  \begin{aligned}
  37 - \frac{48^2}{4 \times 17} &= 37 - \frac{2\,304}{68} \\
  &= \frac{629 - 576}{17} \\
  &= \frac{53}{17}.
  \end{aligned}
  $$

  **Étape 3 : distance minimale.** La distance est minimale quand son carré l’est : $\sqrt{\dfrac{53}{17}} \approx 1{,}766$ unité, soit environ $177$ m.

  **Conclusion.** Les drones sont toujours à au moins $176$ m l’un de l’autre, donc à plus de $150$ m : les règles de sécurité sont respectées.

  **À retenir.** Deux questions différentes : les **trajectoires** se coupent-elles (deux paramètres $t$ et $s$) ? Les **mobiles** se rencontrent-ils (même instant $t$) ? La distance entre deux points mobiles s’étudie en minimisant son carré.
---
