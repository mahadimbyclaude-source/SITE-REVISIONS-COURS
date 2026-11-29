---
titre: Étudier une fonction avec une exponentielle composée
type: application
notion: Dérivée d’une composée
difficulte: Moyen
ordre: 5

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x\,\mathrm{e}^{-\frac{x^2}{2}}$. On admet que $\lim\limits_{x \to +\infty} f(x) = 0$.

  1. Montrer que $f$ est impaire, c’est-à-dire que $f(-x) = -f(x)$ pour tout réel $x$. Que peut-on en déduire pour sa courbe ? Quelle est la limite de $f$ en $-\infty$ ?
  2. Montrer que, pour tout réel $x$, $f'(x) = (1 - x^2)\,\mathrm{e}^{-\frac{x^2}{2}}$.
  3. Dresser le tableau de variations de $f$ sur $\R$.
  4. En déduire que, pour tout réel $x$, $-\mathrm{e}^{-\frac{1}{2}} \leq f(x) \leq \mathrm{e}^{-\frac{1}{2}}$.
  5. Sachant que $\mathrm{e}^{-\frac{1}{2}} \approx 0,607$, déterminer le nombre de solutions de l’équation $f(x) = 0,5$.

indices:
  - |
    Question 2 : c’est un produit. La dérivée de $\mathrm{e}^{-\frac{x^2}{2}}$ est $-x\,\mathrm{e}^{-\frac{x^2}{2}}$, car la dérivée de $-\dfrac{x^2}{2}$ est $-x$.
  - |
    Question 3 : l’exponentielle est strictement positive, donc $f'(x)$ a le signe de $1 - x^2 = (1 - x)(1 + x)$.
  - |
    Question 5 : utilise le corollaire du théorème des valeurs intermédiaires sur chaque intervalle où $f$ est strictement monotone, sans oublier que $f(x) \leq 0$ pour $x \leq 0$.

correction: |
  **1.** Pour tout réel $x$, $f(-x) = -x\,\mathrm{e}^{-\frac{(-x)^2}{2}} = -x\,\mathrm{e}^{-\frac{x^2}{2}} = -f(x)$ : $f$ est impaire, et sa courbe est **symétrique par rapport à l’origine**. Par symétrie, $\lim\limits_{x \to -\infty} f(x) = -\lim\limits_{x \to +\infty} f(x) = 0$.

  **2.** On dérive le produit de $u(x) = x$ et $v(x) = \mathrm{e}^{-\frac{x^2}{2}}$, avec $u'(x) = 1$ et $v'(x) = -x\,\mathrm{e}^{-\frac{x^2}{2}}$ :

  $$
  f'(x) = \mathrm{e}^{-\frac{x^2}{2}} + x \times \left(-x\,\mathrm{e}^{-\frac{x^2}{2}}\right) = (1 - x^2)\,\mathrm{e}^{-\frac{x^2}{2}}.
  $$

  **3.** $f'(x)$ a le signe de $1 - x^2$, polynôme du second degré de racines $-1$ et $1$, négatif à l’extérieur des racines. On calcule $f(1) = \mathrm{e}^{-\frac{1}{2}}$ et $f(-1) = -\mathrm{e}^{-\frac{1}{2}}$.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & 0 & - & \\
  \hline
   & 0 & & & & \mathrm{e}^{-\frac{1}{2}} & & \\
  f & & \searrow & & \nearrow & & \searrow & \\
   & & & -\mathrm{e}^{-\frac{1}{2}} & & & & 0 \\
  \hline
  \end{array}
  $$

  **4.** D’après le tableau, le minimum de $f$ sur $\R$ est $-\mathrm{e}^{-\frac{1}{2}}$ et son maximum est $\mathrm{e}^{-\frac{1}{2}}$. Les limites en $\pm\infty$ valent $0$, qui est bien entre ces deux valeurs. Donc $-\mathrm{e}^{-\frac{1}{2}} \leq f(x) \leq \mathrm{e}^{-\frac{1}{2}}$ pour tout réel $x$.

  **5.** Pour $x \leq 0$, $f(x) \leq 0 < 0,5$ : pas de solution.

  - Sur $\interff{0}{1}$, $f$ est continue et strictement croissante, de $f(0) = 0$ à $f(1) \approx 0,607$. Comme $0,5 \in \interff{0}{0,607}$, l’équation a une unique solution dans cet intervalle.
  - Sur $\interfo{1}{+\infty}$, $f$ est continue et strictement décroissante, de $0,607$ environ vers la limite $0$. Comme $0,5$ est entre $0$ et $0,607$, l’équation a une unique solution dans cet intervalle.

  L’équation $f(x) = 0,5$ a donc exactement **deux solutions**.
---
