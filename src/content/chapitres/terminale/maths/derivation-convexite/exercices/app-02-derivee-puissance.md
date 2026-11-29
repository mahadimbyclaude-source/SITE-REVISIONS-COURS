---
titre: Dériver une puissance d’une fonction
type: application
notion: Dérivée d’une composée
difficulte: Facile
ordre: 2

enonce: |
  1. Calculer la dérivée de chacune des fonctions suivantes, sur l’intervalle indiqué.
     1. $f(x) = (2x + 1)^4$ sur $\R$.
     2. $g(x) = (x^2 - 3x)^3$ sur $\R$.
     3. $h(x) = \dfrac{1}{(1 - 4x)^2}$ sur $\interoo{\frac{1}{4}}{+\infty}$.
     4. $k(x) = \dfrac{1}{x^3 + 1}$ sur $\interoo{-1}{+\infty}$.
  2. Soit $F$ la fonction définie sur $\R$ par $F(x) = (x^2 - 1)^3$.
     1. Montrer que $F'(x) = 6x(x^2 - 1)^2$.
     2. Étudier le signe de $F'(x)$, puis dresser le tableau de variations de $F$ (sans les limites).
     3. En quels points la courbe de $F$ a-t-elle une tangente horizontale ?

indices:
  - |
    Formule : $(u^n)' = n\,u'\,u^{n-1}$. Pour $h$, écris $h(x) = (1 - 4x)^{-2}$ ; pour $k$, utilise $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$.
  - |
    Question 2.b : $(x^2 - 1)^2$ est un carré, donc positif ; il s’annule en $-1$ et en $1$. Le signe de $F'(x)$ est donc celui de $x$.

correction: |
  **1.**

  1. Avec $u(x) = 2x + 1$ et $u'(x) = 2$ : $f'(x) = 4 \times 2 \times (2x + 1)^3 = 8(2x + 1)^3$.
  2. Avec $u(x) = x^2 - 3x$ et $u'(x) = 2x - 3$ : $g'(x) = 3(2x - 3)(x^2 - 3x)^2$.
  3. $h(x) = (1 - 4x)^{-2}$, avec $u(x) = 1 - 4x$ qui ne s’annule pas sur l’intervalle et $u'(x) = -4$ : $h'(x) = -2 \times (-4) \times (1 - 4x)^{-3} = \dfrac{8}{(1 - 4x)^3}$.
  4. Avec $u(x) = x^3 + 1$, qui ne s’annule pas sur $\interoo{-1}{+\infty}$, et $u'(x) = 3x^2$ : $k'(x) = -\dfrac{3x^2}{(x^3 + 1)^2}$.

  **2.a.** Avec $u(x) = x^2 - 1$ et $u'(x) = 2x$ : $F'(x) = 3 \times 2x \times (x^2 - 1)^2 = 6x(x^2 - 1)^2$.

  **2.b.** $(x^2 - 1)^2 \geq 0$, et ce carré ne s’annule qu’en $-1$ et en $1$. Donc $F'(x)$ a le signe de $x$ : $F'(x) \leq 0$ sur $\interof{-\infty}{0}$ et $F'(x) \geq 0$ sur $\interfo{0}{+\infty}$, avec $F(0) = (-1)^3 = -1$.

  $$
  \begin{array}{|c|ccccccccc|}
  \hline
  x & -\infty & & -1 & & 0 & & 1 & & +\infty \\
  \hline
  F'(x) & & - & 0 & - & 0 & + & 0 & + & \\
  \hline
   & & & & & & & & & \\
  F & & \searrow & & \searrow & & \nearrow & & \nearrow & \\
   & & & & & -1 & & & & \\
  \hline
  \end{array}
  $$

  $F$ est décroissante sur $\interof{-\infty}{0}$ et croissante sur $\interfo{0}{+\infty}$ : son minimum est $F(0) = -1$.

  **2.c.** La tangente est horizontale là où $F'(x) = 0$, c’est-à-dire en $x = -1$, $x = 0$ et $x = 1$ : aux points $(-1\,;\,0)$, $(0\,;\,-1)$ et $(1\,;\,0)$. En $-1$ et en $1$, $F'$ s’annule **sans changer de signe** : ce ne sont pas des extremums.
---
