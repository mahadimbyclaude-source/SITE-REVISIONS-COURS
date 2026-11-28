---
titre: Étude d’une fonction rationnelle et de ses asymptotes
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - limites-fonctions
  - Dérivation (Première)
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\interoo{1}{+\infty}$ par $f(x) = \dfrac{x^2 + 3}{x - 1}$, et $\mathcal{C}$ sa courbe représentative.

  1. Déterminer la limite de $f$ en $1$. Interpréter graphiquement.
  2. Déterminer la limite de $f$ en $+\infty$.
  3. Une droite asymptote oblique.
     1. Montrer que, pour tout $x > 1$, $f(x) = x + 1 + \dfrac{4}{x - 1}$.
     2. En déduire $\lim\limits_{x \to +\infty} \big(f(x) - (x + 1)\big)$. On dit que la droite $\mathcal{D}$ d’équation $y = x + 1$ est asymptote à $\mathcal{C}$ en $+\infty$.
     3. Étudier la position de $\mathcal{C}$ par rapport à $\mathcal{D}$.
  4. Montrer que, pour tout $x > 1$, $f'(x) = \dfrac{(x - 3)(x + 1)}{(x - 1)^2}$.
  5. Dresser le tableau de variations complet de $f$ sur $\interoo{1}{+\infty}$.

indices:
  - |
    Question 1 : le numérateur tend vers $4$ et le dénominateur vers $0$ ; quel est son signe quand $x > 1$ ? Question 2 : utilise le quotient des termes de plus haut degré.
  - |
    Question 3.a : réduis $x + 1 + \dfrac{4}{x - 1}$ au même dénominateur. Question 3.c : étudie le signe de $f(x) - (x + 1)$.
  - |
    Question 4 : formule $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$, puis factorise le numérateur $x^2 - 2x - 3$.

correction: |
  **1.** En $1$, le numérateur tend vers $1 + 3 = 4 > 0$ et le dénominateur $x - 1$ tend vers $0$ en restant strictement positif (car $x > 1$). Par quotient, $\lim\limits_{x \to 1^+} f(x) = +\infty$. La droite d’équation $x = 1$ est asymptote verticale à $\mathcal{C}$.

  **2.** En $+\infty$, $f(x)$ a la même limite que $\dfrac{x^2}{x} = x$. Donc $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **3.a.** Pour tout $x > 1$, on réduit au même dénominateur :

  $$
  x + 1 + \frac{4}{x - 1} = \frac{(x + 1)(x - 1) + 4}{x - 1} = \frac{x^2 - 1 + 4}{x - 1} = \frac{x^2 + 3}{x - 1} = f(x).
  $$

  **3.b.** On a $f(x) - (x + 1) = \dfrac{4}{x - 1}$. Le dénominateur tend vers $+\infty$ en $+\infty$, donc $\lim\limits_{x \to +\infty} \big(f(x) - (x + 1)\big) = 0$.

  **3.c.** Pour tout $x > 1$, $f(x) - (x + 1) = \dfrac{4}{x - 1} > 0$. La courbe $\mathcal{C}$ est donc **au-dessus** de la droite $\mathcal{D}$ sur tout $\interoo{1}{+\infty}$.

  **4.** $f$ est dérivable sur $\interoo{1}{+\infty}$ comme quotient de fonctions dérivables dont le dénominateur ne s’annule pas. Pour tout $x > 1$ :

  $$
  f'(x) = \frac{2x(x - 1) - (x^2 + 3) \times 1}{(x - 1)^2} = \frac{x^2 - 2x - 3}{(x - 1)^2}.
  $$

  Le trinôme $x^2 - 2x - 3$ a pour discriminant $4 + 12 = 16$ et pour racines $\dfrac{2 - 4}{2} = -1$ et $\dfrac{2 + 4}{2} = 3$. Donc $x^2 - 2x - 3 = (x - 3)(x + 1)$, et on obtient bien $f'(x) = \dfrac{(x - 3)(x + 1)}{(x - 1)^2}$.

  **5.** Sur $\interoo{1}{+\infty}$, $x + 1 > 0$ et $(x - 1)^2 > 0$ : $f'(x)$ a le signe de $x - 3$. De plus $f(3) = \dfrac{9 + 3}{2} = 6$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 1 & & 3 & & +\infty \\
  \hline
  f'(x) & \| & - & 0 & + & \\
  \hline
   & +\infty & & & & +\infty \\
  f & \| & \searrow & & \nearrow & \\
   & & & 6 & & \\
  \hline
  \end{array}
  $$

  La fonction $f$ est décroissante sur $\interof{1}{3}$, croissante sur $\interfo{3}{+\infty}$, et admet un minimum égal à $6$ en $x = 3$.
---
