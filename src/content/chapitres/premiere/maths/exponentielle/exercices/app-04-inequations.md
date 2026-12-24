---
titre: Résoudre des inéquations
type: application
notion: Inéquations avec exponentielle
difficulte: Facile
ordre: 4

enonce: |
  Résoudre dans $\R$ les inéquations suivantes.

  1. $\mathrm{e}^{3x} \geq \mathrm{e}^{x + 4}$
  2. $\mathrm{e}^{-x + 1} < 1$
  3. $(x - 3)\mathrm{e}^{x} > 0$

indices:
  - |
    Piste générale : la fonction exponentielle est strictement croissante, donc $\mathrm{e}^a \leq \mathrm{e}^b$ équivaut à $a \leq b$ (le sens de l’inégalité ne change pas).
  - |
    Plus précis : $1 = \mathrm{e}^{0}$. Pour la 3, l’exponentielle est strictement positive donc le signe du produit est celui de $x - 3$.

correction: |
  > **1. Démarche.** L’exponentielle est strictement croissante sur $\R$ : $\mathrm{e}^A \geq \mathrm{e}^B \iff A \geq B$. Le sens de l’inégalité est conservé.

  $$
  \begin{aligned}
  \mathrm{e}^{3x} \geq \mathrm{e}^{x + 4} &\iff 3x \geq x + 4 \\
  &\iff 2x \geq 4 \\
  &\iff x \geq 2.
  \end{aligned}
  $$

  **Conclusion.** $S = \interfo{2}{+\infty}$.

  > **2. Démarche.** Le second membre n’est pas une exponentielle, mais on peut l’écrire comme une exponentielle : $1 = \mathrm{e}^0$. On compare ensuite les exposants.

  $$
  \begin{aligned}
  \mathrm{e}^{-x + 1} < 1 &\iff \mathrm{e}^{-x + 1} < \mathrm{e}^{0} \\
  &\iff -x + 1 < 0 \\
  &\iff -x < -1 \\
  &\iff x > 1.
  \end{aligned}
  $$

  À la dernière ligne, on multiplie par $-1$ : le sens de l’inégalité change.

  **Conclusion.** $S = \interoo{1}{+\infty}$.

  > **3. Démarche.** On étudie le signe d’un produit. Le facteur $\mathrm{e}^x$ est toujours strictement positif : il ne change pas le signe.

  Pour tout réel $x$, $\mathrm{e}^x > 0$, donc $(x - 3)\,\mathrm{e}^x$ est du signe de $x - 3$. Ainsi

  $$
  \begin{aligned}
  & (x - 3)\,\mathrm{e}^{x} > 0 \\
  \iff\ & x - 3 > 0 \\
  \iff\ & x > 3.
  \end{aligned}
  $$

  **Conclusion.** $S = \interoo{3}{+\infty}$.

  **À retenir.** Pour comparer une exponentielle à un nombre, on écrit ce nombre sous forme d’exponentielle : $1 = \mathrm{e}^0$, $\mathrm{e} = \mathrm{e}^1$, $\dfrac{1}{\mathrm{e}} = \mathrm{e}^{-1}$. On garde des crochets ouverts quand l’inégalité est stricte.
---
