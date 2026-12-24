---
titre: Équations de tangentes
type: application
notion: Tangente
difficulte: Moyen
ordre: 7

enonce: |
  1. Soit $f(x) = \mathrm{e}^{2x}$. Déterminer l’équation de la tangente à la courbe de $f$ au point d’abscisse $1$.
  2. Soit $g(x) = (x + 1)\mathrm{e}^{x}$. Déterminer l’équation de la tangente à la courbe de $g$ au point d’abscisse $0$.

indices:
  - |
    Piste générale : la tangente en $a$ a pour équation $y = f'(a)(x - a) + f(a)$.
  - |
    Plus précis : $f'(x) = 2\mathrm{e}^{2x}$ et $g'(x) = (x + 2)\mathrm{e}^{x}$. Pense à $\mathrm{e}^{0} = 1$.

correction: |
  > **1. Démarche.** La tangente au point d’abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$. On a donc besoin de deux nombres : $f(a)$ et $f'(a)$.

  **Étape 1 : on calcule $f(1)$.** $f(1) = \mathrm{e}^{2 \times 1} = \mathrm{e}^2$.

  **Étape 2 : on calcule $f'(1)$.** $f'(x) = 2\,\mathrm{e}^{2x}$, donc $f'(1) = 2\,\mathrm{e}^2$.

  **Étape 3 : équation de la tangente,** avec $a = 1$ :

  $$
  \begin{aligned}
  y &= 2\,\mathrm{e}^{2}(x - 1) + \mathrm{e}^{2} \\
  &= 2\,\mathrm{e}^{2}x - 2\,\mathrm{e}^{2} + \mathrm{e}^{2} \\
  &= 2\,\mathrm{e}^{2}x - \mathrm{e}^{2}.
  \end{aligned}
  $$

  **Conclusion.** La tangente a pour équation $y = 2\,\mathrm{e}^{2}x - \mathrm{e}^{2}$. *Vérification :* pour $x = 1$, on trouve $y = 2\,\mathrm{e}^2 - \mathrm{e}^2 = \mathrm{e}^2 = f(1)$.

  > **2. Démarche.** Même méthode, avec $a = 0$. Pour dériver $g$, qui est un produit, on utilise $(uv)' = u'v + uv'$.

  **Étape 1 : on calcule $g(0)$.** $g(0) = (0 + 1)\,\mathrm{e}^0 = 1 \times 1 = 1$.

  **Étape 2 : on calcule $g'(0)$.** Avec $u(x) = x + 1$ et $v(x) = \mathrm{e}^x$ :

  $$
  \begin{aligned}
  g'(x) &= 1 \times \mathrm{e}^{x} + (x + 1)\,\mathrm{e}^{x} \\
  &= (x + 2)\,\mathrm{e}^{x}.
  \end{aligned}
  $$

  Donc $g'(0) = (0 + 2)\,\mathrm{e}^0 = 2$.

  **Étape 3 : équation de la tangente.**

  $$
  y = 2(x - 0) + 1 = 2x + 1.
  $$

  **Conclusion.** La tangente à la courbe de $g$ au point d’abscisse $0$ a pour équation $y = 2x + 1$.

  **À retenir.** $f(a)$ donne le point, $f'(a)$ donne la pente : ne pas les échanger. Dans la formule, $\mathrm{e}^2$ est un nombre comme un autre, et on le garde sous forme exacte.
---
