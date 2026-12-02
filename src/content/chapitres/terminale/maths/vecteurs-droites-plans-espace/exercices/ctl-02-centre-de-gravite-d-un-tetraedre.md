---
titre: Le centre de gravité d’un tétraèdre
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - vecteurs-droites-plans-espace
ordre: 2

enonce: |
  $ABCD$ est un tétraèdre. On appelle **médiane** du tétraèdre une droite qui joint un sommet au centre de gravité de la face opposée.

  On rappelle que le centre de gravité $G_1$ du triangle $BCD$ est l’unique point tel que $\overrightarrow{G_1B} + \overrightarrow{G_1C} + \overrightarrow{G_1D} = \vec{0}$.

  1. En introduisant le point $A$ par la relation de Chasles, montrer que $\overrightarrow{AG_1} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.
  2. Justifier que $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$ est un repère de l’espace. Dans ce repère, donner les coordonnées de $A$, $B$, $C$, $D$, puis de $G_1$.
  3. On définit le point $G$ par $\overrightarrow{AG} = \dfrac{3}{4}\overrightarrow{AG_1}$. Donner ses coordonnées.
  4. On note $G_2$ le centre de gravité du triangle $ACD$. Justifier que $G_2\left(0\,;\,\dfrac{1}{3}\,;\,\dfrac{1}{3}\right)$, puis montrer que $B$, $G$, $G_2$ sont alignés et que $\overrightarrow{BG} = \dfrac{3}{4}\overrightarrow{BG_2}$.
  5. Sans nouveau calcul, que peut-on dire des quatre médianes du tétraèdre ?
  6. $I$ et $J$ sont les milieux de $[AB]$ et $[CD]$. Montrer que $G$ est le milieu de $[IJ]$.
  7. Un élève calcule $AG = \sqrt{\left(\frac{1}{4}\right)^2 + \left(\frac{1}{4}\right)^2 + \left(\frac{1}{4}\right)^2}$. Pourquoi ce calcul est-il faux en général ?

indices:
  - |
    Question 1 : $\overrightarrow{G_1B} = \overrightarrow{G_1A} + \overrightarrow{AB}$, et de même pour $C$ et $D$ ; additionne. Question 2 : les quatre sommets d’un tétraèdre ne sont pas coplanaires. Dans ce repère, $B(1\,;\,0\,;\,0)$.
  - |
    Question 4 : la formule de la question 1, appliquée au triangle $ACD$ depuis l’origine, donne les coordonnées de $G_2$ comme moyenne de celles de $A$, $C$, $D$. Question 7 : la formule de la distance ne vaut que dans un repère orthonormé.

correction: |
  > **1. Démarche.** On fait apparaître $A$ dans chacun des trois vecteurs de la relation, puis on isole $\overrightarrow{AG_1}$.

  $$
  \vec{0} = \overrightarrow{G_1A} + \overrightarrow{AB} + \overrightarrow{G_1A} + \overrightarrow{AC} + \overrightarrow{G_1A} + \overrightarrow{AD} = 3\overrightarrow{G_1A} + \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}.
  $$

  Donc $3\overrightarrow{AG_1} = \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}$, d’où la formule.

  > **2. Démarche.** Un repère est formé d’un point et de trois vecteurs non coplanaires.

  $ABCD$ est un tétraèdre, donc $A$, $B$, $C$, $D$ ne sont pas coplanaires : les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ ne sont pas coplanaires et forment une base. Dans ce repère : $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(0\,;\,1\,;\,0)$, $D(0\,;\,0\,;\,1)$, et d’après la question 1, $G_1\left(\dfrac{1}{3}\,;\,\dfrac{1}{3}\,;\,\dfrac{1}{3}\right)$.

  > **3. Démarche.** Multiplier un vecteur par un réel multiplie ses coordonnées.

  $\overrightarrow{AG} = \dfrac{3}{4}\overrightarrow{AG_1}$, donc $G\left(\dfrac{1}{4}\,;\,\dfrac{1}{4}\,;\,\dfrac{1}{4}\right)$.

  > **4. Démarche.** On applique au triangle $ACD$ le résultat de la question 1 (avec un point quelconque à la place de $A$, la preuve est la même) : les coordonnées du centre de gravité sont les moyennes des coordonnées des sommets. On compare ensuite $\overrightarrow{BG}$ et $\overrightarrow{BG_2}$.

  $G_2\left(\dfrac{0 + 0 + 0}{3}\,;\,\dfrac{0 + 1 + 0}{3}\,;\,\dfrac{0 + 0 + 1}{3}\right) = \left(0\,;\,\dfrac{1}{3}\,;\,\dfrac{1}{3}\right)$.

  $\overrightarrow{BG_2}\left(-1\,;\,\dfrac{1}{3}\,;\,\dfrac{1}{3}\right)$ et $\overrightarrow{BG}\left(-\dfrac{3}{4}\,;\,\dfrac{1}{4}\,;\,\dfrac{1}{4}\right)$. On a bien $\overrightarrow{BG} = \dfrac{3}{4}\overrightarrow{BG_2}$ : les vecteurs sont colinéaires, donc $B$, $G$, $G_2$ sont alignés.

  > **5. Démarche.** Les quatre sommets jouent des rôles symétriques : le calcul fait pour $A$ et $B$ se refait à l’identique pour $C$ et $D$.

  Le point $G$ appartient à la médiane issue de $A$ (question 3) et à celle issue de $B$ (question 4). Par symétrie des rôles, il appartient aussi aux médianes issues de $C$ et $D$ : les quatre médianes sont **concourantes** en $G$, situé aux trois quarts de chaque médiane en partant du sommet. C’est le centre de gravité du tétraèdre.

  > **6. Démarche.** Coordonnées des milieux, puis milieu de $[IJ]$.

  $I\left(\dfrac{1}{2}\,;\,0\,;\,0\right)$ et $J\left(0\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$, donc le milieu de $[IJ]$ a pour coordonnées $\left(\dfrac{1}{4}\,;\,\dfrac{1}{4}\,;\,\dfrac{1}{4}\right)$ : c’est $G$.

  > **7. Démarche.** On se demande dans quel type de repère la formule $\sqrt{x^2 + y^2 + z^2}$ est valable.

  Cette formule n’est valable que dans un repère **orthonormé**. Ici, les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ ne sont en général ni de même longueur, ni orthogonaux : le calcul n’a pas de sens. (Les coordonnées restent utiles pour les milieux, l’alignement et la coplanarité, qui ne dépendent pas des longueurs.)

  **À retenir.** Un repère adapté à la figure, ici $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$, simplifie beaucoup les calculs d’alignement, de milieux et de coplanarité. Mais un tel repère n’est pas orthonormé : on ne peut pas y calculer de distances.
---
