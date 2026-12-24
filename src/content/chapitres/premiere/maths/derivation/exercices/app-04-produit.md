---
titre: Dériver un produit
type: application
notion: Dériver un produit
difficulte: Moyen
ordre: 4
enonce: |
  Calculer la dérivée des fonctions suivantes.

  1. $f(x) = (2x + 1)\sqrt{x}$ sur $\interoo{0}{+\infty}$ (donner le résultat sous la forme d’un seul quotient)
  2. $g(x) = (x^2 + 1)(3 - x)$ sur $\R$
indices:
  - |
    Chaque fonction est un produit $u \times v$ : identifie $u$ et $v$, puis calcule $u'$ et $v'$.
  - |
    $(uv)' = u'v + uv'$. Pour $f$ : $u(x) = 2x + 1$ et $v(x) = \sqrt{x}$. Pour tout mettre sur le dénominateur $2\sqrt{x}$, utilise $\sqrt{x} \times 2\sqrt{x} = 2x$.
correction: |
  > **1. Démarche.** $f$ est un **produit** de deux fonctions : on utilise $(uv)' = u'v + uv'$. On note $u$, $v$ et leurs dérivées avant de remplacer dans la formule. On termine en mettant tout sur le même dénominateur.

  **Étape 1 : on identifie $u$ et $v$.** Pour tout $x > 0$, $f(x) = u(x) \times v(x)$ avec

  $$
  \begin{array}{ll}
  u(x) = 2x + 1 & \qquad v(x) = \sqrt{x} \\[4pt]
  u'(x) = 2 & \qquad v'(x) = \dfrac{1}{2\sqrt{x}}
  \end{array}
  $$

  Les fonctions $u$ et $v$ sont dérivables sur $\interoo{0}{+\infty}$, donc $f$ aussi.

  **Étape 2 : on applique la formule.**

  $$
  \begin{aligned}
  f'(x) &= u'(x)v(x) + u(x)v'(x) \\
  &= 2\sqrt{x} + (2x + 1) \times \frac{1}{2\sqrt{x}} \\
  &= 2\sqrt{x} + \frac{2x + 1}{2\sqrt{x}}.
  \end{aligned}
  $$

  **Étape 3 : on réduit au même dénominateur $2\sqrt{x}$.** On multiplie $2\sqrt{x}$ en haut et en bas par $2\sqrt{x}$, et on utilise $\sqrt{x} \times \sqrt{x} = x$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{2\sqrt{x} \times 2\sqrt{x}}{2\sqrt{x}} + \frac{2x + 1}{2\sqrt{x}} \\
  &= \frac{4x + 2x + 1}{2\sqrt{x}} \\
  &= \frac{6x + 1}{2\sqrt{x}}.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $x > 0$ : $f'(x) = \dfrac{6x + 1}{2\sqrt{x}}$.

  > **2. Démarche.** C’est encore un produit : même formule, avec $u(x) = x^2 + 1$ et $v(x) = 3 - x$.

  **Étape 1 : on identifie $u$ et $v$.** Ces deux fonctions polynômes sont dérivables sur $\R$, donc $g$ aussi.

  $$
  \begin{array}{ll}
  u(x) = x^2 + 1 & \qquad v(x) = 3 - x \\[4pt]
  u'(x) = 2x & \qquad v'(x) = -1
  \end{array}
  $$

  **Étape 2 : on applique la formule, puis on développe et on réduit.**

  $$
  \begin{aligned}
  g'(x) &= 2x(3 - x) + (x^2 + 1) \times (-1) \\
  &= 6x - 2x^2 - x^2 - 1 \\
  &= -3x^2 + 6x - 1.
  \end{aligned}
  $$

  **Conclusion.** Pour tout réel $x$ : $g'(x) = -3x^2 + 6x - 1$.

  *Vérification :* on peut aussi développer $g(x)$ avant de dériver : $g(x) = 3x^2 - x^3 + 3 - x = -x^3 + 3x^2 - x + 3$, donc $g'(x) = -3x^2 + 6x - 1$. Les deux méthodes donnent le même résultat.

  **À retenir.** La dérivée d’un produit n’est **pas** le produit des dérivées : ici, $u'(x) \times v'(x) = -2x$, ce qui n’a rien à voir avec $g'(x)$. On utilise toujours $(uv)' = u'v + uv'$.
---
