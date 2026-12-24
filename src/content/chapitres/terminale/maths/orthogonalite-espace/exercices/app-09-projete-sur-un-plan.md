---
titre: Projeté orthogonal sur un plan
type: application
notion: Projeté orthogonal et distances
difficulte: Moyen
ordre: 9

enonce: |
  L’espace est muni d’un repère orthonormé. On considère le plan $\mathcal{P} : 2x - y + 2z - 4 = 0$ et le point $M(3\,;\,1\,;\,4)$.

  1. Donner une représentation paramétrique de la droite $\Delta$ passant par $M$ et orthogonale à $\mathcal{P}$.
  2. Déterminer les coordonnées du projeté orthogonal $H$ de $M$ sur $\mathcal{P}$.
  3. En déduire la distance du point $M$ au plan $\mathcal{P}$.
  4. Vérifier que le point $N(2\,;\,0\,;\,0)$ appartient à $\mathcal{P}$, et que $MN > MH$.
  5. Déterminer les coordonnées du point $M'$, symétrique de $M$ par rapport au plan $\mathcal{P}$.

indices:
  - |
    La droite orthogonale au plan a pour vecteur directeur le vecteur normal $\vec{n}(2\,;\,-1\,;\,2)$. Le projeté $H$ est l’intersection de cette droite avec le plan : remplace dans l’équation et résous en $t$.
  - |
    $\overrightarrow{MH} = t\,\vec{n}$, donc $MH = |t| \times \|\vec{n}\|$. Le symétrique $M'$ est tel que $H$ est le milieu de $[MM']$.

correction: |
  > **1. Démarche.** Une droite orthogonale au plan est dirigée par un vecteur normal du plan.

  **Étape 1 : vecteur directeur.** Les coefficients de l’équation de $\mathcal{P}$ donnent un vecteur normal, $\vec{n}(2\,;\,-1\,;\,2)$. $\Delta$ est orthogonale à $\mathcal{P}$, donc $\vec{n}$ dirige $\Delta$.

  **Conclusion.** $\Delta$ passe par $M(3\,;\,1\,;\,4)$ :

  $$
  \Delta : \begin{cases} x = 3 + 2t \\ y = 1 - t \\ z = 4 + 2t \end{cases} \qquad (t \in \R).
  $$

  > **2. Démarche.** $H$ est le point de $\Delta$ qui est dans $\mathcal{P}$ : ses coordonnées vérifient le système formé par la représentation paramétrique de $\Delta$ et l’équation du plan. On remplace $x$, $y$, $z$ dans l’équation du plan.

  **Étape 1 : remplacement dans l’équation du plan.**

  $$
  \begin{aligned}
  2x - y + 2z - 4 &= 2(3 + 2t) - (1 - t) + 2(4 + 2t) - 4 \\
  &= 6 + 4t - 1 + t + 8 + 4t - 4 \\
  &= 9 + 9t.
  \end{aligned}
  $$

  **Étape 2 : résolution du système.**

  $$
  \begin{aligned}
  & \begin{cases} x = 3 + 2t \\ y = 1 - t \\ z = 4 + 2t \\ 2x - y + 2z - 4 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 3 + 2t \\ y = 1 - t \\ z = 4 + 2t \\ 9 + 9t = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} t = -1 \\ x = 1 \\ y = 2 \\ z = 2 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Le projeté orthogonal de $M$ sur $\mathcal{P}$ est $H(1\,;\,2\,;\,2)$.

  *Vérification :* $2 \times 1 - 2 + 2 \times 2 - 4 = 0$, donc $H \in \mathcal{P}$.

  > **3. Démarche.** La distance de $M$ au plan est $MH$.

  $\overrightarrow{MH}(1 - 3\,;\,2 - 1\,;\,2 - 4) = (-2\,;\,1\,;\,-2)$, donc :

  $$
  \begin{aligned}
  MH &= \sqrt{(-2)^2 + 1^2 + (-2)^2} \\
  &= \sqrt{9} \\
  &= 3.
  \end{aligned}
  $$

  **Conclusion.** La distance du point $M$ au plan $\mathcal{P}$ est $3$.

  > **4. Démarche.** On vérifie l’équation, puis on compare les longueurs : $H$ est le point du plan le plus proche de $M$.

  **Étape 1 : $N$ appartient à $\mathcal{P}$.** $2 \times 2 - 0 + 2 \times 0 - 4 = 0$ : c’est vérifié.

  **Étape 2 : longueur $MN$.** $\overrightarrow{MN}(-1\,;\,-1\,;\,-4)$, donc :

  $$
  MN = \sqrt{1 + 1 + 16} = \sqrt{18} \approx 4{,}24.
  $$

  **Conclusion.** $MN \approx 4{,}24 > 3 = MH$ : c’est normal, car $H$ est le point du plan le plus proche de $M$.

  *Vérification :* le triangle $MHN$ est rectangle en $H$. $\overrightarrow{HN}(1\,;\,-2\,;\,-2)$ donne $HN^2 = 9$, et l’on a bien $MH^2 + HN^2 = 9 + 9 = 18 = MN^2$.

  > **5. Démarche.** $H$ est le milieu de $[MM']$, donc $\overrightarrow{OM'} = 2\overrightarrow{OH} - \overrightarrow{OM}$.

  **Étape 1 : relation vectorielle.** $H$ est le milieu de $[MM']$, donc $\overrightarrow{HM'} = \overrightarrow{MH}$, ce qui s’écrit $\overrightarrow{OM'} = 2\overrightarrow{OH} - \overrightarrow{OM}$.

  **Étape 2 : coordonnées.**

  $$
  \begin{aligned}
  x_{M'} &= 2 \times 1 - 3 = -1 \\
  y_{M'} &= 2 \times 2 - 1 = 3 \\
  z_{M'} &= 2 \times 2 - 4 = 0
  \end{aligned}
  $$

  **Conclusion.** Le symétrique de $M$ par rapport à $\mathcal{P}$ est $M'(-1\,;\,3\,;\,0)$.

  **À retenir.** Projeté orthogonal sur un plan : droite passant par le point et dirigée par le vecteur normal, puis intersection avec le plan. La distance au plan est $MH = |t| \times \|\vec{n}\|$, et c’est la plus courte distance entre $M$ et un point du plan.
---
