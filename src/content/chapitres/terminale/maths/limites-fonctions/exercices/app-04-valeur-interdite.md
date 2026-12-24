---
titre: Limite en une valeur interdite
type: application
notion: Limite en un réel
difficulte: Moyen
ordre: 4

enonce: |
  1. Soit $f(x) = \dfrac{1 - 3x}{x + 2}$ sur $\R \setminus \{-2\}$. Déterminer les limites de $f$ en $-2$ (à gauche et à droite), en $-\infty$ et en $+\infty$. En déduire les asymptotes de sa courbe.
  2. Soit $g(x) = \dfrac{x + 1}{(x - 1)^2}$ sur $\R \setminus \{1\}$. Déterminer la limite de $g$ en $1$.
  3. Soit $h(x) = \dfrac{x}{x^2 - 4}$. Déterminer les limites de $h$ en $2$, à gauche et à droite.

indices:
  - |
    Calcule d’abord la limite du numérateur : si elle est non nulle et que le dénominateur tend vers $0$, la limite est infinie. Son signe dépend du signe du dénominateur.
  - |
    $(x - 1)^2$ est strictement positif des deux côtés de $1$. Pour $h$, factorise $x^2 - 4 = (x - 2)(x + 2)$ : près de $2$, le facteur $x + 2$ est positif.

correction: |
  > **1. Démarche.** En $-2$, on cherche la limite du numérateur et le **signe** du dénominateur de chaque côté. En l’infini, on factorise par $x$.

  **Étape 1 : en $-2$.** Le numérateur $1 - 3x$ tend vers $1 - 3 \times (-2) = 7 > 0$, et le dénominateur $x + 2$ tend vers $0$.

  - Si $x > -2$, $x + 2 > 0$, donc $\lim\limits_{x \to -2^+} f(x) = +\infty$.
  - Si $x < -2$, $x + 2 < 0$, donc $\lim\limits_{x \to -2^-} f(x) = -\infty$.

  **Étape 2 : en l’infini.** Pour $x \neq 0$ et $x \neq -2$ :

  $$
  f(x) = \frac{x\left(\frac{1}{x} - 3\right)}{x\left(1 + \frac{2}{x}\right)} = \frac{\frac{1}{x} - 3}{1 + \frac{2}{x}}.
  $$

  Le numérateur tend vers $-3$ et le dénominateur vers $1$, en $-\infty$ comme en $+\infty$. Donc $f(x)$ tend vers $-3$.

  **Conclusion.** La courbe admet deux asymptotes : la droite d’équation $x = -2$ (verticale) et la droite d’équation $y = -3$ (horizontale, en $-\infty$ et en $+\infty$).

  > **2. Démarche.** Le dénominateur est un carré : il est positif des deux côtés de $1$. Il suffit donc d’étudier une seule limite.

  **Étape 1 : numérateur et dénominateur.** Quand $x$ tend vers $1$, $x + 1$ tend vers $2 > 0$, et $(x - 1)^2$ tend vers $0$ en restant strictement positif.

  **Conclusion.** Par quotient, $\lim\limits_{x \to 1} g(x) = +\infty$. La droite d’équation $x = 1$ est asymptote verticale.

  > **3. Démarche.** On factorise le dénominateur pour connaître son signe au voisinage de $2$.

  **Étape 1 : factorisation.** $x^2 - 4 = (x - 2)(x + 2)$. Quand $x$ tend vers $2$, le numérateur $x$ tend vers $2 > 0$ et le dénominateur tend vers $0$.

  **Étape 2 : signe du dénominateur.** Près de $2$, $x + 2$ est proche de $4$, donc positif. Le dénominateur a le signe de $x - 2$.

  - Si $x > 2$, il est positif : $\lim\limits_{x \to 2^+} h(x) = +\infty$.
  - Si $x < 2$, avec $x$ proche de $2$, il est négatif : $\lim\limits_{x \to 2^-} h(x) = -\infty$.

  **Conclusion.** Les deux limites sont $-\infty$ à gauche et $+\infty$ à droite.

  **À retenir.** Une limite de la forme « $\dfrac{a}{0}$ » avec $a \neq 0$ est toujours infinie. Seul le **signe** reste à déterminer : on l’étudie séparément à gauche et à droite.
---
