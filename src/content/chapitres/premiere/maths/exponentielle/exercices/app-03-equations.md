---
titre: Résoudre des équations
type: application
notion: Équations avec exponentielle
difficulte: Facile
ordre: 3

enonce: |
  Résoudre dans $\R$ les équations suivantes.

  1. $\mathrm{e}^{2x - 1} = \mathrm{e}^{x + 3}$
  2. $\mathrm{e}^{x^2} = \mathrm{e}^{4x - 3}$
  3. $(x - 2)\mathrm{e}^{x} = 0$
  4. $\mathrm{e}^{x} = -3$

indices:
  - |
    Piste générale : $\mathrm{e}^a = \mathrm{e}^b$ équivaut à $a = b$.
  - |
    Plus précis : pour la 2, tu obtiens un trinôme $x^2 - 4x + 3 = 0$. Pour la 3, un produit est nul si l’un des facteurs est nul, et $\mathrm{e}^{x}$ n’est jamais nul. Pour la 4, pense au signe de l’exponentielle.

correction: |
  > **1. Démarche.** L’équation est de la forme $\mathrm{e}^A = \mathrm{e}^B$. L’exponentielle étant strictement croissante, elle ne prend jamais deux fois la même valeur : $\mathrm{e}^A = \mathrm{e}^B \iff A = B$.

  $$
  \begin{aligned}
  \mathrm{e}^{2x - 1} = \mathrm{e}^{x + 3} &\iff 2x - 1 = x + 3 \\
  &\iff 2x - x = 3 + 1 \\
  &\iff x = 4.
  \end{aligned}
  $$

  **Conclusion.** $S = \{4\}$. *Vérification :* $2 \times 4 - 1 = 7$ et $4 + 3 = 7$.

  > **2. Démarche.** Même équivalence. L’égalité des exposants donne cette fois une équation du second degré.

  **Étape 1 : égalité des exposants.**

  $$
  \begin{aligned}
  & \mathrm{e}^{x^2} = \mathrm{e}^{4x - 3} \\
  \iff\ & x^2 = 4x - 3 \\
  \iff\ & x^2 - 4x + 3 = 0.
  \end{aligned}
  $$

  **Étape 2 : résolution.** $\Delta = (-4)^2 - 4 \times 1 \times 3 = 16 - 12 = 4 > 0$ et $\sqrt{\Delta} = 2$. Donc

  $$
  \begin{aligned}
  x_1 &= \frac{4 - 2}{2} = 1 \\
  x_2 &= \frac{4 + 2}{2} = 3
  \end{aligned}
  $$

  **Conclusion.** $S = \{1\,;\,3\}$.

  > **3. Démarche.** C’est un produit nul : l’un des facteurs doit être nul. Or une exponentielle ne s’annule jamais.

  Pour tout réel $x$, $\mathrm{e}^x > 0$, donc $\mathrm{e}^x \neq 0$. Ainsi

  $$
  \begin{aligned}
  & (x - 2)\,\mathrm{e}^{x} = 0 \\
  \iff\ & x - 2 = 0 \\
  \iff\ & x = 2.
  \end{aligned}
  $$

  **Conclusion.** $S = \{2\}$.

  > **4. Démarche.** Avant de calculer, on compare les signes des deux membres.

  Pour tout réel $x$, $\mathrm{e}^x > 0$. Or $-3 < 0$. Un nombre strictement positif ne peut pas être égal à un nombre négatif.

  **Conclusion.** L’équation n’a pas de solution : $S = \varnothing$.

  **À retenir.** Une seule propriété règle la plupart des cas : $\mathrm{e}^x > 0$ pour tout réel $x$. Elle permet de simplifier un produit nul et de repérer tout de suite les équations impossibles.
---
