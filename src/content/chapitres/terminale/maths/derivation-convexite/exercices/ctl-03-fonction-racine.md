---
titre: Étude d’une fonction avec une racine carrée
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - derivation-convexite
  - continuite
ordre: 3

enonce: |
  Soit $f$ la fonction définie sur $\interff{-2}{2}$ par $f(x) = x\sqrt{4 - x^2}$, et $\mathcal{C}$ sa courbe. On admet que $f$ est continue sur $\interff{-2}{2}$ et dérivable sur $\interoo{-2}{2}$.

  1. Montrer que $f$ est impaire. Que peut-on en déduire pour $\mathcal{C}$ ?
  2. Montrer que, pour tout $x \in \interoo{-2}{2}$, $f'(x) = \dfrac{4 - 2x^2}{\sqrt{4 - x^2}}$.
  3. Dresser le tableau de variations de $f$ sur $\interff{-2}{2}$.
  4. On s’intéresse à la dérivabilité de $f$ en $2$.
     1. Montrer que, pour tout $x \in \interfo{0}{2}$, $\dfrac{f(x) - f(2)}{x - 2} = -\dfrac{x\sqrt{2 + x}}{\sqrt{2 - x}}$.
     2. En déduire que $f$ n’est pas dérivable en $2$. Interpréter graphiquement.
  5. On admet que, pour tout $x \in \interoo{-2}{2}$, $f''(x) = \dfrac{2x(x^2 - 6)}{(4 - x^2)\sqrt{4 - x^2}}$. Étudier la convexité de $f$ sur $\interoo{-2}{2}$ et déterminer le point d’inflexion de $\mathcal{C}$.
  6. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ en l’origine, et la position de $\mathcal{C}$ par rapport à $T$. Vérifier ce résultat par le calcul sur $\interff{0}{2}$.
  7. Montrer que l’équation $f(x) = 1$ admet exactement deux solutions dans $\interff{-2}{2}$, puis les calculer en posant $X = x^2$.

indices:
  - |
    Question 2 : produit de $x$ et de $\sqrt{u(x)}$ avec $u(x) = 4 - x^2$, puis réduction au même dénominateur. Question 4.a : écris $4 - x^2 = (2 - x)(2 + x)$ et $x - 2 = -\left(\sqrt{2 - x}\right)^2$ pour $x < 2$.
  - |
    Question 5 : sur $\interoo{-2}{2}$, $x^2 < 4$, donc $x^2 - 6 < 0$ ; le dénominateur est strictement positif. Le signe de $f''(x)$ est donc celui de $-x$.
  - |
    Question 7 : regarde le signe de $f$ sur $\interff{-2}{0}$, puis utilise le corollaire du théorème des valeurs intermédiaires sur $\interff{0}{\sqrt{2}}$ et sur $\interff{\sqrt{2}}{2}$. Pour le calcul, $f(x) = 1$ avec $x > 0$ équivaut à $x^2(4 - x^2) = 1$.

correction: |
  **1.** L’intervalle $\interff{-2}{2}$ est symétrique par rapport à $0$, et pour tout $x$ de cet intervalle, $f(-x) = -x\sqrt{4 - (-x)^2} = -x\sqrt{4 - x^2} = -f(x)$. La fonction $f$ est impaire : $\mathcal{C}$ est symétrique par rapport à l’origine.

  **2.** Pour $x \in \interoo{-2}{2}$, $u(x) = 4 - x^2 > 0$ et $u'(x) = -2x$, donc la dérivée de $\sqrt{4 - x^2}$ est $\dfrac{-2x}{2\sqrt{4 - x^2}} = \dfrac{-x}{\sqrt{4 - x^2}}$. Par produit :

  $$
  f'(x) = \sqrt{4 - x^2} + x \times \frac{-x}{\sqrt{4 - x^2}} = \frac{(4 - x^2) - x^2}{\sqrt{4 - x^2}} = \frac{4 - 2x^2}{\sqrt{4 - x^2}}.
  $$

  **3.** Le dénominateur est strictement positif, donc $f'(x)$ a le signe de $4 - 2x^2 = 2(2 - x^2)$, positif entre les racines $-\sqrt{2}$ et $\sqrt{2}$. On calcule $f(\sqrt{2}) = \sqrt{2} \times \sqrt{2} = 2$, $f(-\sqrt{2}) = -2$ et $f(-2) = f(2) = 0$.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -2 & & -\sqrt{2} & & \sqrt{2} & & 2 \\
  \hline
  f'(x) & \| & - & 0 & + & 0 & - & \| \\
  \hline
   & 0 & & & & 2 & & \\
  f & & \searrow & & \nearrow & & \searrow & \\
   & & & -2 & & & & 0 \\
  \hline
  \end{array}
  $$

  **4.a.** Pour $x \in \interfo{0}{2}$, $f(2) = 0$ et $\sqrt{4 - x^2} = \sqrt{2 - x}\,\sqrt{2 + x}$. Comme $x - 2 = -(2 - x) = -\left(\sqrt{2 - x}\right)^2$ :

  $$
  \frac{f(x) - f(2)}{x - 2} = \frac{x\sqrt{2 - x}\,\sqrt{2 + x}}{-\left(\sqrt{2 - x}\right)^2} = -\frac{x\sqrt{2 + x}}{\sqrt{2 - x}}.
  $$

  **4.b.** Quand $x$ tend vers $2$ par valeurs inférieures, $x\sqrt{2 + x}$ tend vers $2 \times 2 = 4$ et $\sqrt{2 - x}$ tend vers $0$ par valeurs positives. Donc le taux d’accroissement tend vers $-\infty$ : il n’a pas de limite finie, et $f$ n’est pas dérivable en $2$. La courbe $\mathcal{C}$ admet au point $(2\,;\,0)$ une **tangente verticale**. Par symétrie, c’est aussi le cas au point $(-2\,;\,0)$.

  **5.** Pour $x \in \interoo{-2}{2}$, $x^2 < 4$, donc $x^2 - 6 < 0$ ; de plus $(4 - x^2)\sqrt{4 - x^2} > 0$. Donc $f''(x)$ a le signe de $-x$ : $f''(x) \geq 0$ sur $\interof{-2}{0}$ et $f''(x) \leq 0$ sur $\interfo{0}{2}$.

  La fonction $f$ est convexe sur $\interof{-2}{0}$ et concave sur $\interfo{0}{2}$. Comme $f''$ s’annule en changeant de signe en $0$ et que $f(0) = 0$, l’origine $O$ est le point d’inflexion de $\mathcal{C}$.

  **6.** $f'(0) = \dfrac{4}{2} = 2$ et $f(0) = 0$ : $T$ a pour équation $y = 2x$. Sur $\interof{-2}{0}$, $f$ est convexe, donc $\mathcal{C}$ est au-dessus de $T$ ; sur $\interfo{0}{2}$, $f$ est concave, donc $\mathcal{C}$ est en dessous de $T$. La courbe traverse $T$ en $O$.

  Vérification sur $\interff{0}{2}$ : $2x - f(x) = x\left(2 - \sqrt{4 - x^2}\right)$. Or $x \geq 0$ et $4 - x^2 \leq 4$, donc $\sqrt{4 - x^2} \leq 2$. Le produit est positif : $f(x) \leq 2x$.

  **7.** Sur $\interff{-2}{0}$, $x \leq 0$ et $\sqrt{4 - x^2} \geq 0$, donc $f(x) \leq 0 < 1$ : pas de solution.

  - Sur $\interff{0}{\sqrt{2}}$, $f$ est continue et strictement croissante de $0$ à $2$. Comme $1 \in \interff{0}{2}$, l’équation a une unique solution dans cet intervalle.
  - Sur $\interff{\sqrt{2}}{2}$, $f$ est continue et strictement décroissante de $2$ à $0$ : une unique solution dans cet intervalle.

  Il y a donc exactement deux solutions, toutes deux positives. Pour $x > 0$, $f(x) = 1 \iff x^2(4 - x^2) = 1$ (les deux membres étant positifs, on peut élever au carré). En posant $X = x^2$ : $X^2 - 4X + 1 = 0$, de discriminant $\Delta = 16 - 4 = 12$, donc $X = \dfrac{4 \pm 2\sqrt{3}}{2} = 2 \pm \sqrt{3}$. Ces deux valeurs sont positives, et les solutions sont :

  $$
  x_1 = \sqrt{2 - \sqrt{3}} \approx 0,518 \quad \text{et} \quad x_2 = \sqrt{2 + \sqrt{3}} \approx 1,932.
  $$
---
