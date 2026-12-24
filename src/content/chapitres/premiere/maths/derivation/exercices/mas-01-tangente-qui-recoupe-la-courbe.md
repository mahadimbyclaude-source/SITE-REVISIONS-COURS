---
titre: La tangente qui recoupe la courbe
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - derivation
  - suites
  - produit-scalaire
ordre: 1
enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 3x$, et $\mathcal{C}$ sa courbe dans un repère orthonormé. Pour tout réel $a$, on note $A$ le point de $\mathcal{C}$ d’abscisse $a$ et $T_a$ la tangente à $\mathcal{C}$ en $A$.

  1. Montrer que $T_a$ a pour équation $y = (3a^2 - 3)x - 2a^3$.
  2. Position de la courbe par rapport à ses tangentes.
     1. Montrer que, pour tout réel $x$ : $f(x) - \left[(3a^2 - 3)x - 2a^3\right] = (x - a)^2(x + 2a)$.
     2. On suppose $a \neq 0$. Étudier la position relative de $\mathcal{C}$ et de $T_a$. Montrer que $T_a$ recoupe $\mathcal{C}$ en un unique autre point $B$, dont on donnera l’abscisse en fonction de $a$.
     3. Que se passe-t-il pour $a = 0$ ?
  3. Une suite de tangentes. On part du point $A_0$ de $\mathcal{C}$ d’abscisse $x_0 = 1$. La tangente en $A_0$ recoupe $\mathcal{C}$ en un point $A_1$, la tangente en $A_1$ recoupe $\mathcal{C}$ en un point $A_2$, et ainsi de suite. On note $x_n$ l’abscisse de $A_n$ et $m_n$ le coefficient directeur de la tangente en $A_n$.
     1. Exprimer $x_{n+1}$ en fonction de $x_n$, puis $x_n$ en fonction de $n$.
     2. Montrer que $m_n = 3 \times 4^n - 3$. Déterminer le plus petit entier $n$ tel que $m_n > 10^6$.
  4. Tangentes perpendiculaires.
     1. Soit $d$ et $d'$ deux droites de coefficients directeurs $m$ et $m'$. En utilisant les vecteurs directeurs $\vec{u}(1 \,;\, m)$ et $\vec{v}(1 \,;\, m')$, montrer que $d$ et $d'$ sont perpendiculaires si et seulement si $mm' = -1$.
     2. Montrer que la tangente $T_0$ est perpendiculaire à exactement deux tangentes à $\mathcal{C}$, dont on précisera les abscisses des points de contact.
     3. Plus généralement, déterminer l’ensemble des réels $a$ pour lesquels $T_a$ est perpendiculaire à au moins une tangente à $\mathcal{C}$.
indices:
  - |
    Piste générale : la tangente en $a$ a pour équation $y = f'(a)(x - a) + f(a)$. Pour 2.a, développe le membre de droite. Pour la position, étudie le signe de la différence $f(x) - (\ldots)$ : un carré est toujours positif, il reste le signe de $x + 2a$.
  - |
    Plus précis : pour la question 3, applique 2.b au point $A_n$ : le point suivant a pour abscisse $-2x_n$. Pour 4.c, les coefficients directeurs des tangentes sont les nombres $3b^2 - 3$, c’est-à-dire tous les réels de $\interfo{-3}{+\infty}$ ; la tangente $T_a$, de coefficient directeur $m \neq 0$, a une tangente perpendiculaire si et seulement si $-\dfrac{1}{m}$ est dans cet ensemble.
correction: |
  > **1. Démarche.** On applique la formule $y = f'(a)(x - a) + f(a)$, puis on développe.

  On a $f'(x) = 3x^2 - 3$, donc $f'(a) = 3a^2 - 3$ et $f(a) = a^3 - 3a$.

  $$
  \begin{aligned}
  y &= (3a^2 - 3)(x - a) + a^3 - 3a \\
  &= (3a^2 - 3)x - 3a^3 + 3a + a^3 - 3a \\
  &= (3a^2 - 3)x - 2a^3.
  \end{aligned}
  $$

  > **2.a. Démarche.** On développe le membre de droite et on compare avec le membre de gauche.

  **Étape 1 : membre de gauche.** On remplace $f(x)$ par $x^3 - 3x$ :

  $$
  \begin{aligned}
  & x^3 - 3x - \left[(3a^2 - 3)x - 2a^3\right] \\
  =\ & x^3 - 3x - 3a^2x + 3x + 2a^3 \\
  =\ & x^3 - 3a^2x + 2a^3.
  \end{aligned}
  $$

  **Étape 2 : membre de droite.** On développe d’abord le carré, puis le produit :

  $$
  \begin{aligned}
  & (x - a)^2(x + 2a) \\
  =\ & (x^2 - 2ax + a^2)(x + 2a) \\
  =\ & x^3 + 2ax^2 - 2ax^2 - 4a^2x + a^2x + 2a^3 \\
  =\ & x^3 - 3a^2x + 2a^3.
  \end{aligned}
  $$

  **Conclusion.** Les deux membres sont égaux pour tout réel $x$ : l’égalité est démontrée.

  > **2.b. Démarche.** La courbe est au-dessus de la tangente là où la différence $d(x) = (x - a)^2(x + 2a)$ est positive. Le facteur $(x - a)^2$ est positif : le signe de $d(x)$ est celui de $x + 2a$, sauf en $x = a$ où $d$ s’annule.

  **Étape 1 : position de la courbe par rapport à la tangente.** Comme $a \neq 0$, les réels $a$ et $-2a$ sont distincts.

  - Pour $x < -2a$ : $x + 2a < 0$ et $(x - a)^2 > 0$, donc $d(x) < 0$ : $\mathcal{C}$ est **en dessous** de $T_a$.
  - Pour $x > -2a$ et $x \neq a$ : $d(x) > 0$ : $\mathcal{C}$ est **au-dessus** de $T_a$.

  **Étape 2 : points communs.** Un point $M(x\,;\,y)$ est commun à $\mathcal{C}$ et à $T_a$ si et seulement si ses coordonnées vérifient le système suivant. On garde la première équation et on remplace la seconde par la différence des deux, qui vaut $d(x)$ d’après 2.a :

  $$
  \begin{aligned}
  & \begin{cases} y = x^3 - 3x \\ y = (3a^2 - 3)x - 2a^3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = x^3 - 3x \\ (x - a)^2(x + 2a) = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = x^3 - 3x \\ x = a \ \text{ou}\ x = -2a \end{cases}
  \end{aligned}
  $$

  **Conclusion.** On retrouve le point de contact $A$, d’abscisse $a$, et un autre point. La tangente recoupe donc la courbe en un unique autre point $B$, d’abscisse $-2a$.

  > **2.c. Démarche.** On reprend la différence avec $a = 0$.

  Pour $a = 0$, $T_0 : y = -3x$ et $d(x) = x^2 \times x = x^3$. La courbe est en dessous de $T_0$ pour $x < 0$ et au-dessus pour $x > 0$ : la tangente **traverse** la courbe en l’origine $O$, et elle n’a pas d’autre point commun avec $\mathcal{C}$.

  > **3.a. Démarche.** On applique 2.b au point $A_n$ : il faut seulement vérifier que $x_n$ n’est jamais nul.

  Si $x_n \neq 0$, la tangente en $A_n$ recoupe $\mathcal{C}$ au point d’abscisse $-2x_n$, donc $x_{n+1} = -2x_n$, qui est encore non nul. Comme $x_0 = 1 \neq 0$, de proche en proche tous les $x_n$ sont non nuls et $x_{n+1} = -2x_n$ pour tout $n$.

  La suite $(x_n)$ est géométrique de raison $-2$ et de premier terme $1$ : $x_n = (-2)^n$.

  > **3.b. Démarche.** Le coefficient directeur de la tangente en $A_n$ est le nombre dérivé $f'(x_n)$. Pour le seuil, on utilise le fait que la suite $(4^n)$ est croissante.

  $$
  \begin{aligned}
  m_n &= f'(x_n) \\
  &= 3x_n^2 - 3 \\
  &= 3\left((-2)^n\right)^2 - 3 \\
  &= 3 \times 4^n - 3.
  \end{aligned}
  $$

  $m_n > 10^6 \iff 4^n > \dfrac{10^6 + 3}{3} \approx 333\,334{,}3$. Or $4^9 = 262\,144$ et $4^{10} = 1\,048\,576$. La suite $(4^n)$ étant croissante, le plus petit entier cherché est $n = 10$.

  > **4.a. Démarche.** Deux droites sont perpendiculaires si et seulement si leurs vecteurs directeurs sont orthogonaux, c’est-à-dire de produit scalaire nul.

  La droite $d$ d’équation $y = mx + p$ passe par les points $(0 \,;\, p)$ et $(1 \,;\, m + p)$ : elle est dirigée par $\vec{u}(1 \,;\, m)$. De même, $d'$ est dirigée par $\vec{v}(1 \,;\, m')$. Dans un repère orthonormé :

  $$
  \begin{aligned}
  d \perp d' &\iff \vec{u} \cdot \vec{v} = 0 \\
  &\iff 1 \times 1 + m \times m' = 0 \\
  &\iff mm' = -1.
  \end{aligned}
  $$

  > **4.b. Démarche.** $T_0$ a pour coefficient directeur $f'(0) = -3$. On cherche les réels $b$ tels que $f'(b) \times (-3) = -1$.

  **Étape 1 : équation.** D’après 4.a, la tangente au point d’abscisse $b$ est perpendiculaire à $T_0$ si et seulement si le produit des coefficients directeurs vaut $-1$ :

  $$
  \begin{aligned}
  & (3b^2 - 3) \times (-3) = -1 \\
  \iff\ & 3b^2 - 3 = \frac{1}{3} \\
  \iff\ & 3b^2 = \frac{10}{3} \\
  \iff\ & b^2 = \frac{10}{9} \\
  \iff\ & b = \frac{\sqrt{10}}{3} \ \text{ou} \ b = -\frac{\sqrt{10}}{3}.
  \end{aligned}
  $$

  **Étape 2 : ces deux tangentes sont-elles différentes ?** D’après la question 1, elles ont pour équation $y = \dfrac{1}{3}x - 2b^3$. Leur coefficient directeur est le même, mais les ordonnées à l’origine $-2b^3$ sont opposées et non nulles pour les deux valeurs de $b$. Ce sont donc deux droites parallèles et distinctes.

  **Conclusion.** La tangente $T_0$ est perpendiculaire à exactement deux tangentes à $\mathcal{C}$, aux points d’abscisses $\dfrac{\sqrt{10}}{3}$ et $-\dfrac{\sqrt{10}}{3}$.

  > **4.c. Démarche.** On détermine l’ensemble des coefficients directeurs possibles des tangentes, puis on cherche quand $-\dfrac{1}{m}$ appartient à cet ensemble, avec $m = 3a^2 - 3$.

  **Étape 1 : coefficients directeurs possibles.** Un réel $m'$ est le coefficient directeur d’une tangente si et seulement s’il existe un réel $b$ tel que

  $$
  \begin{aligned}
  3b^2 - 3 = m' &\iff b^2 = \frac{m' + 3}{3}.
  \end{aligned}
  $$

  Un carré est positif ou nul : c’est possible si et seulement si $m' \geq -3$.

  **Étape 2 : traduction du problème.** Soit $m = 3a^2 - 3$ le coefficient directeur de $T_a$.

  - Si $m = 0$ (pour $a = 1$ ou $a = -1$), $T_a$ est horizontale. Une droite perpendiculaire serait verticale, or une tangente n’est jamais verticale : il n’y en a aucune.
  - Si $m \neq 0$, une perpendiculaire a pour coefficient directeur $-\dfrac{1}{m}$. D’après l’étape 1, il en existe une parmi les tangentes si et seulement si $-\dfrac{1}{m} \geq -3$.

  **Étape 3 : résolution de $-\dfrac{1}{m} \geq -3$.**

  - Si $m < 0$, alors $-\dfrac{1}{m} > 0$, donc la condition est vérifiée.
  - Si $m > 0$ :

    $$
    \begin{aligned}
    -\frac{1}{m} \geq -3 &\iff \frac{1}{m} \leq 3 \\
    &\iff m \geq \frac{1}{3}.
    \end{aligned}
    $$

  **Étape 4 : retour à $a$.** Avec $m = 3a^2 - 3$ :

  - $m < 0 \iff a^2 < 1$, c’est-à-dire $-1 < a < 1$ ;
  - $m \geq \dfrac{1}{3} \iff a^2 \geq \dfrac{10}{9}$, c’est-à-dire $a \leq -\dfrac{\sqrt{10}}{3}$ ou $a \geq \dfrac{\sqrt{10}}{3}$.

  **Conclusion.** $T_a$ est perpendiculaire à au moins une tangente si et seulement si

  $$
  a \in \interof{-\infty}{-\tfrac{\sqrt{10}}{3}} \cup \interoo{-1}{1} \cup \interfo{\tfrac{\sqrt{10}}{3}}{+\infty}.
  $$

  Pour $1 \leq |a| < \dfrac{\sqrt{10}}{3}$, ce n’est pas possible.

  **À retenir.** Pour situer une courbe par rapport à une tangente, on étudie le signe de la différence $f(x) - y_{T}$. Pour un polynôme, cette différence contient toujours le facteur $(x - a)^2$, car la tangente « touche » la courbe en $a$ ; le facteur restant donne les autres points communs.
---
