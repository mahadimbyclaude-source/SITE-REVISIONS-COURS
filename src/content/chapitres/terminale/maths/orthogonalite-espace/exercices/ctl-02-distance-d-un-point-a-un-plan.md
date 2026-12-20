---
titre: Une formule pour la distance à un plan
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - orthogonalite-espace
ordre: 2

enonce: |
  L’espace est muni d’un repère orthonormé. On considère un plan $\mathcal{P}$ d’équation $ax + by + cz + d = 0$, où $a$, $b$, $c$ ne sont pas tous nuls, et un point $M(x_0\,;\,y_0\,;\,z_0)$.

  **Partie A. Démonstration de la formule**

  1. Donner une représentation paramétrique de la droite $\Delta$ passant par $M$ et orthogonale à $\mathcal{P}$.
  2. Montrer que le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ est le point de $\Delta$ de paramètre
     $$
     t_0 = -\frac{ax_0 + by_0 + cz_0 + d}{a^2 + b^2 + c^2}.
     $$
  3. En déduire que la distance de $M$ au plan $\mathcal{P}$ est
     $$
     MH = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}.
     $$

  **Partie B. Applications**

  On considère le plan $\mathcal{P} : 2x - y + 2z + 1 = 0$.

  4. Calculer la distance du point $M(1\,;\,-2\,;\,3)$ au plan $\mathcal{P}$.
  5. On considère le plan $\mathcal{Q} : 2x - y + 2z - 8 = 0$. Montrer que $\mathcal{P}$ et $\mathcal{Q}$ sont parallèles, puis calculer la distance entre ces deux plans, c’est-à-dire la distance d’un point quelconque de $\mathcal{P}$ au plan $\mathcal{Q}$.
  6. Déterminer les points de la droite $d : x = t$, $y = 1 + t$, $z = -t$ ($t \in \R$) situés à la distance $2$ du plan $\mathcal{P}$.

indices:
  - |
    Question 1 : la droite est dirigée par le vecteur normal $\vec{n}(a\,;\,b\,;\,c)$. Question 2 : remplace $x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$ dans l’équation du plan. Question 3 : $\overrightarrow{MH} = t_0\,\vec{n}$.
  - |
    Question 5 : prends par exemple le point $(0\,;\,1\,;\,0)$ de $\mathcal{P}$. Question 6 : exprime la distance du point de paramètre $t$ au plan avec la formule, puis résous une équation avec une valeur absolue : $|X| = 6 \iff X = 6$ ou $X = -6$.

correction: |
  > **1. Démarche.** Une droite orthogonale au plan est dirigée par un vecteur normal.

  $\Delta : x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$ ($t \in \R$).

  > **2. Démarche.** $H$ est l’intersection de $\Delta$ et de $\mathcal{P}$ : ses coordonnées vérifient le système formé par la représentation de $\Delta$ et l’équation du plan. On remplace $x$, $y$, $z$ dans cette équation et on isole $t$. On peut diviser par $a^2 + b^2 + c^2$, qui n’est pas nul.

  $$
  \begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \\ ax + by + cz + d = 0 \end{cases}
  \iff
  \begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \\ (a^2 + b^2 + c^2)\,t = -(ax_0 + by_0 + cz_0 + d) \end{cases}
  $$

  En effet, $a(x_0 + at) + b(y_0 + bt) + c(z_0 + ct) + d = (a^2 + b^2 + c^2)\,t + ax_0 + by_0 + cz_0 + d$.

  Comme $a$, $b$, $c$ ne sont pas tous nuls, $a^2 + b^2 + c^2 > 0$, et l’on obtient la valeur $t_0$ annoncée.

  > **3. Démarche.** $\overrightarrow{MH} = t_0\,\vec{n}$, donc $MH = |t_0| \times \|\vec{n}\|$.

  $\|\vec{n}\| = \sqrt{a^2 + b^2 + c^2}$, donc

  $$
  MH = \frac{|ax_0 + by_0 + cz_0 + d|}{a^2 + b^2 + c^2} \times \sqrt{a^2 + b^2 + c^2} = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}.
  $$

  > **4. Démarche.** On applique la formule démontrée ; ici $\sqrt{a^2 + b^2 + c^2} = \sqrt{4 + 1 + 4} = 3$.

  $$
  MH = \frac{|2 + 2 + 6 + 1|}{3} = \frac{11}{3}.
  $$

  > **5. Démarche.** Mêmes vecteurs normaux, donc plans parallèles ; la distance entre les plans est la distance d’un point de l’un à l’autre.

  $\mathcal{P}$ et $\mathcal{Q}$ ont le même vecteur normal $(2\,;\,-1\,;\,2)$ : ils sont parallèles (et distincts, car les constantes diffèrent). Le point $(0\,;\,1\,;\,0)$ est dans $\mathcal{P}$ ($0 - 1 + 0 + 1 = 0$), et sa distance à $\mathcal{Q}$ vaut

  $$
  \frac{|0 - 1 + 0 - 8|}{3} = \frac{9}{3} = 3.
  $$

  > **6. Démarche.** On écrit la distance au plan du point de paramètre $t$ grâce à la formule, puis on résout l’équation « distance $= 2$ ».

  Pour le point $(t\,;\,1 + t\,;\,-t)$ : $2t - (1 + t) + 2(-t) + 1 = -t$. Sa distance à $\mathcal{P}$ est donc $\dfrac{|-t|}{3} = \dfrac{|t|}{3}$.

  $\dfrac{|t|}{3} = 2 \iff |t| = 6 \iff t = 6$ ou $t = -6$. Les points cherchés sont $(6\,;\,7\,;\,-6)$ et $(-6\,;\,-5\,;\,6)$.

  (La droite coupe $\mathcal{P}$ au point de paramètre $t = 0$ ; les deux points trouvés sont de part et d’autre du plan.)

  **À retenir.** La distance d’un point à un plan d’équation $ax + by + cz + d = 0$ vaut $\dfrac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}$ : elle se démontre en projetant le point sur le plan. Pour l’utiliser dans une copie, il faut la redémontrer, car elle n’est pas au programme.
---
