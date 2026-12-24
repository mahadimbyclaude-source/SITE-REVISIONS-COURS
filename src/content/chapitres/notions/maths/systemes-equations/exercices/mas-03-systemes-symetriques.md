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

  On note $S = x + y$ et $P = xy$.

  **Étape 1 : somme des carrés.** On développe $S^2$, puis on isole $x^2 + y^2$ :

  $$
  \begin{aligned}
  S^2 &= x^2 + 2xy + y^2 \\
  &= x^2 + y^2 + 2P,
  \end{aligned}
  $$

  donc $x^2 + y^2 = S^2 - 2P$.

  **Étape 2 : somme des cubes.** On développe $S^3$ :

  $$
  \begin{aligned}
  S^3 &= x^3 + 3x^2y + 3xy^2 + y^3 \\
  &= x^3 + y^3 + 3xy(x + y) \\
  &= x^3 + y^3 + 3PS,
  \end{aligned}
  $$

  donc $x^3 + y^3 = S^3 - 3PS$.

  > **2. Démarche.** On calcule le carré de la somme et le carré de la différence.

  **Étape 1 : somme et différence.** On utilise $x^2 + y^2 = 25$ et $2xy = 24$ :

  $$
  \begin{aligned}
  (x + y)^2 &= x^2 + y^2 + 2xy \\
  &= 25 + 24 \\
  &= 49, \\
  (x - y)^2 &= x^2 + y^2 - 2xy \\
  &= 25 - 24 \\
  &= 1.
  \end{aligned}
  $$

  Donc $x + y = 7$ ou $x + y = -7$, et $x - y = 1$ ou $x - y = -1$.

  **Étape 2 : quatre systèmes.** En additionnant les deux équations, on trouve $2x$, puis $x$ et $y$ :

  $$
  \begin{cases} x + y = 7 \\ x - y = 1 \end{cases}
  \iff
  \begin{cases} x = 4 \\ y = 3 \end{cases}
  $$

  $$
  \begin{cases} x + y = 7 \\ x - y = -1 \end{cases}
  \iff
  \begin{cases} x = 3 \\ y = 4 \end{cases}
  $$

  $$
  \begin{cases} x + y = -7 \\ x - y = 1 \end{cases}
  \iff
  \begin{cases} x = -3 \\ y = -4 \end{cases}
  $$

  $$
  \begin{cases} x + y = -7 \\ x - y = -1 \end{cases}
  \iff
  \begin{cases} x = -4 \\ y = -3 \end{cases}
  $$

  **Étape 3 : vérification.** Dans les quatre cas, $x^2 + y^2 = 16 + 9 = 25$ et $xy = 12$ : les quatre couples conviennent.

  **Conclusion.** Le système a quatre solutions : $(4\,;\,3)$, $(3\,;\,4)$, $(-3\,;\,-4)$ et $(-4\,;\,-3)$.

  > **3. Démarche.** On traduit la seconde équation avec $S$ et $P$ grâce à la question 1.

  **Étape 1 : valeur de $P$.** On a $S = 5$ et, d’après la question 1, $S^3 - 3PS = 35$ :

  $$
  \begin{aligned}
  125 - 15P = 35 &\iff 15P = 90 \\
  &\iff P = 6.
  \end{aligned}
  $$

  **Étape 2 : retour à $x$ et $y$.** Deux nombres de somme $5$ et de produit $6$ sont les solutions de $X^2 - 5X + 6 = 0$. Le discriminant vaut $25 - 24 = 1$, donc les solutions sont $\dfrac{5 - 1}{2} = 2$ et $\dfrac{5 + 1}{2} = 3$.

  **Conclusion.** Les solutions du système sont $(2\,;\,3)$ et $(3\,;\,2)$.

  *Vérification :* $2 + 3 = 5$ et $2^3 + 3^3 = 8 + 27 = 35$.

  > **4. Démarche.** Avec $S$ et $P$, le système devient $S^2 - P = 7$ et $S + P = 5$ ; on le résout, puis on revient à $x$ et $y$.

  **Étape 1 : système en $S$ et $P$.** On a $x^2 + xy + y^2 = S^2 - 2P + P = S^2 - P$. Le système devient

  $$
  \begin{aligned}
  & \begin{cases} S^2 - P = 7 \\ S + P = 5 \end{cases} \\
  \iff\ & \begin{cases} P = 5 - S \\ S^2 - (5 - S) = 7 \end{cases} \\
  \iff\ & \begin{cases} P = 5 - S \\ S^2 + S - 12 = 0 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : valeurs de $S$.** Le discriminant de $S^2 + S - 12$ est $1 + 48 = 49$, donc $S = \dfrac{-1 + 7}{2} = 3$ ou $S = \dfrac{-1 - 7}{2} = -4$.

  **Étape 3 : retour à $x$ et $y$.**

  - Si $S = 3$, alors $P = 2$. L’équation $X^2 - 3X + 2 = 0$ a pour solutions $1$ et $2$ : on obtient $(1\,;\,2)$ et $(2\,;\,1)$.
  - Si $S = -4$, alors $P = 9$. L’équation $X^2 + 4X + 9 = 0$ a pour discriminant $16 - 36 = -20 < 0$ : il n’y a pas de solution réelle.

  **Conclusion.** Les solutions du système sont $(1\,;\,2)$ et $(2\,;\,1)$.

  *Vérification :* $1 + 2 + 4 = 7$ et $1 + 2 + 2 = 5$.

  > **5. Démarche.** On développe en deux étapes.

  $(X - x)(X - y) = X^2 - (x + y)X + xy$, puis

  $$
  \begin{aligned}
  & (X - x)(X - y)(X - z) \\
  =\ & X^3 - (x + y + z)X^2 + (xy + yz + zx)X - xyz.
  \end{aligned}
  $$

  > **6. Démarche.** On compare les coefficients du développement de la question 5 avec ceux du système.

  **Étape 1 : sens direct.** Si $(x\,;\,y\,;\,z)$ est solution, on remplace dans le développement de la question 5 $x + y + z$ par $6$, $xy + yz + zx$ par $11$ et $xyz$ par $6$. Pour tout réel $X$ :

  $$
  (X - x)(X - y)(X - z) = X^3 - 6X^2 + 11X - 6.
  $$

  **Étape 2 : réciproque.** Si cette égalité est vraie pour tout réel $X$, les deux polynômes ont les mêmes coefficients. On compare avec le développement de la question 5 :

  $$
  \begin{cases} x + y + z = 6 \\ xy + yz + zx = 11 \\ xyz = 6 \end{cases}
  $$

  Donc $(x\,;\,y\,;\,z)$ est solution.

  **Conclusion.** L’équivalence est démontrée.

  > **7. Démarche.** On développe le produit proposé, puis on applique la question 6.

  **Étape 1 : développement.**

  $$
  \begin{aligned}
  & (X - 1)(X - 2)(X - 3) \\
  =\ & (X^2 - 3X + 2)(X - 3) \\
  =\ & X^3 - 3X^2 - 3X^2 + 9X + 2X - 6 \\
  =\ & X^3 - 6X^2 + 11X - 6.
  \end{aligned}
  $$

  **Étape 2 : si $(x\,;\,y\,;\,z)$ est solution.** D’après la question 6, pour tout réel $X$ :

  $$
  \begin{aligned}
  & (X - x)(X - y)(X - z) \\
  =\ & (X - 1)(X - 2)(X - 3).
  \end{aligned}
  $$

  Pour $X = 1$, le membre de droite est nul, donc $(1 - x)(1 - y)(1 - z) = 0$ : l’un des trois nombres $x$, $y$, $z$ vaut $1$. De même, avec $X = 2$ et $X = 3$, l’un vaut $2$ et l’un vaut $3$. Comme il n’y a que trois nombres, $(x\,;\,y\,;\,z)$ est formé de $1$, $2$ et $3$, dans un certain ordre.

  **Étape 3 : réciproque.** L’ordre ne change ni la somme, ni le produit, ni la somme des produits deux à deux :

  $$
  1 + 2 + 3 = 6,
  $$

  $$
  2 + 6 + 3 = 11,
  $$

  $$
  1 \times 2 \times 3 = 6.
  $$

  Tous ces triplets conviennent.

  **Conclusion.** Le système a $6$ solutions : $(1\,;\,2\,;\,3)$, $(1\,;\,3\,;\,2)$, $(2\,;\,1\,;\,3)$, $(2\,;\,3\,;\,1)$, $(3\,;\,1\,;\,2)$ et $(3\,;\,2\,;\,1)$.

  **À retenir.** Pour un système symétrique, on change d’inconnues : avec la somme et le produit (et, pour trois inconnues, la somme des produits deux à deux), on se ramène à des équations polynomiales dont $x$, $y$, $z$ sont les racines.
---
