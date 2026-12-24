---
titre: Démontrer une inégalité
type: application
notion: Inégalité par étude de fonction
difficulte: Moyen
ordre: 10

enonce: |
  1. Soit $f(x) = x + \dfrac{1}{x}$ sur $\interoo{0}{+\infty}$. Dresser le tableau de variations de $f$ et en déduire que, pour tout $x > 0$, on a $x + \dfrac{1}{x} \geq 2$.
  2. Soit $g(x) = x^3 - 3x + 2$ sur $\interfo{0}{+\infty}$. Étudier les variations de $g$ et en déduire que, pour tout $x \geq 0$, on a $x^3 \geq 3x - 2$.

indices:
  - |
    Piste générale : pour montrer $h(x) \geq 0$ sur un intervalle, on étudie les variations de $h$ et on cherche son minimum.
  - |
    Plus précis : $f'(x) = \dfrac{x^2 - 1}{x^2}$ et $g'(x) = 3(x - 1)(x + 1)$. Dans les deux cas, le minimum est atteint en $x = 1$.

correction: |
  > **1. Démarche.** Pour prouver $f(x) \geq 2$, on montre que le minimum de $f$ sur $\interoo{0}{+\infty}$ est $2$. On passe donc par la dérivée et le tableau de variations.

  **Étape 1 : dérivée.** $f$ est dérivable sur $\interoo{0}{+\infty}$ et

  $$
  \begin{aligned}
  f'(x) &= 1 - \frac{1}{x^2} \\
  &= \frac{x^2 - 1}{x^2} \\
  &= \frac{(x - 1)(x + 1)}{x^2}.
  \end{aligned}
  $$

  **Étape 2 : signe.** Pour $x > 0$, on a $x + 1 > 0$ et $x^2 > 0$ : $f'(x)$ est du signe de $x - 1$.

  **Étape 3 : tableau.** On calcule $f(1) = 1 + 1 = 2$.

  $$
  \begin{array}{|c|cccccc|}
  \hline
  x & 0 & & & 1 & & +\infty \\
  \hline
  f'(x) & \| & & - & 0 & + & \\
  \hline
   & \| & & & & & \\
  f & \| & & \searrow & & \nearrow & \\
   & \| & & & 2 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ admet pour minimum $2$ sur $\interoo{0}{+\infty}$, donc $x + \dfrac{1}{x} \geq 2$ pour tout $x > 0$. L’égalité a lieu seulement pour $x = 1$.

  > **2. Démarche.** L’inégalité $x^3 \geq 3x - 2$ équivaut à $x^3 - 3x + 2 \geq 0$, c’est-à-dire à $g(x) \geq 0$. On montre donc que le minimum de $g$ sur $\interfo{0}{+\infty}$ est positif ou nul.

  **Étape 1 : dérivée.** $g$ est dérivable sur $\interfo{0}{+\infty}$ et

  $$
  g'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).
  $$

  **Étape 2 : signe.** Pour $x \geq 0$, on a $x + 1 > 0$ : $g'(x)$ est du signe de $x - 1$.

  **Étape 3 : tableau.** $g(0) = 2$ et $g(1) = 1 - 3 + 2 = 0$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 1 & & +\infty \\
  \hline
  g'(x) & & - & 0 & + & \\
  \hline
   & 2 & & & & \\
  g & & \searrow & & \nearrow & \\
   & & & 0 & & \\
  \hline
  \end{array}
  $$

  **Étape 4 : conclusion.** Le minimum de $g$ est $0$. Donc, pour tout $x \geq 0$ :

  $$
  \begin{aligned}
  & g(x) \geq 0 \\
  \iff\ & x^3 - 3x + 2 \geq 0 \\
  \iff\ & x^3 \geq 3x - 2.
  \end{aligned}
  $$

  **À retenir.** Pour démontrer $A(x) \geq B(x)$, on étudie la différence $A(x) - B(x)$ et on montre que son minimum est positif ou nul. Tester quelques valeurs ne constitue pas une preuve.
---
