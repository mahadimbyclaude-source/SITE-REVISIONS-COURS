---
titre: Variations d’un quotient
type: application
notion: Quotient et signe de la dérivée
difficulte: Moyen
ordre: 4

enonce: |
  Soit $f(x) = \dfrac{x}{x^2 + 1}$ définie sur $\R$.

  1. Montrer que $f'(x) = \dfrac{1 - x^2}{(x^2 + 1)^2}$.
  2. Étudier le signe de $f'(x)$.
  3. Dresser le tableau de variations de $f$.

indices:
  - |
    Piste générale : applique la formule $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$ avec $u(x) = x$ et $v(x) = x^2 + 1$.
  - |
    Plus précis : le dénominateur $(x^2 + 1)^2$ est toujours strictement positif. Le signe vient donc de $1 - x^2 = (1 - x)(1 + x)$.

correction: |
  > **1. Démarche.** $f$ est un quotient : on utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.

  **Étape 1 : dérivabilité.** Pour tout réel $x$, $x^2 + 1 \geq 1 > 0$ : le dénominateur ne s’annule jamais, donc $f$ est dérivable sur $\R$.

  **Étape 2 : on pose $u$ et $v$.** $u(x) = x$, donc $u'(x) = 1$ ; $v(x) = x^2 + 1$, donc $v'(x) = 2x$.

  **Étape 3 : on applique la formule.**

  $$
  \begin{aligned}
  f'(x) &= \frac{1 \times (x^2 + 1) - x \times 2x}{(x^2 + 1)^2} \\
  &= \frac{x^2 + 1 - 2x^2}{(x^2 + 1)^2} \\
  &= \frac{1 - x^2}{(x^2 + 1)^2}.
  \end{aligned}
  $$

  > **2. Démarche.** Un carré non nul est strictement positif : le dénominateur ne change pas le signe. On étudie seulement le numérateur.

  Pour tout réel $x$, $(x^2 + 1)^2 > 0$, donc $f'(x)$ est du signe de $1 - x^2 = (1 - x)(1 + x)$. C’est un trinôme de racines $-1$ et $1$, dont le coefficient de $x^2$ est $-1 < 0$ : il est négatif à l’extérieur de ses racines et positif entre elles.

  **Conclusion.** $f'(x) > 0$ sur $\interoo{-1}{1}$ ; $f'(x) < 0$ sur $\interoo{-\infty}{-1}$ et sur $\interoo{1}{+\infty}$ ; $f'(-1) = f'(1) = 0$.

  > **3. Démarche.** On calcule les valeurs de $f$ en $-1$ et en $1$, puis on dresse le tableau.

  $$
  \begin{aligned}
  f(-1) &= \frac{-1}{(-1)^2 + 1} = -\frac{1}{2} \\
  f(1) &= \frac{1}{1^2 + 1} = \frac{1}{2}
  \end{aligned}
  $$

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & 0 & - & \\
  \hline
   & & & & & \frac{1}{2} & & \\
  f & & \searrow & & \nearrow & & \searrow & \\
   & & & -\frac{1}{2} & & & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est décroissante sur $\interof{-\infty}{-1}$, croissante sur $\interff{-1}{1}$, puis décroissante sur $\interfo{1}{+\infty}$.

  **À retenir.** Dans la dérivée d’un quotient, on ne développe jamais le dénominateur $v^2$ : il est positif et ne sert à rien pour le signe. On développe et on réduit seulement le numérateur.
---
