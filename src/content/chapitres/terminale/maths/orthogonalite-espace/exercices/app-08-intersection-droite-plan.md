---
titre: Intersection d’une droite et d’un plan
type: application
notion: Intersections
difficulte: Moyen
ordre: 8

enonce: |
  L’espace est muni d’un repère orthonormé. On considère le plan $\mathcal{P} : x - 2y + z - 3 = 0$. Étudier l’intersection de $\mathcal{P}$ avec chacune des droites suivantes ($t \in \R$).

  1. $d_1 : \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3t \end{cases}$
  2. $d_2 : \begin{cases} x = 2t \\ y = 1 + t \\ z = 4 \end{cases}$
  3. $d_3 : \begin{cases} x = 3 + t \\ y = t \\ z = t \end{cases}$
  4. Pour un réel $m$, on considère la droite $\Delta_m : x = 1 + mt$, $y = t$, $z = 2 + t$. Pour quelle valeur de $m$ la droite $\Delta_m$ est-elle parallèle à $\mathcal{P}$ ? Est-elle alors contenue dans $\mathcal{P}$ ?

indices:
  - |
    Remplace $x$, $y$, $z$ par leurs expressions en $t$ dans l’équation du plan : tu obtiens une équation du premier degré en $t$.
  - |
    Une solution unique : un point d’intersection. Aucune solution : droite strictement parallèle au plan. Tout réel : droite contenue dans le plan. Pour la question 4, la droite est parallèle au plan si son vecteur directeur est orthogonal à $\vec{n}(1\,;\,-2\,;\,1)$.

correction: |
  > **Démarche générale.** Un point $M(x\,;\,y\,;\,z)$ est commun à la droite et au plan si et seulement si, pour un réel $t$, ses coordonnées vérifient le système formé par la représentation paramétrique et l’équation du plan. On remplace $x$, $y$, $z$ dans la dernière équation : on obtient une équation en $t$ dont le nombre de solutions donne la position relative.

  **1.** **Étape 1 : remplacement dans l’équation du plan.**

  $$
  \begin{aligned}
  x - 2y + z - 3 &= (1 + t) - 2(2 - t) + 3t - 3 \\
  &= 1 + t - 4 + 2t + 3t - 3 \\
  &= 6t - 6.
  \end{aligned}
  $$

  **Étape 2 : résolution du système.**

  $$
  \begin{aligned}
  & \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3t \\ x - 2y + z - 3 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3t \\ 6t - 6 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} t = 1 \\ x = 2 \\ y = 1 \\ z = 3 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** La droite $d_1$ coupe le plan $\mathcal{P}$ en un seul point, de coordonnées $(2\,;\,1\,;\,3)$.

  *Vérification :* $2 - 2 \times 1 + 3 - 3 = 0$.

  **2.** **Étape 1 : remplacement dans l’équation du plan.**

  $$
  \begin{aligned}
  x - 2y + z - 3 &= 2t - 2(1 + t) + 4 - 3 \\
  &= 2t - 2 - 2t + 1 \\
  &= -1.
  \end{aligned}
  $$

  **Étape 2 : résolution du système.**

  $$
  \begin{cases} x = 2t \\ y = 1 + t \\ z = 4 \\ x - 2y + z - 3 = 0 \end{cases}
  \iff
  \begin{cases} x = 2t \\ y = 1 + t \\ z = 4 \\ -1 = 0 \end{cases}
  $$

  La dernière équation est impossible : le système n’a aucune solution.

  **Conclusion.** La droite $d_2$ ne rencontre pas le plan : elle est **strictement parallèle** à $\mathcal{P}$.

  *Vérification :* son vecteur directeur $(2\,;\,1\,;\,0)$ est orthogonal au vecteur normal $\vec{n}(1\,;\,-2\,;\,1)$, car $2 - 2 + 0 = 0$.

  **3.** **Étape 1 : remplacement dans l’équation du plan.**

  $$
  \begin{aligned}
  x - 2y + z - 3 &= (3 + t) - 2t + t - 3 \\
  &= 0.
  \end{aligned}
  $$

  **Étape 2 : résolution du système.**

  $$
  \begin{cases} x = 3 + t \\ y = t \\ z = t \\ x - 2y + z - 3 = 0 \end{cases}
  \iff
  \begin{cases} x = 3 + t \\ y = t \\ z = t \\ 0 = 0 \end{cases}
  $$

  La dernière équation est toujours vraie : tout réel $t$ convient.

  **Conclusion.** Tous les points de $d_3$ sont dans le plan : la droite $d_3$ est **contenue** dans $\mathcal{P}$.

  > **4. Démarche.** On écrit que le vecteur directeur est orthogonal au vecteur normal ; puis on teste un point de la droite.

  **Étape 1 : parallélisme.** Un vecteur directeur de $\Delta_m$ est $\vec{u}(m\,;\,1\,;\,1)$, et $\vec{n}(1\,;\,-2\,;\,1)$ est normal à $\mathcal{P}$ :

  $$
  \vec{u} \cdot \vec{n} = m - 2 + 1 = m - 1.
  $$

  La droite est parallèle à $\mathcal{P}$ si et seulement si $m - 1 = 0$, c’est-à-dire $m = 1$.

  **Étape 2 : contenue ou non ?** Pour $t = 0$, on obtient le point $(1\,;\,0\,;\,2)$ de $\Delta_1$. Il vérifie $1 - 0 + 2 - 3 = 0$ : il appartient à $\mathcal{P}$.

  **Conclusion.** La droite $\Delta_m$ est parallèle à $\mathcal{P}$ seulement pour $m = 1$. Comme $\Delta_1$ a un point dans $\mathcal{P}$, elle est alors contenue dans $\mathcal{P}$.

  **À retenir.** Pour l’intersection d’une droite paramétrée et d’un plan défini par une équation, on remplace et on résout en $t$. Le critère $\vec{u} \cdot \vec{n} = 0$ caractérise les droites parallèles au plan ; un point commun décide ensuite entre « contenue » et « strictement parallèle ».
---
