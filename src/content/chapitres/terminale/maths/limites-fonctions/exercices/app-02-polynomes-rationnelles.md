---
titre: Polynômes et fonctions rationnelles en l’infini
type: application
notion: Opérations et formes indéterminées
difficulte: Facile
ordre: 2

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = -2x^3 + x^2 - 7$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = \dfrac{3x^2 - x + 1}{x^2 + 4}$, en $+\infty$.
  3. $h(x) = \dfrac{x + 5}{2x^2 - 1}$, en $-\infty$.
  4. $k(x) = \dfrac{x^3 - 1}{4 - x}$, en $+\infty$.

indices:
  - |
    En l’infini, un polynôme a la même limite que son terme de plus haut degré ; un quotient de polynômes, la même limite que le quotient de leurs termes de plus haut degré.
  - |
    Par exemple, pour $k$ : $\dfrac{x^3}{-x} = -x^2$. Attention au signe des puissances impaires en $-\infty$.

correction: |
  > **1. Démarche.** En $+\infty$, $-2x^3$ tend vers $-\infty$ et $x^2$ vers $+\infty$ : forme indéterminée. On factorise par le terme de plus haut degré, $x^3$.

  **Étape 1 : factorisation.** Pour $x \neq 0$ :

  $$
  f(x) = x^3\left(-2 + \frac{1}{x} - \frac{7}{x^3}\right).
  $$

  En $+\infty$ comme en $-\infty$, la parenthèse tend vers $-2 < 0$.

  **Étape 2 : limites.**

  - En $+\infty$ : $x^3$ tend vers $+\infty$. Par produit avec un facteur qui tend vers $-2$, $\lim\limits_{x \to +\infty} f(x) = -\infty$.
  - En $-\infty$ : $x^3$ tend vers $-\infty$. Par produit, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  > **2. Démarche.** Forme « $\dfrac{\infty}{\infty}$ » : on factorise en haut et en bas par $x^2$, puis on simplifie.

  **Étape 1 : factorisation.** Pour $x \neq 0$ :

  $$
  \begin{aligned}
  g(x) &= \frac{x^2\left(3 - \frac{1}{x} + \frac{1}{x^2}\right)}{x^2\left(1 + \frac{4}{x^2}\right)} \\
  &= \frac{3 - \frac{1}{x} + \frac{1}{x^2}}{1 + \frac{4}{x^2}}.
  \end{aligned}
  $$

  **Étape 2 : limite.** Le numérateur tend vers $3$ et le dénominateur vers $1$.

  **Conclusion.** $\lim\limits_{x \to +\infty} g(x) = 3$ : la droite d’équation $y = 3$ est asymptote horizontale en $+\infty$.

  > **3. Démarche.** Même méthode, avec des puissances différentes : $x$ en haut, $x^2$ en bas.

  **Étape 1 : factorisation.** Pour $x < -1$ :

  $$
  h(x) = \frac{x\left(1 + \frac{5}{x}\right)}{x^2\left(2 - \frac{1}{x^2}\right)} = \frac{1}{x} \times \frac{1 + \frac{5}{x}}{2 - \frac{1}{x^2}}.
  $$

  **Étape 2 : limite.** En $-\infty$, $\dfrac{1}{x}$ tend vers $0$ et le second facteur vers $\dfrac{1}{2}$.

  **Conclusion.** Par produit, $\lim\limits_{x \to -\infty} h(x) = 0$.

  > **4. Démarche.** $x^3$ en haut, $x$ en bas : le numérateur l’emporte. On surveille le signe du dénominateur, dont le terme dominant est $-x$.

  **Étape 1 : factorisation.** Pour $x > 4$ :

  $$
  k(x) = \frac{x^3\left(1 - \frac{1}{x^3}\right)}{x\left(\frac{4}{x} - 1\right)} = x^2 \times \frac{1 - \frac{1}{x^3}}{\frac{4}{x} - 1}.
  $$

  **Étape 2 : limite.** $x^2$ tend vers $+\infty$ et le second facteur tend vers $\dfrac{1}{-1} = -1 < 0$.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} k(x) = -\infty$.

  **À retenir.** En l’infini, un polynôme se comporte comme son terme de plus haut degré, et une fonction rationnelle comme le quotient des termes de plus haut degré. Ce raccourci n’est valable qu’**en l’infini**, jamais en un réel.
---
