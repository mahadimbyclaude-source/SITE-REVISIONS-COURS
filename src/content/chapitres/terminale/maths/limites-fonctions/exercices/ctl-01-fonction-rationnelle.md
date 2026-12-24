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
  > **1. Démarche.** En $1$, on cherche la limite du numérateur et le signe du dénominateur. Comme $f$ est définie seulement pour $x > 1$, on étudie uniquement la limite à droite.

  **Étape 1 : numérateur et dénominateur.** Quand $x$ tend vers $1$, $x^2 + 3$ tend vers $4 > 0$, et $x - 1$ tend vers $0$ en restant strictement positif.

  **Conclusion.** Par quotient, $\lim\limits_{x \to 1^+} f(x) = +\infty$. La droite d’équation $x = 1$ est asymptote verticale à $\mathcal{C}$.

  > **2. Démarche.** En $+\infty$, forme « $\dfrac{\infty}{\infty}$ » : on factorise par $x^2$ en haut et par $x$ en bas.

  **Étape 1 : factorisation.** Pour $x > 1$ :

  $$
  f(x) = \frac{x^2\left(1 + \frac{3}{x^2}\right)}{x\left(1 - \frac{1}{x}\right)} = x \times \frac{1 + \frac{3}{x^2}}{1 - \frac{1}{x}}.
  $$

  **Étape 2 : limite.** $x$ tend vers $+\infty$ et le second facteur tend vers $1$.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  > **3.a. Démarche.** On part du membre le plus compliqué, celui de droite, on réduit au même dénominateur et on retrouve $f(x)$.

  Pour tout $x > 1$ :

  $$
  \begin{aligned}
  x + 1 + \frac{4}{x - 1} &= \frac{(x + 1)(x - 1) + 4}{x - 1} \\
  &= \frac{x^2 - 1 + 4}{x - 1} \\
  &= \frac{x^2 + 3}{x - 1} \\
  &= f(x).
  \end{aligned}
  $$

  > **3.b. Démarche.** L’écriture précédente donne directement la différence $f(x) - (x + 1)$.

  Pour tout $x > 1$, $f(x) - (x + 1) = \dfrac{4}{x - 1}$. En $+\infty$, le dénominateur tend vers $+\infty$ et le numérateur est constant.

  **Conclusion.** $\lim\limits_{x \to +\infty} \big(f(x) - (x + 1)\big) = 0$ : l’écart entre $\mathcal{C}$ et $\mathcal{D}$ devient aussi petit que l’on veut.

  > **3.c. Démarche.** On étudie le signe de la même différence.

  Pour tout $x > 1$, $x - 1 > 0$, donc $f(x) - (x + 1) = \dfrac{4}{x - 1} > 0$.

  **Conclusion.** $\mathcal{C}$ est au-dessus de $\mathcal{D}$ sur tout l’intervalle $\interoo{1}{+\infty}$.

  > **4. Démarche.** On dérive un quotient, puis on factorise le trinôme obtenu à l’aide de ses racines.

  **Étape 1 : dérivée.** Avec $u(x) = x^2 + 3$ et $v(x) = x - 1$, on a $u'(x) = 2x$ et $v'(x) = 1$. Pour tout $x > 1$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{2x(x - 1) - (x^2 + 3) \times 1}{(x - 1)^2} \\
  &= \frac{2x^2 - 2x - x^2 - 3}{(x - 1)^2} \\
  &= \frac{x^2 - 2x - 3}{(x - 1)^2}.
  \end{aligned}
  $$

  **Étape 2 : factorisation.** $\Delta = (-2)^2 - 4 \times 1 \times (-3) = 16$ et $\sqrt{\Delta} = 4$. Les racines sont $\dfrac{2 - 4}{2} = -1$ et $\dfrac{2 + 4}{2} = 3$. Donc $x^2 - 2x - 3 = (x - 3)(x + 1)$.

  **Conclusion.** $f'(x) = \dfrac{(x - 3)(x + 1)}{(x - 1)^2}$.

  > **5. Démarche.** Sur $\interoo{1}{+\infty}$, deux facteurs sont toujours positifs : le signe de $f'(x)$ dépend d’un seul facteur.

  **Étape 1 : signe.** Pour $x > 1$, $x + 1 > 0$ et $(x - 1)^2 > 0$, donc $f'(x)$ a le signe de $x - 3$ : négatif avant $3$, positif après.

  **Étape 2 : minimum.** $f(3) = \dfrac{9 + 3}{3 - 1} = \dfrac{12}{2} = 6$.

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

  **Conclusion.** $f$ est décroissante sur $\interof{1}{3}$, croissante sur $\interfo{3}{+\infty}$, et son minimum est $6$, atteint en $x = 3$.

  **À retenir.** Pour montrer qu’une droite est asymptote oblique, on montre que « fonction moins droite » tend vers $0$. Le signe de cette même différence donne la position de la courbe.
---
