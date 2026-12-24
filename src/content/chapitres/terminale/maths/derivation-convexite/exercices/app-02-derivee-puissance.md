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
  > **1. Démarche.** On utilise $(u^n)' = n\,u'\,u^{n-1}$, en écrivant à chaque fois $u$, $u'$ et $n$. Un inverse de puissance s’écrit avec un exposant négatif.

  **1.a. Dérivée de $f$.** $u(x) = 2x + 1$, $u'(x) = 2$, $n = 4$ :

  $$
  \begin{aligned}
  f'(x) &= 4 \times 2 \times (2x + 1)^3 \\
  &= 8(2x + 1)^3.
  \end{aligned}
  $$

  **1.b. Dérivée de $g$.** $u(x) = x^2 - 3x$, $u'(x) = 2x - 3$, $n = 3$ :

  $$
  g'(x) = 3(2x - 3)(x^2 - 3x)^2.
  $$

  **1.c. Dérivée de $h$.** $h(x) = (1 - 4x)^{-2}$, donc $u(x) = 1 - 4x$, $u'(x) = -4$, $n = -2$. Sur $\interoo{\frac{1}{4}}{+\infty}$, $u$ ne s’annule pas :

  $$
  \begin{aligned}
  h'(x) &= -2 \times (-4) \times (1 - 4x)^{-3} \\
  &= \frac{8}{(1 - 4x)^3}.
  \end{aligned}
  $$

  **1.d. Dérivée de $k$.** On utilise $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$ avec $u(x) = x^3 + 1$ et $u'(x) = 3x^2$. Sur $\interoo{-1}{+\infty}$, $x^3 + 1 > 0$ :

  $$
  k'(x) = -\frac{3x^2}{(x^3 + 1)^2}.
  $$

  > **2.a. Démarche.** Même formule, avec $u(x) = x^2 - 1$, $u'(x) = 2x$ et $n = 3$.

  $$
  \begin{aligned}
  F'(x) &= 3 \times 2x \times (x^2 - 1)^2 \\
  &= 6x(x^2 - 1)^2.
  \end{aligned}
  $$

  > **2.b. Démarche.** $F'(x)$ est un produit : on étudie le signe de chaque facteur. Un carré est toujours positif ou nul.

  **Étape 1 : signe.** $(x^2 - 1)^2 \geq 0$, et ce carré s’annule seulement si $x^2 = 1$, c’est-à-dire en $-1$ et en $1$. Donc $F'(x)$ a le signe de $x$.

  **Étape 2 : valeurs.** $F(0) = (0 - 1)^3 = -1$, et $F(-1) = F(1) = 0$.

  $$
  \begin{array}{|c|ccccccccc|}
  \hline
  x & -\infty & & -1 & & 0 & & 1 & & +\infty \\
  \hline
  F'(x) & & - & 0 & - & 0 & + & 0 & + & \\
  \hline
   & & & & & & & & & \\
  F & & \searrow & 0 & \searrow & & \nearrow & 0 & \nearrow & \\
   & & & & & -1 & & & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $F$ est décroissante sur $\interof{-\infty}{0}$, croissante sur $\interfo{0}{+\infty}$, et son minimum est $-1$, atteint en $0$.

  > **2.c. Démarche.** La tangente est horizontale quand son coefficient directeur $F'(x)$ est nul.

  $F'(x) = 0 \iff 6x = 0$ ou $(x^2 - 1)^2 = 0 \iff x = 0$, $x = -1$ ou $x = 1$.

  **Conclusion.** La courbe a une tangente horizontale aux points $(-1\,;\,0)$, $(0\,;\,-1)$ et $(1\,;\,0)$. En $-1$ et en $1$, $F'$ s’annule sans changer de signe : ce ne sont pas des extremums.

  **À retenir.** L’oubli classique est le facteur $u'$. Et une dérivée nulle ne suffit pas pour avoir un extremum : elle doit **changer de signe**.
---
