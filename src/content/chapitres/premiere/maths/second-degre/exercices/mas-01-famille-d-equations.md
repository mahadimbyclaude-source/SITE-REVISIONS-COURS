---
titre: Une famille d’équations sous toutes les coutures
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - second-degre
ordre: 1
enonce: |
  Pour tout réel $m$, on considère l’équation d’inconnue réelle $x$ :

  $$
  (E_m) : \quad x^2 - mx + m + 3 = 0,
  $$

  et on note $\mathcal{P}_m$ la parabole qui représente la fonction $f_m : x \mapsto x^2 - mx + m + 3$.

  1. Montrer que le discriminant de $(E_m)$ est $\Delta_m = (m - 6)(m + 2)$. En déduire, selon les valeurs de $m$, le nombre de solutions de $(E_m)$.
  2. Dans cette question, $m < -2$ ou $m > 6$, et on note $x_1$ et $x_2$ les deux solutions de $(E_m)$.
     1. Exprimer $x_1 + x_2$ et $x_1 x_2$ en fonction de $m$. Montrer que $(x_1 - 1)(x_2 - 1) = 4$, quelle que soit la valeur de $m$.
     2. Déterminer les valeurs de $m$ pour lesquelles les deux solutions sont strictement positives, puis celles pour lesquelles elles sont de signes contraires, puis celles pour lesquelles elles sont strictement négatives.
     3. Les deux solutions peuvent-elles être opposées ?
     4. Déterminer la ou les valeurs de $m$ pour lesquelles $x_1^2 + x_2^2 = 9$.
  3. Montrer que toutes les paraboles $\mathcal{P}_m$ passent par un même point $A$, dont on donnera les coordonnées. Deux paraboles $\mathcal{P}_m$ et $\mathcal{P}_{m'}$ distinctes ont-elles d’autres points communs ?
  4. Déterminer les valeurs de $m$ pour lesquelles le sommet de $\mathcal{P}_m$ est sur l’axe des abscisses, puis celles pour lesquelles $\mathcal{P}_m$ est entièrement située au-dessus de cet axe.
indices:
  - |
    Piste générale : ici $a = 1$, $b = -m$ et $c = m + 3$. Le discriminant $\Delta_m$ est lui-même un trinôme en $m$ : étudie son signe. Pour le signe des solutions sans les calculer, utilise leur somme $S = -\dfrac{b}{a}$ et leur produit $P = \dfrac{c}{a}$ : deux nombres sont de même signe si et seulement si leur produit est positif.
  - |
    Plus précis : $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$. Attention, les valeurs de $m$ trouvées ne conviennent que si $(E_m)$ a bien deux solutions. Pour la question 3, écris $f_m(x) = x^2 + 3 - m(x - 1)$ : pour quelle valeur de $x$ le paramètre $m$ disparaît-il ?
correction: |
  > **1. Démarche.** On calcule $\Delta_m = b^2 - 4ac$, puis on étudie son signe comme celui d’un trinôme en $m$.

  **Étape 1 : discriminant.** On a $a = 1$, $b = -m$ et $c = m + 3$ :

  $$
  \begin{aligned}
  \Delta_m &= (-m)^2 - 4 \times 1 \times (m + 3) \\
  &= m^2 - 4m - 12.
  \end{aligned}
  $$

  **Étape 2 : factorisation.** On développe le produit proposé :

  $$
  \begin{aligned}
  (m - 6)(m + 2) &= m^2 + 2m - 6m - 12 \\
  &= m^2 - 4m - 12 \\
  &= \Delta_m.
  \end{aligned}
  $$

  **Étape 3 : signe.** $\Delta_m$ est un trinôme en $m$, de racines $-2$ et $6$. Son coefficient dominant $1$ est positif, donc il est positif à l’extérieur des racines :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  m & -\infty & & -2 & & 6 & & +\infty \\
  \hline
  \Delta_m & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  **Conclusion.**

  - Si $m < -2$ ou $m > 6$, $\Delta_m > 0$ : $(E_m)$ a deux solutions.
  - Si $m = -2$ ou $m = 6$, $\Delta_m = 0$ : $(E_m)$ a une seule solution, $x_0 = \dfrac{m}{2}$, soit $-1$ ou $3$.
  - Si $-2 < m < 6$, $\Delta_m < 0$ : $(E_m)$ n’a pas de solution.

  > **2.a. Démarche.** On utilise les formules de la somme et du produit des racines, puis on développe $(x_1 - 1)(x_2 - 1)$ pour faire apparaître $x_1 + x_2$ et $x_1x_2$.

  $$
  x_1 + x_2 = -\frac{b}{a} = m
  $$

  et

  $$
  x_1 x_2 = \frac{c}{a} = m + 3.
  $$

  $$
  \begin{aligned}
  (x_1 - 1)(x_2 - 1) &= x_1x_2 - (x_1 + x_2) + 1 \\
  &= (m + 3) - m + 1 \\
  &= 4.
  \end{aligned}
  $$

  > **2.b. Démarche.** Deux nombres non nuls sont de même signe si et seulement si leur produit est strictement positif ; ils sont alors tous deux positifs si leur somme est positive, tous deux négatifs sinon. On croise ensuite avec la condition $m < -2$ ou $m > 6$.

  **Étape 1 : traduire avec la somme et le produit.**

  - **Strictement positives** : il faut $x_1x_2 = m + 3 > 0$ et $x_1 + x_2 = m > 0$, c’est-à-dire $m > 0$. Avec la condition de la question : $m > 6$.
  - **De signes contraires** : il faut $x_1x_2 = m + 3 < 0$, c’est-à-dire $m < -3$. Ces valeurs vérifient bien $m < -2$ : la condition est $m < -3$.
  - **Strictement négatives** : il faut $m + 3 > 0$ et $m < 0$, c’est-à-dire $-3 < m < 0$. Avec la condition de la question : $-3 < m < -2$.

  **Étape 2 : le cas particulier $m = -3$.** Pour $m = -3$, le produit est nul : les solutions sont $0$ et $-3$.

  > **2.c. Démarche.** Deux nombres sont opposés si et seulement si leur somme est nulle.

  $x_1 + x_2 = 0$ donne $m = 0$. Mais $m = 0$ vérifie $-2 < m < 6$ : l’équation $(E_0)$, c’est-à-dire $x^2 + 3 = 0$, n’a pas de solution. Les deux solutions ne peuvent donc **jamais** être opposées.

  > **2.d. Démarche.** On exprime $x_1^2 + x_2^2$ avec la somme et le produit, on résout l’équation obtenue en $m$, puis on garde seulement les valeurs pour lesquelles $(E_m)$ a bien deux solutions.

  **Étape 1 : exprimer $x_1^2 + x_2^2$ avec $m$.**

  $$
  \begin{aligned}
  x_1^2 + x_2^2 &= (x_1 + x_2)^2 - 2x_1x_2 \\
  &= m^2 - 2(m + 3) \\
  &= m^2 - 2m - 6.
  \end{aligned}
  $$

  **Étape 2 : résoudre l’équation en $m$.**

  $$
  \begin{aligned}
  & m^2 - 2m - 6 = 9 \\
  \iff\ & m^2 - 2m - 15 = 0.
  \end{aligned}
  $$

  Le discriminant vaut $4 + 60 = 64$, d’où $m = \dfrac{2 - 8}{2} = -3$ ou $m = \dfrac{2 + 8}{2} = 5$.

  **Étape 3 : vérifier que les solutions existent.**

  - $m = 5$ est **à rejeter** : $-2 < 5 < 6$, donc $(E_5)$ n’a pas de solution.
  - $m = -3$ convient, car $-3 < -2$. Vérification : $(E_{-3})$ s’écrit $x^2 + 3x = 0$, soit $x(x + 3) = 0$. Ses solutions sont $0$ et $-3$, et $0^2 + (-3)^2 = 9$.

  **Conclusion.** La seule valeur est $m = -3$.

  > **3. Démarche.** Un point commun à toutes les paraboles a une ordonnée qui ne dépend pas de $m$. On regroupe donc les termes en $m$.

  **Étape 1 : regrouper les termes qui contiennent $m$.**

  $$
  f_m(x) = x^2 + 3 - m(x - 1).
  $$

  **Étape 2 : un point commun à toutes les paraboles.** Pour $x = 1$, $f_m(1) = 1 + 3 - 0 = 4$, quelle que soit la valeur de $m$ : toutes les paraboles passent par $A(1 \,;\, 4)$.

  **Étape 3 : c’est le seul.** Soit $m \neq m'$. Un point $M(x \,;\, y)$ est commun à $\mathcal{P}_m$ et $\mathcal{P}_{m'}$ si et seulement si ses coordonnées vérifient les deux équations. On garde la première et on remplace la seconde par la différence des deux, $f_m(x) - f_{m'}(x) = -m(x - 1) + m'(x - 1) = (m' - m)(x - 1)$ :

  $$
  \begin{aligned}
  & \begin{cases} y = f_m(x) \\ y = f_{m'}(x) \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = f_m(x) \\ (m' - m)(x - 1) = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 1 \\ y = f_m(1) = 4 \end{cases}
  \end{aligned}
  $$

  On a divisé par $m' - m$, qui n’est pas nul.

  **Conclusion.** Toutes les paraboles passent par $A(1 \,;\, 4)$, et c’est le **seul** point commun à deux paraboles distinctes.

  > **4. Démarche.** Le sommet de $\mathcal{P}_m$ correspond au minimum de $f_m$ (car $a = 1 > 0$). Il est sur l’axe des abscisses si et seulement si ce minimum vaut $0$, c’est-à-dire si $(E_m)$ a une seule solution. La parabole est au-dessus de l’axe si et seulement si $f_m$ est strictement positive, c’est-à-dire si $\Delta_m < 0$.

  - Sommet sur l’axe des abscisses : $\Delta_m = 0$, soit $m = -2$ ou $m = 6$. Les sommets sont alors $(-1 \,;\, 0)$ et $(3 \,;\, 0)$.
  - Parabole entièrement au-dessus de l’axe : $\Delta_m < 0$, soit $-2 < m < 6$.

  **À retenir.** La somme $S$ et le produit $P$ des racines permettent de connaître leur signe et de calculer des expressions comme $x_1^2 + x_2^2$ sans calculer les racines. Mais ces formules supposent que les racines **existent** : chaque valeur du paramètre trouvée ainsi doit être confrontée à la condition $\Delta > 0$.
---
