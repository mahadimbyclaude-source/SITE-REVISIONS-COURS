---
titre: Un maximum avec exponentielle décroissante
type: application
notion: Tableau de variations
difficulte: Moyen
ordre: 6

enonce: |
  Soit $f(x) = x\,\mathrm{e}^{-x}$ définie sur $\R$.

  1. Montrer que $f'(x) = (1 - x)\,\mathrm{e}^{-x}$.
  2. Dresser le tableau de variations de $f$.
  3. Donner le maximum de $f$ sous forme exacte.

indices:
  - |
    Piste générale : $u(x) = x$ et $v(x) = \mathrm{e}^{-x}$, avec $v'(x) = -\mathrm{e}^{-x}$.
  - |
    Plus précis : $f'(x) = \mathrm{e}^{-x} - x\,\mathrm{e}^{-x}$. Factorise par $\mathrm{e}^{-x}$.

correction: |
  > **1. Démarche.** $f$ est un produit : $(uv)' = u'v + uv'$. Attention à la dérivée de $\mathrm{e}^{-x}$, qui est $-\mathrm{e}^{-x}$.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x$, donc $u'(x) = 1$ ; $v(x) = \mathrm{e}^{-x}$, donc $v'(x) = -\mathrm{e}^{-x}$.

  **Étape 2 : on applique la formule.** $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^{-x} + x \times \left(-\mathrm{e}^{-x}\right) \\
  &= \mathrm{e}^{-x} - x\,\mathrm{e}^{-x} \\
  &= (1 - x)\,\mathrm{e}^{-x}.
  \end{aligned}
  $$

  > **2. Démarche.** Comme $\mathrm{e}^{-x} > 0$, le signe de $f'(x)$ est celui de $1 - x$.

  **Étape 1 : signe de $f'(x)$.** $1 - x > 0 \iff x < 1$. Donc $f'(x)$ est positif avant $1$, nul en $1$ et négatif après.

  **Étape 2 : valeur en $1$.** $f(1) = 1 \times \mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}}$.

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & \dfrac{1}{\mathrm{e}} & & \\
  f & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est croissante sur $\interof{-\infty}{1}$ et décroissante sur $\interfo{1}{+\infty}$.

  > **3. Démarche.** On lit le maximum dans le tableau. « Forme exacte » : on garde $\mathrm{e}$ dans la réponse.

  $f$ est croissante puis décroissante : elle atteint son maximum en $x = 1$.

  **Conclusion.** Le maximum de $f$ est $f(1) = \dfrac{1}{\mathrm{e}}$, soit environ $0{,}37$. Il est atteint pour $x = 1$.

  **À retenir.** L’erreur classique est d’oublier le signe « $-$ » dans la dérivée de $\mathrm{e}^{-x}$. Et attention à la question posée : le maximum est la **valeur** $\dfrac{1}{\mathrm{e}}$, pas l’abscisse $1$.
---
