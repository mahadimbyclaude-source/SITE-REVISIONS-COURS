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

  **Étape 1 : introduire $A$.** Avec la relation de Chasles, $\overrightarrow{G_1B} = \overrightarrow{G_1A} + \overrightarrow{AB}$, et de même pour $C$ et $D$ :

  $$
  \begin{aligned}
  \vec{0} &= \overrightarrow{G_1B} + \overrightarrow{G_1C} + \overrightarrow{G_1D} \\
  &= 3\,\overrightarrow{G_1A} + \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}.
  \end{aligned}
  $$

  **Étape 2 : isoler $\overrightarrow{AG_1}$.** Comme $-3\,\overrightarrow{G_1A} = 3\,\overrightarrow{AG_1}$ :

  $$
  3\,\overrightarrow{AG_1} = \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}.
  $$

  **Conclusion.** $\overrightarrow{AG_1} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.

  > **2. Démarche.** Un repère est formé d’un point et de trois vecteurs non coplanaires.

  **Étape 1 : repère.** $ABCD$ est un tétraèdre : ses quatre sommets ne sont pas coplanaires. Les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$ ne sont donc pas coplanaires : ils forment une base, et $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$ est un repère de l’espace.

  **Étape 2 : sommets.** $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(0\,;\,1\,;\,0)$ et $D(0\,;\,0\,;\,1)$.

  **Étape 3 : centre de gravité.** La formule de la question 1 donne directement les coordonnées : $G_1\left(\dfrac{1}{3}\,;\,\dfrac{1}{3}\,;\,\dfrac{1}{3}\right)$.

  > **3. Démarche.** Multiplier un vecteur par un réel multiplie ses coordonnées.

  $A$ est l’origine du repère : les coordonnées de $G$ sont celles de $\overrightarrow{AG} = \dfrac{3}{4}\overrightarrow{AG_1}$. Chacune vaut $\dfrac{3}{4} \times \dfrac{1}{3} = \dfrac{1}{4}$.

  **Conclusion.** $G\left(\dfrac{1}{4}\,;\,\dfrac{1}{4}\,;\,\dfrac{1}{4}\right)$.

  > **4. Démarche.** On applique au triangle $ACD$ le résultat de la question 1 (avec un point quelconque à la place de $A$, la preuve est la même) : les coordonnées du centre de gravité sont les moyennes des coordonnées des sommets. On compare ensuite $\overrightarrow{BG}$ et $\overrightarrow{BG_2}$.

  **Étape 1 : coordonnées de $G_2$.** Ce sont les moyennes des coordonnées de $A$, $C$ et $D$ :

  $$
  G_2\left(\frac{0 + 0 + 0}{3}\,;\,\frac{0 + 1 + 0}{3}\,;\,\frac{0 + 0 + 1}{3}\right), \qquad \text{soit } G_2\left(0\,;\,\frac{1}{3}\,;\,\frac{1}{3}\right).
  $$

  **Étape 2 : vecteurs issus de $B(1\,;\,0\,;\,0)$.**

  $$
  \begin{aligned}
  \overrightarrow{BG_2}&\left(-1\,;\,\frac{1}{3}\,;\,\frac{1}{3}\right) \\
  \overrightarrow{BG}&\left(\frac{1}{4} - 1\,;\,\frac{1}{4}\,;\,\frac{1}{4}\right), \quad \text{soit } \left(-\frac{3}{4}\,;\,\frac{1}{4}\,;\,\frac{1}{4}\right)
  \end{aligned}
  $$

  **Étape 3 : comparaison.** $\dfrac{3}{4} \times (-1) = -\dfrac{3}{4}$ et $\dfrac{3}{4} \times \dfrac{1}{3} = \dfrac{1}{4}$.

  **Conclusion.** $\overrightarrow{BG} = \dfrac{3}{4}\overrightarrow{BG_2}$ : ces vecteurs sont colinéaires, donc $B$, $G$ et $G_2$ sont alignés.

  > **5. Démarche.** Les quatre sommets jouent des rôles symétriques : le calcul fait pour $A$ et $B$ se refait à l’identique pour $C$ et $D$.

  **Étape 1 : deux médianes.** $G$ appartient à la médiane issue de $A$ (question 3) et à la médiane issue de $B$ (question 4).

  **Étape 2 : symétrie des rôles.** On peut refaire le même calcul avec $C$ ou $D$ à la place de $B$ : $G$ appartient aussi aux deux autres médianes.

  **Conclusion.** Les quatre médianes sont **concourantes** en $G$, situé aux trois quarts de chaque médiane en partant du sommet. C’est le centre de gravité du tétraèdre.

  > **6. Démarche.** Coordonnées des milieux, puis milieu de $[IJ]$.

  **Étape 1 : milieux.** $I$ est le milieu de $[AB]$ : $I\left(\dfrac{1}{2}\,;\,0\,;\,0\right)$. $J$ est le milieu de $[CD]$ : $J\left(0\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  **Étape 2 : milieu de $[IJ]$.** On fait la moyenne des coordonnées. Chacune vaut $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.

  **Conclusion.** Le milieu de $[IJ]$ a pour coordonnées $\left(\dfrac{1}{4}\,;\,\dfrac{1}{4}\,;\,\dfrac{1}{4}\right)$ : c’est $G$.

  > **7. Démarche.** On se demande dans quel type de repère la formule $\sqrt{x^2 + y^2 + z^2}$ est valable.

  **Étape 1 : condition de la formule.** $\sqrt{x^2 + y^2 + z^2}$ donne une longueur seulement dans un repère **orthonormé**.

  **Étape 2 : le repère choisi.** Ici, $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$ n’ont en général ni la même longueur, ni des directions orthogonales.

  **Conclusion.** Le repère n’est pas orthonormé en général : le calcul de l’élève est faux. Les coordonnées restent utiles pour les milieux, l’alignement et la coplanarité, qui ne dépendent pas des longueurs.

  **À retenir.** Un repère adapté à la figure, ici $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$, simplifie beaucoup les calculs d’alignement, de milieux et de coplanarité. Mais un tel repère n’est pas orthonormé : on ne peut pas y calculer de distances.
---
