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

  $\overrightarrow{AB}(-1\,;\,2\,;\,0)$ et $\overrightarrow{AC}(-1\,;\,0\,;\,3)$. S’ils étaient colinéaires, on aurait $\overrightarrow{AC} = k\overrightarrow{AB}$ ; la deuxième coordonnée donnerait $0 = 2k$, soit $k = 0$, et la troisième $3 = 0$ : impossible. Les points ne sont pas alignés, ils définissent un plan.

  > **2. Démarche.** On cherche $a$ et $b$ tels que $\overrightarrow{AD} = a\overrightarrow{AB} + b\overrightarrow{AC}$ : on résout avec deux équations et on teste la troisième.

  $\overrightarrow{AD}(-2\,;\,2\,;\,3)$. Le système s’écrit

  $$
  \begin{cases} -2 = -a - b \\ 2 = 2a \\ 3 = 3b \end{cases}
  \iff
  \begin{cases} -2 = -a - b \\ a = 1 \\ b = 1 \end{cases}
  $$

  Les deux dernières équations donnent $a = 1$ et $b = 1$ ; la première est vérifiée : $-1 - 1 = -2$. Le système a donc une solution. Donc $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{AC}$, et $D \in (ABC)$.

  $\overrightarrow{AD'}(1\,;\,2\,;\,3)$ : les deux dernières équations donnent encore $a = b = 1$, mais la première donnerait $1 = -2$ : faux. Donc $D' \notin (ABC)$.

  > **3. Démarche.** Même méthode ; cette fois, on utilise les deux équations sans inconnue $z$ pour trouver $a$ et $b$, puis la troisième donne $z$.

  $\overrightarrow{AE}(0\,;\,1\,;\,z)$ :

  $$
  \begin{cases} 0 = -a - b \\ 1 = 2a \\ z = 3b \end{cases}
  \iff
  \begin{cases} b = -a \\ a = \dfrac{1}{2} \\ z = 3b \end{cases}
  \iff
  \begin{cases} a = \dfrac{1}{2} \\ b = -\dfrac{1}{2} \\ z = -\dfrac{3}{2} \end{cases}
  $$

  La deuxième équation donne $a$, la première $b$, et la troisième $z$. Le point cherché est $E\left(1\,;\,1\,;\,-\dfrac{3}{2}\right)$.

  > **4. Démarche.** $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires (la première coordonnée imposerait $k = 1$, puis $1 \neq 2$). On cherche donc si $\vec{w} = a\vec{u} + b\vec{v}$.

  On remplace la deuxième équation par sa différence avec la première ($L_2 \leftarrow L_2 - L_1$) :

  $$
  \begin{cases} 1 = a + b \\ 3 = a + 2b \\ 5 = a + 3b \end{cases}
  \iff
  \begin{cases} a + b = 1 \\ b = 2 \\ a + 3b = 5 \end{cases}
  \iff
  \begin{cases} a = -1 \\ b = 2 \\ -1 + 3 \times 2 = 5 \end{cases}
  $$

  La troisième équation est vérifiée : le système a une solution, $a = -1$ et $b = 2$. Donc $\vec{w} = -\vec{u} + 2\vec{v}$ : les trois vecteurs sont coplanaires.

  **À retenir.** Un point $M$ est dans le plan $(ABC)$ si et seulement si $\overrightarrow{AM} = a\overrightarrow{AB} + b\overrightarrow{AC}$. En coordonnées, on obtient trois équations à deux inconnues : on résout avec deux d’entre elles, et c’est la troisième qui décide.
---
