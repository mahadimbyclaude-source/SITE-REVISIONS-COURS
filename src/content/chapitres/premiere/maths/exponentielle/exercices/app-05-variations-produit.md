---
titre: Variations d’un produit avec exponentielle
type: application
notion: Tableau de variations
difficulte: Moyen
ordre: 5

enonce: |
  Soit $f(x) = (x - 1)\mathrm{e}^{x}$ définie sur $\R$.

  1. Montrer que $f'(x) = x\,\mathrm{e}^{x}$.
  2. Dresser le tableau de variations de $f$.
  3. En déduire que $f(x) \geq -1$ pour tout réel $x$.

indices:
  - |
    Piste générale : dérive le produit $u(x) = x - 1$, $v(x) = \mathrm{e}^{x}$.
  - |
    Plus précis : $f'(x) = \mathrm{e}^{x} + (x - 1)\mathrm{e}^{x} = \mathrm{e}^{x}\,(1 + x - 1)$. Le signe de $f'$ est celui de $x$ car $\mathrm{e}^{x} > 0$.

correction: |
  > **1. Démarche.** $f$ est un produit : on utilise $(uv)' = u'v + uv'$, puis on factorise par $\mathrm{e}^x$ pour obtenir la forme demandée.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x - 1$, donc $u'(x) = 1$ ; $v(x) = \mathrm{e}^x$, donc $v'(x) = \mathrm{e}^x$.

  **Étape 2 : on applique la formule.** $f$ est dérivable sur $\R$, comme produit de fonctions dérivables, et

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^{x} + (x - 1) \times \mathrm{e}^{x} \\
  &= \mathrm{e}^{x}(1 + x - 1) \\
  &= x\,\mathrm{e}^{x}.
  \end{aligned}
  $$

  > **2. Démarche.** Le signe de $f'(x)$ donne les variations de $f$. Comme $\mathrm{e}^x > 0$, seul le facteur $x$ compte.

  **Étape 1 : signe de $f'(x)$.** Pour tout réel $x$, $\mathrm{e}^x > 0$, donc $f'(x)$ est du signe de $x$ : négatif si $x < 0$, nul si $x = 0$, positif si $x > 0$.

  **Étape 2 : valeur en $0$.** $f(0) = (0 - 1)\,\mathrm{e}^0 = -1 \times 1 = -1$.

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & & & & & \\
  f & & \searrow & & \nearrow & \\
   & & & -1 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est décroissante sur $\interof{-\infty}{0}$ et croissante sur $\interfo{0}{+\infty}$.

  > **3. Démarche.** L’inégalité « $f(x) \geq -1$ pour tout $x$ » signifie que $-1$ est le minimum de $f$. On le lit dans le tableau.

  $f$ est décroissante puis croissante : elle admet un minimum en $x = 0$, égal à $f(0) = -1$.

  **Conclusion.** Pour tout réel $x$, $f(x) \geq -1$, avec égalité seulement en $x = 0$.

  **À retenir.** Quand on dérive un produit avec une exponentielle, on factorise toujours par l’exponentielle. Comme elle est strictement positive, le signe de la dérivée se lit sur l’autre facteur.
---
