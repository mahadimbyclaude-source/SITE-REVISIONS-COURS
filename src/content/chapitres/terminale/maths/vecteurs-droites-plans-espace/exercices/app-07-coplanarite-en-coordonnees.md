---
titre: Coplanarité en coordonnées
type: application
notion: Plans et coplanarité
difficulte: Moyen
ordre: 7

enonce: |
  L’espace est muni d’un repère. On considère les points $A(1\,;\,0\,;\,0)$, $B(0\,;\,2\,;\,0)$ et $C(0\,;\,0\,;\,3)$.

  1. Justifier que les points $A$, $B$, $C$ définissent un plan.
  2. Le point $D(-1\,;\,2\,;\,3)$ appartient-il au plan $(ABC)$ ? Même question pour $D'(2\,;\,2\,;\,3)$.
  3. Déterminer la cote $z$ du point $E(1\,;\,1\,;\,z)$ pour que $E$ appartienne au plan $(ABC)$.
  4. Les vecteurs $\vec{u}(1\,;\,1\,;\,1)$, $\vec{v}(1\,;\,2\,;\,3)$ et $\vec{w}(1\,;\,3\,;\,5)$ sont-ils coplanaires ?

indices:
  - |
    $M$ appartient au plan $(ABC)$ si et seulement s’il existe deux réels $a$ et $b$ tels que $\overrightarrow{AM} = a\overrightarrow{AB} + b\overrightarrow{AC}$. Cela donne trois équations pour deux inconnues.
  - |
    Résous le système formé par deux équations (choisis les plus simples), puis vérifie si la troisième est satisfaite. Pour la question 3, l’inconnue $z$ n’apparaît que dans une équation : les deux autres donnent $a$ et $b$.

correction: |
  > **1. Démarche.** Trois points définissent un plan s’ils ne sont pas alignés, c’est-à-dire si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires.

  **Étape 1 : vecteurs.** $\overrightarrow{AB}(-1\,;\,2\,;\,0)$ et $\overrightarrow{AC}(-1\,;\,0\,;\,3)$.

  **Étape 2 : non-colinéarité.** Si $\overrightarrow{AC} = k\overrightarrow{AB}$, la deuxième coordonnée donne $0 = 2k$, donc $k = 0$. La troisième donne alors $3 = 0$ : impossible.

  **Conclusion.** Les points $A$, $B$, $C$ ne sont pas alignés : ils définissent un plan.

  > **2. Démarche.** On cherche $a$ et $b$ tels que $\overrightarrow{AD} = a\overrightarrow{AB} + b\overrightarrow{AC}$ : on résout avec deux équations et on teste la troisième.

  **Étape 1 : point $D$.** $\overrightarrow{AD}$ a pour coordonnées $(-2\,;\,2\,;\,3)$. L’égalité $\overrightarrow{AD} = a\overrightarrow{AB} + b\overrightarrow{AC}$ s’écrit :

  $$
  \begin{cases} -2 = -a - b \\ 2 = 2a \\ 3 = 3b \end{cases}
  \iff
  \begin{cases} -2 = -a - b \\ a = 1 \\ b = 1 \end{cases}
  $$

  On teste la première équation : $-1 - 1 = -2$, elle est vérifiée. Donc $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{AC}$ et $D \in (ABC)$.

  **Étape 2 : point $D'$.** $\overrightarrow{AD'}$ a pour coordonnées $(1\,;\,2\,;\,3)$ :

  $$
  \begin{cases} 1 = -a - b \\ 2 = 2a \\ 3 = 3b \end{cases}
  \iff
  \begin{cases} 1 = -a - b \\ a = 1 \\ b = 1 \end{cases}
  $$

  La première équation devient $1 = -2$ : c’est faux. Le système n’a pas de solution.

  **Conclusion.** $D$ appartient au plan $(ABC)$, mais $D'$ n’y appartient pas.

  > **3. Démarche.** Même méthode ; cette fois, on utilise les deux équations sans inconnue $z$ pour trouver $a$ et $b$, puis la troisième donne $z$.

  **Étape 1 : système.** $\overrightarrow{AE}$ a pour coordonnées $(0\,;\,1\,;\,z)$. $E \in (ABC)$ si et seulement s’il existe $a$ et $b$ tels que $\overrightarrow{AE} = a\overrightarrow{AB} + b\overrightarrow{AC}$ :

  $$
  \begin{aligned}
  & \begin{cases} 0 = -a - b \\ 1 = 2a \\ z = 3b \end{cases} \\[6pt]
  \iff\ & \begin{cases} b = -a \\ a = \dfrac{1}{2} \\ z = 3b \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = \dfrac{1}{2} \\[4pt] b = -\dfrac{1}{2} \\[4pt] z = -\dfrac{3}{2} \end{cases}
  \end{aligned}
  $$

  **Étape 2 : ordre du calcul.** La deuxième équation donne $a$, puis la première donne $b$, et enfin la troisième donne $z$.

  **Conclusion.** Le point cherché est $E\left(1\,;\,1\,;\,-\dfrac{3}{2}\right)$.

  > **4. Démarche.** $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires (la première coordonnée imposerait $k = 1$, puis $1 \neq 2$). On cherche donc si $\vec{w} = a\vec{u} + b\vec{v}$.

  On remplace la deuxième équation par sa différence avec la première ($L_2 \leftarrow L_2 - L_1$) :

  $$
  \begin{aligned}
  & \begin{cases} 1 = a + b \\ 3 = a + 2b \\ 5 = a + 3b \end{cases} \\[6pt]
  \iff\ & \begin{cases} a + b = 1 \\ b = 2 \\ a + 3b = 5 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = -1 \\ b = 2 \\ -1 + 3 \times 2 = 5 \end{cases}
  \end{aligned}
  $$

  La troisième équation est vérifiée : le système a une solution, $a = -1$ et $b = 2$. Donc $\vec{w} = -\vec{u} + 2\vec{v}$ : les trois vecteurs sont coplanaires.

  **À retenir.** Un point $M$ est dans le plan $(ABC)$ si et seulement si $\overrightarrow{AM} = a\overrightarrow{AB} + b\overrightarrow{AC}$. En coordonnées, on obtient trois équations à deux inconnues : on résout avec deux d’entre elles, et c’est la troisième qui décide.
---
