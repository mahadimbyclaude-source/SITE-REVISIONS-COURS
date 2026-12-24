---
titre: Dériver des fonctions avec exponentielle
type: application
notion: 'Dérivation de $\exp(ax+b)$'
difficulte: Facile
ordre: 2

enonce: |
  Calculer la dérivée de chaque fonction (définie sur $\R$).

  1. $f(x) = \mathrm{e}^{2x}$
  2. $g(x) = 3\mathrm{e}^{-x}$
  3. $h(x) = \mathrm{e}^{x} + x^2$
  4. $k(x) = (x + 1)\mathrm{e}^{x}$
  5. $l(x) = \mathrm{e}^{3x - 1}$

indices:
  - |
    Piste générale : $\left(\mathrm{e}^{ax+b}\right)' = a\,\mathrm{e}^{ax+b}$. Pour un produit $uv$, $(uv)' = u'v + uv'$.
  - |
    Plus précis : pour $k(x)$, prends $u(x) = x + 1$ et $v(x) = \mathrm{e}^{x}$ puis factorise par $\mathrm{e}^{x}$.

correction: |
  > **1. Démarche.** La fonction est de la forme $x \mapsto \mathrm{e}^{ax + b}$ : sa dérivée est $x \mapsto a\,\mathrm{e}^{ax + b}$. On lit le nombre $a$ qui multiplie $x$.

  $f$ est dérivable sur $\R$. Ici $a = 2$ et $b = 0$, donc

  $$
  f'(x) = 2\,\mathrm{e}^{2x}.
  $$

  > **2. Démarche.** Le nombre $3$ est une constante multiplicative : il reste devant la dérivée. On dérive $\mathrm{e}^{-x}$, pour lequel $a = -1$.

  $g$ est dérivable sur $\R$. La dérivée de $x \mapsto \mathrm{e}^{-x}$ est $x \mapsto -\mathrm{e}^{-x}$, donc

  $$
  g'(x) = 3 \times \left(-\mathrm{e}^{-x}\right) = -3\,\mathrm{e}^{-x}.
  $$

  > **3. Démarche.** C’est une somme : on dérive chaque terme séparément. L’exponentielle est sa propre dérivée.

  $h$ est dérivable sur $\R$, comme somme de fonctions dérivables. La dérivée de $\mathrm{e}^x$ est $\mathrm{e}^x$ et celle de $x^2$ est $2x$, donc

  $$
  h'(x) = \mathrm{e}^{x} + 2x.
  $$

  > **4. Démarche.** C’est un produit de deux fonctions de $x$ : on utilise $(uv)' = u'v + uv'$, puis on factorise par $\mathrm{e}^x$.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x + 1$, donc $u'(x) = 1$ ; $v(x) = \mathrm{e}^x$, donc $v'(x) = \mathrm{e}^x$.

  **Étape 2 : on applique la formule.** $k$ est dérivable sur $\R$, comme produit de fonctions dérivables, et

  $$
  \begin{aligned}
  k'(x) &= 1 \times \mathrm{e}^{x} + (x + 1) \times \mathrm{e}^{x} \\
  &= \mathrm{e}^{x}\left[1 + (x + 1)\right] \\
  &= (x + 2)\,\mathrm{e}^{x}.
  \end{aligned}
  $$

  > **5. Démarche.** On retrouve la forme $\mathrm{e}^{ax + b}$, avec $a = 3$ et $b = -1$. L’exposant ne change pas quand on dérive.

  $l$ est dérivable sur $\R$ et

  $$
  l'(x) = 3\,\mathrm{e}^{3x - 1}.
  $$

  **À retenir.** La dérivée de $\mathrm{e}^{ax + b}$ est $a\,\mathrm{e}^{ax + b}$ : on multiplie par $a$ et on garde l’exposant. L’exposant ne « descend » pas comme dans $(x^n)' = n x^{n-1}$.
---
