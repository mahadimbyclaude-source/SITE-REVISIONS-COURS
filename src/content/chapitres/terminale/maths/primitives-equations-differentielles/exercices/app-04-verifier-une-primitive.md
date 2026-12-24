---
titre: Vérifier ou chercher une primitive par identification
type: application
notion: Primitives
difficulte: Moyen
ordre: 4

enonce: |
  1. Montrer que $F(x) = (x - 1)\mathrm{e}^x$ est une primitive de $f(x) = x\,\mathrm{e}^x$ sur $\R$.
  2. Déterminer les réels $a$ et $b$ tels que $G(x) = (ax + b)\mathrm{e}^{-x}$ soit une primitive de $g(x) = x\,\mathrm{e}^{-x}$ sur $\R$.
  3. Montrer que $H(x) = x\ln x - x$ est une primitive de $\ln$ sur $\interoo{0}{+\infty}$.
  4. Montrer que $K_1(x) = \dfrac{(x + 1)^2}{2}$ et $K_2(x) = \dfrac{x^2}{2} + x$ sont deux primitives de la même fonction sur $\R$. Est-ce surprenant ?

indices:
  - |
    Pour vérifier qu’une fonction est une primitive, on la dérive et on compare avec la fonction de départ. Les produits se dérivent avec $(uv)' = u'v + uv'$.
  - |
    Pour la question 2, dérive $G$, factorise par $\mathrm{e}^{-x}$, puis identifie les coefficients avec $x\,\mathrm{e}^{-x}$ : le coefficient de $x$ et le terme constant doivent être égaux.

correction: |
  > **1. Démarche.** Vérifier qu’une fonction est une primitive, c’est la dériver : on doit retrouver $f$.

  **Étape 1 : dérivée du produit.** Avec $u(x) = x - 1$, $u'(x) = 1$, $v(x) = \mathrm{e}^x$ et $v'(x) = \mathrm{e}^x$ :

  $$
  \begin{aligned}
  F'(x) &= 1 \times \mathrm{e}^x + (x - 1)\mathrm{e}^x \\
  &= (1 + x - 1)\mathrm{e}^x \\
  &= x\,\mathrm{e}^x.
  \end{aligned}
  $$

  **Conclusion.** Pour tout réel $x$, $F'(x) = f(x)$ : $F$ est une primitive de $f$ sur $\R$.

  > **2. Démarche.** On ne connaît pas $a$ et $b$ : on dérive $G$ en les gardant comme paramètres, puis on impose $G' = g$. Deux expressions de la forme $(\alpha x + \beta)\mathrm{e}^{-x}$ sont égales pour tout $x$ si elles ont les mêmes coefficients.

  **Étape 1 : dérivée de $G$.** Avec $u(x) = ax + b$, $u'(x) = a$, $v(x) = \mathrm{e}^{-x}$ et $v'(x) = -\mathrm{e}^{-x}$ :

  $$
  \begin{aligned}
  G'(x) &= a\,\mathrm{e}^{-x} - (ax + b)\mathrm{e}^{-x} \\
  &= (-ax + a - b)\mathrm{e}^{-x}.
  \end{aligned}
  $$

  **Étape 2 : identification.** On veut $G'(x) = x\,\mathrm{e}^{-x}$ pour tout réel $x$. Comme $\mathrm{e}^{-x} \neq 0$, cela revient à $-ax + a - b = x$ pour tout réel $x$ :

  $$
  \begin{aligned}
  & \begin{cases} -a = 1 \\ a - b = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = -1 \\ b = a \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = -1 \\ b = -1 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $a = -1$ et $b = -1$ : $G(x) = (-x - 1)\mathrm{e}^{-x}$ est une primitive de $g$.

  > **3. Démarche.** On dérive $H$ : le produit $x\ln x$ se dérive avec $(uv)' = u'v + uv'$.

  **Étape 1 : dérivée du produit $x\ln x$.**

  $$
  1 \times \ln x + x \times \frac{1}{x} = \ln x + 1.
  $$

  **Étape 2 : dérivée de $H$.** $H'(x) = \ln x + 1 - 1 = \ln x$.

  **Conclusion.** $H$ est une primitive de $\ln$ sur $\interoo{0}{+\infty}$.

  > **4. Démarche.** On dérive les deux fonctions, puis on compare leur différence avec la propriété du cours : deux primitives d’une même fonction diffèrent d’une constante.

  **Étape 1 : dérivées.**

  $$
  \begin{aligned}
  K_1'(x) &= \frac{2(x + 1)}{2} = x + 1 \\
  K_2'(x) &= \frac{2x}{2} + 1 = x + 1
  \end{aligned}
  $$

  $K_1$ et $K_2$ sont donc deux primitives de la même fonction $x \mapsto x + 1$.

  **Étape 2 : comparaison.** On développe $K_1$ :

  $$
  \begin{aligned}
  K_1(x) &= \frac{x^2 + 2x + 1}{2} \\
  &= \frac{x^2}{2} + x + \frac{1}{2} \\
  &= K_2(x) + \frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** Ce n’est pas surprenant : deux primitives d’une même fonction sur un intervalle diffèrent d’une constante, ici $\dfrac{1}{2}$.

  **À retenir.** Pour vérifier une primitive, on dérive. Pour en chercher une d’une forme imposée, on dérive la forme avec des coefficients inconnus et on identifie. Deux primitives d’une même fonction sur un intervalle diffèrent toujours d’une constante.
---
