---
titre: Écrire et lire une représentation paramétrique
type: application
notion: Représentation paramétrique
difficulte: Facile
ordre: 9

enonce: |
  L’espace est muni d’un repère.

  1. Donner une représentation paramétrique de la droite $d_1$ passant par $A(2\,;\,-1\,;\,3)$ et de vecteur directeur $\vec{u}(1\,;\,4\,;\,-2)$.
  2. On donne $B(1\,;\,0\,;\,2)$ et $C(3\,;\,1\,;\,0)$. Donner une représentation paramétrique de la droite $(BC)$.
  3. La droite $d_2$ a pour représentation paramétrique $\begin{cases} x = -1 + 3t \\ y = 2 \\ z = 5t \end{cases}$ ($t \in \R$). Donner un point et un vecteur directeur de $d_2$, puis un deuxième point de $d_2$.
  4. Les points $P(7\,;\,3\,;\,-4)$ et $Q(5\,;\,2\,;\,-1)$ appartiennent-ils à la droite $(BC)$ ?

indices:
  - |
    La droite passant par $A(x_A\,;\,y_A\,;\,z_A)$ de vecteur directeur $\vec{u}(a\,;\,b\,;\,c)$ a pour représentation $x = x_A + at$, $y = y_A + bt$, $z = z_A + ct$. Pour la droite $(BC)$, prends $B$ comme point et $\overrightarrow{BC}$ comme vecteur directeur.
  - |
    Le point s’obtient pour $t = 0$, le vecteur directeur est formé des coefficients de $t$ (y compris $0$ quand $t$ n’apparaît pas). Pour la question 4, tire $t$ de la première équation et vérifie les deux autres.

correction: |
  > **1. Démarche.** On remplace dans la forme générale les coordonnées du point et du vecteur directeur.

  $$
  d_1 : \begin{cases} x = 2 + t \\ y = -1 + 4t \\ z = 3 - 2t \end{cases} \qquad (t \in \R).
  $$

  > **2. Démarche.** Il faut un point et un vecteur directeur : on prend $B$ et $\overrightarrow{BC}$.

  $\overrightarrow{BC}(2\,;\,1\,;\,-2)$, d’où

  $$
  (BC) : \begin{cases} x = 1 + 2t \\ y = t \\ z = 2 - 2t \end{cases} \qquad (t \in \R).
  $$

  > **3. Démarche.** On lit le point pour $t = 0$ et les coefficients de $t$. Un autre point s’obtient avec une autre valeur de $t$.

  Pour $t = 0$ : le point $(-1\,;\,2\,;\,0)$. Un vecteur directeur est $(3\,;\,0\,;\,5)$ : $y$ ne dépend pas de $t$, donc la deuxième coordonnée est $0$. Pour $t = 1$, on obtient un autre point : $(2\,;\,2\,;\,5)$.

  > **4. Démarche.** Le point est sur la droite s’il existe **un même** $t$ qui donne ses trois coordonnées.

  - Pour $P$ : $7 = 1 + 2t$ donne $t = 3$. Alors $y = 3$ et $z = 2 - 6 = -4$ : ce sont bien les coordonnées de $P$. Donc $P \in (BC)$.
  - Pour $Q$ : $5 = 1 + 2t$ donne $t = 2$. Alors $y = 2$, mais $z = 2 - 4 = -2 \neq -1$. Donc $Q \notin (BC)$.

  **À retenir.** Une représentation paramétrique se construit avec un point et un vecteur directeur, et se lit de la même façon : point pour $t = 0$, vecteur = coefficients de $t$. Pour tester un point, une seule valeur de $t$ doit convenir dans les trois équations.
---
