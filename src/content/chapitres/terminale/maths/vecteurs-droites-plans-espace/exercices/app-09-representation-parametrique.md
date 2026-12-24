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

  La forme générale, pour un point $A(x_A\,;\,y_A\,;\,z_A)$ et un vecteur $\vec{u}(a\,;\,b\,;\,c)$, est $x = x_A + at$, $y = y_A + bt$, $z = z_A + ct$. On remplace :

  $$
  d_1 : \begin{cases} x = 2 + t \\ y = -1 + 4t \\ z = 3 - 2t \end{cases} \qquad (t \in \R).
  $$

  > **2. Démarche.** Il faut un point et un vecteur directeur : on prend $B$ et $\overrightarrow{BC}$.

  **Étape 1 : vecteur directeur.** $\overrightarrow{BC}$ a pour coordonnées $(3 - 1\,;\,1 - 0\,;\,0 - 2)$, soit $(2\,;\,1\,;\,-2)$.

  **Étape 2 : représentation paramétrique.** Avec le point $B(1\,;\,0\,;\,2)$ :

  $$
  (BC) : \begin{cases} x = 1 + 2t \\ y = t \\ z = 2 - 2t \end{cases} \qquad (t \in \R).
  $$

  *Vérification :* pour $t = 1$, on obtient $(3\,;\,1\,;\,0)$, c’est bien $C$.

  > **3. Démarche.** On lit le point pour $t = 0$ et les coefficients de $t$. Un autre point s’obtient avec une autre valeur de $t$.

  **Étape 1 : un point.** Pour $t = 0$, on obtient le point $(-1\,;\,2\,;\,0)$.

  **Étape 2 : un vecteur directeur.** On lit les coefficients de $t$ : $(3\,;\,0\,;\,5)$. La deuxième coordonnée est $0$, car $y$ ne dépend pas de $t$.

  **Étape 3 : un deuxième point.** Pour $t = 1$, on obtient le point $(2\,;\,2\,;\,5)$.

  > **4. Démarche.** Le point est sur la droite s’il existe **un même** $t$ qui donne ses trois coordonnées.

  **Étape 1 : point $P(7\,;\,3\,;\,-4)$.** L’abscisse donne $7 = 1 + 2t$, donc $t = 3$. On teste les deux autres coordonnées avec $t = 3$ : $y = 3$ et $z = 2 - 6 = -4$. Elles conviennent.

  **Étape 2 : point $Q(5\,;\,2\,;\,-1)$.** L’abscisse donne $5 = 1 + 2t$, donc $t = 2$. On teste : $y = 2$ convient, mais $z = 2 - 4 = -2 \neq -1$.

  **Conclusion.** $P \in (BC)$ et $Q \notin (BC)$.

  **À retenir.** Une représentation paramétrique se construit avec un point et un vecteur directeur, et se lit de la même façon : point pour $t = 0$, vecteur = coefficients de $t$. Pour tester un point, une seule valeur de $t$ doit convenir dans les trois équations.
---
