---
titre: Dériver la racine carrée d’une fonction
type: application
notion: Dérivée d’une composée
difficulte: Moyen
ordre: 3

enonce: |
  1. Calculer la dérivée de $f(x) = \sqrt{3x + 6}$ sur $\interoo{-2}{+\infty}$.
  2. Soit $g$ la fonction définie sur $\R$ par $g(x) = \sqrt{x^2 + 2x + 5}$.
     1. Vérifier que $x^2 + 2x + 5 = (x + 1)^2 + 4$. Pourquoi $g$ est-elle définie et dérivable sur $\R$ ?
     2. Montrer que $g'(x) = \dfrac{x + 1}{\sqrt{x^2 + 2x + 5}}$, puis donner les variations de $g$ et son minimum.
  3. Soit $h$ la fonction définie sur $\interof{-\infty}{4}$ par $h(x) = x\sqrt{4 - x}$. On admet qu’elle est dérivable sur $\interoo{-\infty}{4}$.
     1. Montrer que, pour tout $x < 4$, $h'(x) = \dfrac{8 - 3x}{2\sqrt{4 - x}}$.
     2. Dresser le tableau de variations de $h$, avec la limite en $-\infty$ et la valeur exacte du maximum.

indices:
  - |
    Formule : $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$, valable là où $u > 0$. Pour $g$, le dénominateur est strictement positif : le signe de $g'(x)$ est celui de $x + 1$.
  - |
    Pour $h$, c’est un produit : $(uv)' = u'v + uv'$ avec $u(x) = x$ et $v(x) = \sqrt{4 - x}$. Réduis ensuite au même dénominateur $2\sqrt{4 - x}$.

correction: |
  **1.** Avec $u(x) = 3x + 6 > 0$ sur $\interoo{-2}{+\infty}$ et $u'(x) = 3$ : $f'(x) = \dfrac{3}{2\sqrt{3x + 6}}$.

  **2.a.** $(x + 1)^2 + 4 = x^2 + 2x + 1 + 4 = x^2 + 2x + 5$. Un carré est positif, donc $x^2 + 2x + 5 \geq 4 > 0$ pour tout réel $x$. La fonction $u : x \mapsto x^2 + 2x + 5$ est dérivable et strictement positive sur $\R$, donc $g = \sqrt{u}$ est définie et dérivable sur $\R$.

  **2.b.** $g'(x) = \dfrac{2x + 2}{2\sqrt{x^2 + 2x + 5}} = \dfrac{x + 1}{\sqrt{x^2 + 2x + 5}}$. Le dénominateur est strictement positif, donc $g'(x)$ a le signe de $x + 1$ : $g$ est décroissante sur $\interof{-\infty}{-1}$ et croissante sur $\interfo{-1}{+\infty}$. Son minimum est $g(-1) = \sqrt{1 - 2 + 5} = \sqrt{4} = 2$.

  **3.a.** Pour $x < 4$, avec $u(x) = x$ et $v(x) = \sqrt{4 - x}$, on a $u'(x) = 1$ et $v'(x) = \dfrac{-1}{2\sqrt{4 - x}}$. Donc :

  $$
  h'(x) = \sqrt{4 - x} - \frac{x}{2\sqrt{4 - x}} = \frac{2(4 - x) - x}{2\sqrt{4 - x}} = \frac{8 - 3x}{2\sqrt{4 - x}}.
  $$

  **3.b.** Le dénominateur est strictement positif, donc $h'(x)$ a le signe de $8 - 3x$ : positif pour $x < \dfrac{8}{3}$, négatif pour $\dfrac{8}{3} < x < 4$.

  En $-\infty$, $x$ tend vers $-\infty$ et $\sqrt{4 - x}$ vers $+\infty$, donc par produit $\lim\limits_{x \to -\infty} h(x) = -\infty$. Le maximum vaut :

  $$
  h\left(\frac{8}{3}\right) = \frac{8}{3}\sqrt{\frac{4}{3}} = \frac{8}{3} \times \frac{2}{\sqrt{3}} = \frac{16}{3\sqrt{3}} = \frac{16\sqrt{3}}{9} \approx 3,08.
  $$

  Enfin $h(4) = 4 \times 0 = 0$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & \frac{8}{3} & & 4 \\
  \hline
  h'(x) & & + & 0 & - & \| \\
  \hline
   & & & \frac{16\sqrt{3}}{9} & & \\
  h & & \nearrow & & \searrow & \\
   & -\infty & & & & 0 \\
  \hline
  \end{array}
  $$
---
