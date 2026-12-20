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

  $F'(x) = 1 \times \mathrm{e}^x + (x - 1)\mathrm{e}^x = (1 + x - 1)\mathrm{e}^x = x\,\mathrm{e}^x = f(x)$. Donc $F$ est une primitive de $f$.

  > **2. Démarche.** On ne connaît pas $a$ et $b$ : on dérive $G$ en les gardant comme paramètres, puis on impose $G' = g$. Deux expressions de la forme $(\alpha x + \beta)\mathrm{e}^{-x}$ sont égales pour tout $x$ si elles ont les mêmes coefficients.

  $$
  G'(x) = a\,\mathrm{e}^{-x} - (ax + b)\mathrm{e}^{-x} = (-ax + a - b)\mathrm{e}^{-x}.
  $$

  On veut $G'(x) = x\,\mathrm{e}^{-x}$ pour tout $x$, c’est-à-dire $-ax + a - b = x$. Il suffit d’identifier le coefficient de $x$ et le terme constant :

  $$
  \begin{cases} -a = 1 \\ a - b = 0 \end{cases}
  \iff
  \begin{cases} a = -1 \\ b = a \end{cases}
  \iff
  \begin{cases} a = -1 \\ b = -1 \end{cases}
  $$

  Donc $G(x) = (-x - 1)\mathrm{e}^{-x}$.

  > **3. Démarche.** On dérive $H$ : le produit $x\ln x$ se dérive avec $(uv)' = u'v + uv'$.

  $H'(x) = 1 \times \ln x + x \times \dfrac{1}{x} - 1 = \ln x + 1 - 1 = \ln x$. Donc $H$ est une primitive de $\ln$ sur $\interoo{0}{+\infty}$.

  > **4. Démarche.** On dérive les deux fonctions, puis on compare leur différence avec la propriété du cours : deux primitives d’une même fonction diffèrent d’une constante.

  $K_1'(x) = \dfrac{2(x + 1)}{2} = x + 1$ et $K_2'(x) = x + 1$ : ce sont deux primitives de $x \mapsto x + 1$.

  Ce n’est pas surprenant : $K_1(x) = \dfrac{x^2 + 2x + 1}{2} = \dfrac{x^2}{2} + x + \dfrac{1}{2} = K_2(x) + \dfrac{1}{2}$. Les deux primitives diffèrent de la constante $\dfrac{1}{2}$, comme le prévoit le cours.

  **À retenir.** Pour vérifier une primitive, on dérive. Pour en chercher une d’une forme imposée, on dérive la forme avec des coefficients inconnus et on identifie. Deux primitives d’une même fonction sur un intervalle diffèrent toujours d’une constante.
---
