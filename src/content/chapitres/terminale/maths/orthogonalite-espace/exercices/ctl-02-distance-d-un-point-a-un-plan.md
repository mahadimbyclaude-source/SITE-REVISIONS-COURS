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

  $\vec{n}(a\,;\,b\,;\,c)$ est normal à $\mathcal{P}$, donc il dirige $\Delta$. Comme $\Delta$ passe par $M(x_0\,;\,y_0\,;\,z_0)$ :

  $$
  \Delta : \begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \end{cases} \qquad (t \in \R).
  $$

  > **2. Démarche.** $H$ est l’intersection de $\Delta$ et de $\mathcal{P}$ : ses coordonnées vérifient le système formé par la représentation de $\Delta$ et l’équation du plan. On remplace $x$, $y$, $z$ dans cette équation et on isole $t$. On peut diviser par $a^2 + b^2 + c^2$, qui n’est pas nul.

  **Étape 1 : remplacement dans l’équation du plan.**

  $$
  \begin{aligned}
  &\ a(x_0 + at) + b(y_0 + bt) + c(z_0 + ct) + d \\
  =&\ (a^2 + b^2 + c^2)\,t + ax_0 + by_0 + cz_0 + d.
  \end{aligned}
  $$

  **Étape 2 : équation en $t$.** Le point de $\Delta$ de paramètre $t$ appartient à $\mathcal{P}$ si et seulement si :

  $$
  (a^2 + b^2 + c^2)\,t = -(ax_0 + by_0 + cz_0 + d).
  $$

  **Étape 3 : résolution.** $a$, $b$ et $c$ ne sont pas tous nuls, donc $a^2 + b^2 + c^2 > 0$ : on peut diviser.

  **Conclusion.** $H$ est le point de $\Delta$ de paramètre $t_0 = -\dfrac{ax_0 + by_0 + cz_0 + d}{a^2 + b^2 + c^2}$.

  > **3. Démarche.** $\overrightarrow{MH} = t_0\,\vec{n}$, donc $MH = |t_0| \times \|\vec{n}\|$.

  **Étape 1 : vecteur $\overrightarrow{MH}$.** $H(x_0 + at_0\,;\,y_0 + bt_0\,;\,z_0 + ct_0)$, donc $\overrightarrow{MH}(at_0\,;\,bt_0\,;\,ct_0) = t_0\,\vec{n}$.

  **Étape 2 : norme.** $MH = |t_0| \times \|\vec{n}\|$ et $\|\vec{n}\| = \sqrt{a^2 + b^2 + c^2}$ :

  $$
  MH = \frac{|ax_0 + by_0 + cz_0 + d|}{a^2 + b^2 + c^2} \times \sqrt{a^2 + b^2 + c^2}.
  $$

  **Étape 3 : simplification.** Pour tout $k > 0$, $\dfrac{\sqrt{k}}{k} = \dfrac{1}{\sqrt{k}}$. Avec $k = a^2 + b^2 + c^2$ :

  $$
  MH = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}.
  $$

  > **4. Démarche.** On applique la formule démontrée ; ici $\sqrt{a^2 + b^2 + c^2} = \sqrt{4 + 1 + 4} = 3$.

  $a = 2$, $b = -1$, $c = 2$, $d = 1$, et $\sqrt{4 + 1 + 4} = 3$. Avec $M(1\,;\,-2\,;\,3)$ :

  $$
  \begin{aligned}
  MH &= \frac{|2 \times 1 - (-2) + 2 \times 3 + 1|}{3} \\
  &= \frac{|2 + 2 + 6 + 1|}{3} \\
  &= \frac{11}{3}.
  \end{aligned}
  $$

  **Conclusion.** La distance de $M$ au plan $\mathcal{P}$ est $\dfrac{11}{3}$.

  > **5. Démarche.** Mêmes vecteurs normaux, donc plans parallèles ; la distance entre les plans est la distance d’un point de l’un à l’autre.

  **Étape 1 : parallélisme.** $\mathcal{P}$ et $\mathcal{Q}$ ont le même vecteur normal $(2\,;\,-1\,;\,2)$ : ils sont parallèles. Leurs constantes $1$ et $-8$ sont différentes : ils sont distincts.

  **Étape 2 : un point de $\mathcal{P}$.** Avec $x = 0$ et $z = 0$, l’équation de $\mathcal{P}$ donne $-y + 1 = 0$, donc $y = 1$ : le point $(0\,;\,1\,;\,0)$ appartient à $\mathcal{P}$.

  **Étape 3 : distance de ce point à $\mathcal{Q}$.**

  $$
  \begin{aligned}
  \frac{|2 \times 0 - 1 + 2 \times 0 - 8|}{3} &= \frac{|-9|}{3} \\
  &= 3.
  \end{aligned}
  $$

  **Conclusion.** La distance entre les plans $\mathcal{P}$ et $\mathcal{Q}$ est $3$.

  > **6. Démarche.** On écrit la distance au plan du point de paramètre $t$ grâce à la formule, puis on résout l’équation « distance $= 2$ ».

  **Étape 1 : distance du point de paramètre $t$.** Le point a pour coordonnées $(t\,;\,1 + t\,;\,-t)$, et :

  $$
  \begin{aligned}
  & 2t - (1 + t) + 2 \times (-t) + 1 \\
  =\ & 2t - 1 - t - 2t + 1 \\
  =\ & -t.
  \end{aligned}
  $$

  Sa distance à $\mathcal{P}$ est donc $\dfrac{|-t|}{3} = \dfrac{|t|}{3}$.

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  \frac{|t|}{3} = 2 &\iff |t| = 6 \\
  &\iff t = 6 \ \text{ou}\ t = -6.
  \end{aligned}
  $$

  **Étape 3 : points.** Pour $t = 6$ : $(6\,;\,7\,;\,-6)$. Pour $t = -6$ : $(-6\,;\,-5\,;\,6)$.

  **Conclusion.** Les deux points cherchés sont $(6\,;\,7\,;\,-6)$ et $(-6\,;\,-5\,;\,6)$. Ils sont de part et d’autre du plan, que la droite coupe au point de paramètre $t = 0$.

  **À retenir.** La distance d’un point à un plan d’équation $ax + by + cz + d = 0$ vaut $\dfrac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}$ : elle se démontre en projetant le point sur le plan. Pour l’utiliser dans une copie, il faut la redémontrer, car elle n’est pas au programme.
---
