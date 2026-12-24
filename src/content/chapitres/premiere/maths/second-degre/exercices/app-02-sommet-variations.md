---
titre: Sommet et tableau de variations
type: application
notion: Forme canonique
difficulte: Facile
ordre: 2
enonce: |
  On considère la fonction $h$ définie sur $\R$ par $h(x) = -x^2 + 4x - 1$.

  1. Calculer les coordonnées du sommet $S$ de la parabole représentant $h$.
  2. Dresser le tableau de variations de $h$.
  3. En déduire que, pour tout réel $x$, $h(x) \leq 3$.
indices:
  - |
    Le sommet a pour coordonnées $(\alpha\,;\,\beta)$. Le signe de $a$ indique si la parabole est tournée vers le haut ou vers le bas.
  - |
    $\alpha = -\dfrac{b}{2a}$ avec $a = -1$ et $b = 4$. Comme $a < 0$, $h$ est d’abord croissante puis décroissante : $\beta$ est un maximum.
correction: |
  > **1. Démarche.** Le sommet de la parabole a pour coordonnées $(\alpha\,;\,\beta)$, avec $\alpha = -\dfrac{b}{2a}$ et $\beta = h(\alpha)$.

  **Étape 1 : abscisse du sommet.** Ici, $h(x) = -x^2 + 4x - 1$, donc $a = -1$, $b = 4$ et $c = -1$ :

  $$
  \begin{aligned}
  \alpha &= -\frac{b}{2a} \\
  &= -\frac{4}{2 \times (-1)} \\
  &= -\frac{4}{-2} \\
  &= 2.
  \end{aligned}
  $$

  **Étape 2 : ordonnée du sommet.** Attention : dans $-x^2$, le carré est calculé avant le signe « $-$ ».

  $$
  \begin{aligned}
  \beta &= h(2) \\
  &= -2^2 + 4 \times 2 - 1 \\
  &= -4 + 8 - 1 \\
  &= 3.
  \end{aligned}
  $$

  **Conclusion.** Le sommet de la parabole est $S(2\,;\,3)$. On en déduit aussi la forme canonique : $h(x) = -(x - 2)^2 + 3$.

  > **2. Démarche.** Le sens de variation d’un trinôme dépend seulement du signe de $a$. On l’inverse de part et d’autre du sommet.

  Comme $a = -1 < 0$, la parabole est « tournée vers le bas » : la fonction $h$ est croissante jusqu’au sommet, puis décroissante.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
   & & & 3 & & \\
  h & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $h$ est croissante sur $\interof{-\infty}{2}$ et décroissante sur $\interfo{2}{+\infty}$.

  > **3. Démarche.** L’inégalité $h(x) \leq 3$ signifie que $3$ est le maximum de $h$ : on le lit dans le tableau de variations.

  D’après le tableau, $h$ admet un maximum égal à $3$, atteint en $x = 2$. Toutes les valeurs prises par $h$ sont donc inférieures ou égales à $3$.

  **Conclusion.** Pour tout réel $x$, $h(x) \leq 3$.

  *Autre méthode, avec la forme canonique :* pour tout réel $x$, un carré est positif ou nul, donc

  $$
  \begin{aligned}
  & (x - 2)^2 \geq 0 \\
  \iff\ & -(x - 2)^2 \leq 0 \\
  \iff\ & -(x - 2)^2 + 3 \leq 3 \\
  \iff\ & h(x) \leq 3.
  \end{aligned}
  $$

  **À retenir.** Le sommet $(\alpha\,;\,\beta)$ donne l’extremum de la fonction : c’est un **minimum** si $a > 0$ et un **maximum** si $a < 0$. La valeur de cet extremum est $\beta$, et il est atteint en $\alpha$.
---
