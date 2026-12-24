---
titre: Résoudre une inéquation du second degré
type: application
notion: Signe d’un trinôme
difficulte: Moyen
ordre: 6
enonce: |
  Résoudre dans $\R$ les inéquations suivantes.

  1. $-x^2 + x + 6 \geq 0$
  2. $2x^2 - 3x + 5 > 0$
indices:
  - |
    Le signe d’un trinôme dépend de $\Delta$ et du signe de $a$. Commence par chercher les racines, puis dresse un tableau de signes.
  - |
    Un trinôme est du signe de $a$, sauf entre ses racines. Pour la 1, $a = -1 < 0$ : le trinôme est donc positif **entre** les racines.
correction: |
  > **1. Démarche.** Pour résoudre une inéquation du second degré, on ne « résout » pas directement : on étudie le **signe** du trinôme. On cherche ses racines, on dresse le tableau de signes, puis on lit les valeurs de $x$ qui conviennent.

  **Étape 1 : racines.** Pour $-x^2 + x + 6$, $a = -1$, $b = 1$ et $c = 6$ :

  $$
  \begin{aligned}
  \Delta &= 1^2 - 4 \times (-1) \times 6 \\
  &= 1 + 24 \\
  &= 25 > 0
  \end{aligned}
  $$

  et $\sqrt{\Delta} = 5$. Les deux racines sont

  $$
  \begin{aligned}
  x_1 &= \frac{-1 - 5}{2 \times (-1)} = \frac{-6}{-2} = 3 \\
  x_2 &= \frac{-1 + 5}{2 \times (-1)} = \frac{4}{-2} = -2
  \end{aligned}
  $$

  **Étape 2 : tableau de signes.** Un trinôme est du signe de $a$ à l’extérieur de ses racines, et du signe contraire entre elles. Ici $a = -1 < 0$ : le trinôme est négatif à l’extérieur de $-2$ et $3$, et positif entre ces deux nombres.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -2 & & 3 & & +\infty \\
  \hline
  -x^2 + x + 6 & & - & 0 & + & 0 & - & \\
  \hline
  \end{array}
  $$

  **Étape 3 : lecture.** On cherche les réels $x$ pour lesquels le trinôme est **positif ou nul** : ce sont ceux de l’intervalle allant de $-2$ à $3$. L’inégalité est large ($\geq$), donc les racines conviennent et les crochets sont fermés.

  **Conclusion.** $S = \interff{-2}{3}$.

  *Vérification avec une valeur :* pour $x = 0$, on trouve $6 \geq 0$, et $0$ est bien dans l’intervalle.

  > **2. Démarche.** Même méthode : on commence par le discriminant.

  Pour $2x^2 - 3x + 5$, $a = 2$, $b = -3$ et $c = 5$ :

  $$
  \begin{aligned}
  \Delta &= (-3)^2 - 4 \times 2 \times 5 \\
  &= 9 - 40 \\
  &= -31 < 0.
  \end{aligned}
  $$

  Le trinôme n’a pas de racine : il ne s’annule jamais et garde toujours le même signe, celui de $a$. Comme $a = 2 > 0$, il est strictement positif pour tout réel $x$.

  **Conclusion.** L’inégalité $2x^2 - 3x + 5 > 0$ est toujours vraie : $S = \R$.

  **À retenir.** « Du signe de $a$ à l’extérieur des racines » : cette phrase suffit pour remplir le tableau. On choisit ensuite les crochets : fermés avec $\leq$ ou $\geq$, ouverts avec $<$ ou $>$.
---
