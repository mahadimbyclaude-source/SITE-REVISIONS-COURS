---
titre: Systèmes symétriques
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - systemes-equations
  - Second degré (Première)
ordre: 3

enonce: |
  Un système est **symétrique** quand il ne change pas si on échange les inconnues. On le résout souvent avec la somme $S = x + y$ et le produit $P = xy$.

  **Partie A**

  1. Montrer que $x^2 + y^2 = S^2 - 2P$ et que $x^3 + y^3 = S^3 - 3PS$.
  2. Résoudre dans $\R^2$ le système $\begin{cases} x^2 + y^2 = 25 \\ xy = 12 \end{cases}$.
  3. Résoudre dans $\R^2$ le système $\begin{cases} x + y = 5 \\ x^3 + y^3 = 35 \end{cases}$.
  4. Résoudre dans $\R^2$ le système $\begin{cases} x^2 + xy + y^2 = 7 \\ x + xy + y = 5 \end{cases}$.

  **Partie B. Trois inconnues**

  On cherche les triplets de réels $(x\,;\,y\,;\,z)$ tels que
  $$
  \begin{cases} x + y + z = 6 \\ xy + yz + zx = 11 \\ xyz = 6 \end{cases}
  $$

  5. Développer $(X - x)(X - y)(X - z)$.
  6. En déduire que $(x\,;\,y\,;\,z)$ est solution du système si et seulement si, pour tout réel $X$, $(X - x)(X - y)(X - z) = X^3 - 6X^2 + 11X - 6$.
  7. Vérifier que $X^3 - 6X^2 + 11X - 6 = (X - 1)(X - 2)(X - 3)$, puis résoudre le système.

indices:
  - |
    Question 1 : développe $(x + y)^2$ et $(x + y)^3$. Question 2 : calcule d’abord $(x + y)^2$ et $(x - y)^2$. Questions 3 et 4 : traduis chaque équation avec $S$ et $P$, résous en $S$ et $P$, puis cherche $x$ et $y$ avec $X^2 - SX + P = 0$.
  - |
    Question 4 : $S^2 - P = 7$ et $S + P = 5$, donc $S^2 + S - 12 = 0$. Garde seulement les couples $(S\,;\,P)$ pour lesquels $X^2 - SX + P = 0$ a des solutions réelles. Question 6 : deux polynômes égaux pour tout réel $X$ ont les mêmes coefficients. Question 7 : remplace $X$ par $1$, puis par $2$, puis par $3$ dans l’égalité $(X - x)(X - y)(X - z) = (X - 1)(X - 2)(X - 3)$.

correction: |
  > **1. Démarche.** On développe les puissances de $x + y$ et on isole ce qu’on cherche.

  $S^2 = x^2 + 2xy + y^2$, donc $x^2 + y^2 = S^2 - 2P$. Et $S^3 = x^3 + 3x^2y + 3xy^2 + y^3 = x^3 + y^3 + 3xy(x + y)$, donc $x^3 + y^3 = S^3 - 3PS$.

  > **2. Démarche.** On calcule le carré de la somme et le carré de la différence.

  $(x + y)^2 = 25 + 24 = 49$ et $(x - y)^2 = 25 - 24 = 1$. Donc $x + y = \pm 7$ et $x - y = \pm 1$, ce qui donne quatre systèmes linéaires :

  - $x + y = 7$, $x - y = 1$ : $(4\,;\,3)$ ;
  - $x + y = 7$, $x - y = -1$ : $(3\,;\,4)$ ;
  - $x + y = -7$, $x - y = 1$ : $(-3\,;\,-4)$ ;
  - $x + y = -7$, $x - y = -1$ : $(-4\,;\,-3)$.

  On vérifie que les quatre couples conviennent ($16 + 9 = 25$ et $4 \times 3 = 12$). Il y a quatre solutions.

  > **3. Démarche.** On traduit la seconde équation avec $S$ et $P$ grâce à la question 1.

  $S = 5$ et $S^3 - 3PS = 35$, donc $125 - 15P = 35$ et $P = 6$. Alors $x$ et $y$ sont les solutions de $X^2 - 5X + 6 = 0$, c’est-à-dire $2$ et $3$. Les solutions sont $(2\,;\,3)$ et $(3\,;\,2)$.

  > **4. Démarche.** Avec $S$ et $P$, le système devient $S^2 - P = 7$ et $S + P = 5$ ; on le résout, puis on revient à $x$ et $y$.

  Comme $x^2 + xy + y^2 = S^2 - P$, on a $P = 5 - S$ et $S^2 + S - 5 = 7$, soit $S^2 + S - 12 = 0$ : $S = 3$ ou $S = -4$.

  - Si $S = 3$, $P = 2$ : $X^2 - 3X + 2 = 0$ a pour solutions $1$ et $2$, d’où $(1\,;\,2)$ et $(2\,;\,1)$.
  - Si $S = -4$, $P = 9$ : $X^2 + 4X + 9 = 0$ a pour discriminant $16 - 36 < 0$, donc pas de solution réelle.

  Vérification : $1 + 2 + 4 = 7$ et $1 + 2 + 2 = 5$. Les solutions sont $(1\,;\,2)$ et $(2\,;\,1)$.

  > **5. Démarche.** On développe en deux étapes.

  $(X - x)(X - y) = X^2 - (x + y)X + xy$, puis

  $$
  (X - x)(X - y)(X - z) = X^3 - (x + y + z)X^2 + (xy + yz + zx)X - xyz.
  $$

  > **6. Démarche.** On compare les coefficients du développement de la question 5 avec ceux du système.

  Si $(x\,;\,y\,;\,z)$ est solution, on remplace $x + y + z$, $xy + yz + zx$ et $xyz$ par $6$, $11$ et $6$ dans la question 5 : $(X - x)(X - y)(X - z) = X^3 - 6X^2 + 11X - 6$ pour tout réel $X$. Réciproquement, si cette égalité est vraie pour tout $X$, les deux polynômes ont les mêmes coefficients : $x + y + z = 6$, $xy + yz + zx = 11$ et $xyz = 6$.

  > **7. Démarche.** On développe le produit proposé, puis on applique la question 6.

  $(X - 1)(X - 2) = X^2 - 3X + 2$, puis $(X^2 - 3X + 2)(X - 3) = X^3 - 6X^2 + 11X - 6$.

  Si $(x\,;\,y\,;\,z)$ est solution, $(X - x)(X - y)(X - z) = (X - 1)(X - 2)(X - 3)$ pour tout $X$. Avec $X = 1$, le membre de droite est nul, donc $(1 - x)(1 - y)(1 - z) = 0$ : l’un des trois nombres vaut $1$. De même avec $X = 2$ et $X = 3$ : l’un vaut $2$ et l’un vaut $3$. Comme il n’y a que trois nombres, $(x\,;\,y\,;\,z)$ est une permutation de $(1\,;\,2\,;\,3)$. Réciproquement, ces six triplets conviennent ($1 + 2 + 3 = 6$, $2 + 6 + 3 = 11$, $1 \times 2 \times 3 = 6$). Le système a $6$ solutions : $(1\,;\,2\,;\,3)$, $(1\,;\,3\,;\,2)$, $(2\,;\,1\,;\,3)$, $(2\,;\,3\,;\,1)$, $(3\,;\,1\,;\,2)$ et $(3\,;\,2\,;\,1)$.

  **À retenir.** Pour un système symétrique, on change d’inconnues : avec la somme et le produit (et, pour trois inconnues, la somme des produits deux à deux), on se ramène à des équations polynomiales dont $x$, $y$, $z$ sont les racines.
---
