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
  > **1. Démarche.** On vérifie que l’intervalle est symétrique par rapport à $0$, puis on compare $f(-x)$ et $f(x)$.

  **Étape 1 : intervalle.** $\interff{-2}{2}$ est symétrique par rapport à $0$ : si $x$ y est, $-x$ y est aussi.

  **Étape 2 : calcul.** Comme $(-x)^2 = x^2$ :

  $$
  \begin{aligned}
  f(-x) &= -x\sqrt{4 - (-x)^2} \\
  &= -x\sqrt{4 - x^2} \\
  &= -f(x).
  \end{aligned}
  $$

  **Conclusion.** $f$ est impaire : $\mathcal{C}$ est symétrique par rapport à l’origine du repère.

  > **2. Démarche.** $f$ est un produit : $x$ multiplié par une racine carrée composée. On dérive la racine, puis le produit, et on réduit au même dénominateur.

  **Étape 1 : dérivée de la racine.** Sur $\interoo{-2}{2}$, $4 - x^2 > 0$. Avec $u(x) = 4 - x^2$ et $u'(x) = -2x$ :

  $$
  \begin{aligned}
  \left(\sqrt{4 - x^2}\right)' &= \frac{-2x}{2\sqrt{4 - x^2}} \\
  &= \frac{-x}{\sqrt{4 - x^2}}.
  \end{aligned}
  $$

  **Étape 2 : dérivée du produit.**

  $$
  \begin{aligned}
  f'(x) &= 1 \times \sqrt{4 - x^2} + x \times \frac{-x}{\sqrt{4 - x^2}} \\
  &= \frac{\left(\sqrt{4 - x^2}\right)^2 - x^2}{\sqrt{4 - x^2}} \\
  &= \frac{4 - x^2 - x^2}{\sqrt{4 - x^2}} \\
  &= \frac{4 - 2x^2}{\sqrt{4 - x^2}}.
  \end{aligned}
  $$

  > **3. Démarche.** Le dénominateur est strictement positif : le signe de $f'(x)$ est celui du trinôme $4 - 2x^2$.

  **Étape 1 : signe.** $4 - 2x^2 = 0 \iff x^2 = 2 \iff x = -\sqrt{2}$ ou $x = \sqrt{2}$. Le coefficient de $x^2$ est négatif : le trinôme est positif entre ses racines.

  **Étape 2 : valeurs.**

  $$
  \begin{aligned}
  f(\sqrt{2}) &= \sqrt{2} \times \sqrt{4 - 2} \\
  &= \sqrt{2} \times \sqrt{2} \\
  &= 2 \\
  f(-\sqrt{2}) &= -f(\sqrt{2}) \\
  &= -2 \\
  f(2) &= 2 \times \sqrt{0} \\
  &= 0 \\
  f(-2) &= -f(2) \\
  &= 0
  \end{aligned}
  $$

  **Conclusion.**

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

  > **4.a. Démarche.** On factorise $4 - x^2 = (2 - x)(2 + x)$ sous la racine, et on écrit $x - 2$ avec le carré de $\sqrt{2 - x}$ pour pouvoir simplifier.

  **Étape 1 : réécritures.** Pour $x \in \interfo{0}{2}$, $2 - x > 0$ et $2 + x > 0$, donc :

  $$
  \begin{aligned}
  \sqrt{4 - x^2} &= \sqrt{2 - x} \times \sqrt{2 + x} \\
  x - 2 &= -(2 - x) = -\left(\sqrt{2 - x}\right)^2
  \end{aligned}
  $$

  **Étape 2 : taux d’accroissement.** $f(2) = 0$, donc :

  $$
  \begin{aligned}
  \frac{f(x) - f(2)}{x - 2} &= \frac{x\sqrt{2 - x} \times \sqrt{2 + x}}{-\left(\sqrt{2 - x}\right)^2} \\
  &= -\frac{x\sqrt{2 + x}}{\sqrt{2 - x}}.
  \end{aligned}
  $$

  > **4.b. Démarche.** $f$ est dérivable en $2$ si ce taux a une limite **finie** quand $x$ tend vers $2$.

  **Étape 1 : limite.** Quand $x$ tend vers $2$ avec $x < 2$ :

  - le numérateur $x\sqrt{2 + x}$ tend vers $2 \times \sqrt{4} = 4$ ;
  - le dénominateur $\sqrt{2 - x}$ tend vers $0$ en restant positif.

  Avec le signe « $-$ », le taux tend vers $-\infty$.

  **Conclusion.** Ce n’est pas une limite finie : $f$ n’est pas dérivable en $2$. Graphiquement, $\mathcal{C}$ a une **tangente verticale** au point $(2\,;\,0)$. Par symétrie, c’est aussi le cas au point $(-2\,;\,0)$.

  > **5. Démarche.** On étudie le signe de chaque facteur de $f''(x)$. Attention, $x^2 - 6$ est toujours négatif sur l’intervalle.

  **Étape 1 : signes.** Pour $x \in \interoo{-2}{2}$, $x^2 < 4$, donc :

  - $x^2 - 6 < -2 < 0$ ;
  - $(4 - x^2)\sqrt{4 - x^2} > 0$.

  $f''(x)$ a donc le signe **contraire** de $2x$ : positif si $x < 0$, négatif si $x > 0$.

  **Étape 2 : point d’inflexion.** $f''$ s’annule en changeant de signe en $0$, et $f(0) = 0$.

  **Conclusion.** $f$ est convexe sur $\interof{-2}{0}$ et concave sur $\interfo{0}{2}$. Le point d’inflexion de $\mathcal{C}$ est l’origine $O$.

  > **6. Démarche.** On écrit l’équation de $T$, on déduit sa position de la convexité, puis on vérifie en étudiant le signe de $2x - f(x)$.

  **Étape 1 : tangente.** $f(0) = 0$ et $f'(0) = \dfrac{4 - 0}{\sqrt{4}} = 2$, donc $T$ a pour équation $y = 2x$.

  **Étape 2 : position.**

  - Sur $\interof{-2}{0}$, $f$ est convexe : $\mathcal{C}$ est au-dessus de $T$.
  - Sur $\interfo{0}{2}$, $f$ est concave : $\mathcal{C}$ est en dessous de $T$.

  **Étape 3 : vérification sur $\interff{0}{2}$.** $2x - f(x) = 2x - x\sqrt{4 - x^2} = x\left(2 - \sqrt{4 - x^2}\right)$. Or $x \geq 0$, et $4 - x^2 \leq 4$ donne $\sqrt{4 - x^2} \leq 2$. Les deux facteurs sont positifs ou nuls, donc $f(x) \leq 2x$.

  **Conclusion.** $T$ a pour équation $y = 2x$, et la courbe la traverse en $O$.

  > **7. Démarche.** On compte d’abord les solutions avec les variations, puis on les calcule en élevant au carré, ce qui donne une équation du second degré en $X = x^2$.

  **Étape 1 : sur $\interff{-2}{0}$.** $x \leq 0$ et $\sqrt{4 - x^2} \geq 0$, donc $f(x) \leq 0 < 1$ : aucune solution.

  **Étape 2 : sur $\interff{0}{\sqrt{2}}$.** $f$ est continue et strictement croissante, de $0$ à $2$. Comme $0 < 1 < 2$, il y a une unique solution.

  **Étape 3 : sur $\interff{\sqrt{2}}{2}$.** $f$ est continue et strictement décroissante, de $2$ à $0$ : il y a une unique solution. Elle est différente de la précédente, car $f(\sqrt{2}) = 2 \neq 1$.

  **Étape 4 : calcul.** Les solutions sont positives. Pour $x > 0$, les deux membres de $f(x) = 1$ sont positifs, donc on peut élever au carré :

  $$
  \begin{aligned}
  & f(x) = 1 \\
  \iff\ & x^2(4 - x^2) = 1 \\
  \iff\ & 4X - X^2 = 1 && \text{avec } X = x^2 \\
  \iff\ & X^2 - 4X + 1 = 0.
  \end{aligned}
  $$

  $\Delta = 16 - 4 = 12$ et $\sqrt{\Delta} = 2\sqrt{3}$, donc $X = 2 - \sqrt{3}$ ou $X = 2 + \sqrt{3}$. Ces deux valeurs sont comprises entre $0$ et $4$.

  **Conclusion.** L’équation $f(x) = 1$ a exactement deux solutions :

  $$
  \begin{aligned}
  x_1 &= \sqrt{2 - \sqrt{3}} \approx 0{,}518 \\
  x_2 &= \sqrt{2 + \sqrt{3}} \approx 1{,}932
  \end{aligned}
  $$

  **À retenir.** Une racine carrée qui s’annule au bord de l’intervalle donne souvent une tangente verticale : la fonction est continue mais pas dérivable en ce point.
---
