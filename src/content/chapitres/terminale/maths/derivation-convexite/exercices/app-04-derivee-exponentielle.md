---
titre: Dériver l’exponentielle d’une fonction
type: application
notion: Dérivée d’une composée
difficulte: Facile
ordre: 4

enonce: |
  1. Calculer la dérivée de chacune des fonctions suivantes, sur l’intervalle indiqué.
     1. $f(x) = \mathrm{e}^{x^2 + x}$ sur $\R$.
     2. $g(x) = \mathrm{e}^{\frac{1}{x}}$ sur $\interoo{0}{+\infty}$.
     3. $h(x) = x\,\mathrm{e}^{-2x}$ sur $\R$.
     4. $k(x) = \mathrm{e}^{\sqrt{x}}$ sur $\interoo{0}{+\infty}$.
  2. Soit $F$ la fonction définie sur $\R$ par $F(x) = \mathrm{e}^{x^2 - 4x}$.
     1. Calculer $F'(x)$, puis dresser le tableau de variations de $F$ (sans les limites).
     2. Déterminer une équation de la tangente à la courbe de $F$ au point d’abscisse $0$.

indices:
  - |
    Formule : $\left(\mathrm{e}^u\right)' = u'\,\mathrm{e}^u$. Pour $k$, $u(x) = \sqrt{x}$ et $u'(x) = \dfrac{1}{2\sqrt{x}}$.
  - |
    Pour $h$, c’est un produit : $x$ fois $\mathrm{e}^{-2x}$, dont la dérivée est $-2\,\mathrm{e}^{-2x}$. Pour $F$, comme $\mathrm{e}^{u(x)} > 0$, le signe de $F'(x)$ est celui de $u'(x)$.

correction: |
  > **1. Démarche.** On utilise $\left(\mathrm{e}^u\right)' = u'\,\mathrm{e}^u$ : on recopie l’exponentielle et on multiplie par la dérivée de l’exposant.

  **1.a. Dérivée de $f$.** $u(x) = x^2 + x$ et $u'(x) = 2x + 1$ :

  $$
  f'(x) = (2x + 1)\,\mathrm{e}^{x^2 + x}.
  $$

  **1.b. Dérivée de $g$.** $u(x) = \dfrac{1}{x}$ et $u'(x) = -\dfrac{1}{x^2}$ :

  $$
  g'(x) = -\frac{1}{x^2}\,\mathrm{e}^{\frac{1}{x}}.
  $$

  **1.c. Dérivée de $h$.** C’est un produit : $x$ multiplié par $\mathrm{e}^{-2x}$. La dérivée de $\mathrm{e}^{-2x}$ est $-2\,\mathrm{e}^{-2x}$ :

  $$
  \begin{aligned}
  h'(x) &= 1 \times \mathrm{e}^{-2x} + x \times \left(-2\,\mathrm{e}^{-2x}\right) \\
  &= (1 - 2x)\,\mathrm{e}^{-2x}.
  \end{aligned}
  $$

  **1.d. Dérivée de $k$.** $u(x) = \sqrt{x}$ et $u'(x) = \dfrac{1}{2\sqrt{x}}$ :

  $$
  k'(x) = \frac{1}{2\sqrt{x}} \times \mathrm{e}^{\sqrt{x}} = \frac{\mathrm{e}^{\sqrt{x}}}{2\sqrt{x}}.
  $$

  > **2.a. Démarche.** On dérive, puis on étudie le signe. L’exponentielle est toujours strictement positive : seul le facteur $u'$ compte.

  **Étape 1 : dérivée.** $u(x) = x^2 - 4x$ et $u'(x) = 2x - 4$, donc $F'(x) = (2x - 4)\,\mathrm{e}^{x^2 - 4x}$.

  **Étape 2 : signe.** $F'(x)$ a le signe de $2x - 4$, qui s’annule en $2$ : négatif avant, positif après.

  **Étape 3 : minimum.** $F(2) = \mathrm{e}^{4 - 8} = \mathrm{e}^{-4}$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
  F'(x) & & - & 0 & + & \\
  \hline
   & & & & & \\
  F & & \searrow & & \nearrow & \\
   & & & \mathrm{e}^{-4} & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $F$ est décroissante sur $\interof{-\infty}{2}$, croissante sur $\interfo{2}{+\infty}$, et son minimum est $\mathrm{e}^{-4}$.

  > **2.b. Démarche.** On utilise $y = F'(0)(x - 0) + F(0)$.

  $$
  \begin{aligned}
  F(0) &= \mathrm{e}^0 = 1 \\
  F'(0) &= (0 - 4) \times \mathrm{e}^0 = -4
  \end{aligned}
  $$

  **Conclusion.** La tangente au point d’abscisse $0$ a pour équation $y = -4x + 1$.

  **À retenir.** $\mathrm{e}^u$ a le même sens de variation que $u$, car le signe de $u'\,\mathrm{e}^u$ est celui de $u'$. On ne modifie jamais l’exposant en dérivant.
---
