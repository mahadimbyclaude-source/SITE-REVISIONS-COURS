---
titre: Simplifier des expressions
type: application
notion: Propriétés algébriques
difficulte: Facile
ordre: 1

enonce: |
  Simplifier les expressions suivantes.

  1. $A = \mathrm{e}^{3} \times \mathrm{e}^{-5}$
  2. $B = \dfrac{\left(\mathrm{e}^{2}\right)^3}{\mathrm{e}^{4}}$
  3. $C(x) = \dfrac{\mathrm{e}^{x+1}}{\mathrm{e}^{x-2}}$
  4. $D(x) = \left(\mathrm{e}^{x} + \mathrm{e}^{-x}\right)^2 - \left(\mathrm{e}^{x} - \mathrm{e}^{-x}\right)^2$

indices:
  - |
    Piste générale : utilise $\mathrm{e}^a \times \mathrm{e}^b = \mathrm{e}^{a+b}$, $\dfrac{\mathrm{e}^a}{\mathrm{e}^b} = \mathrm{e}^{a-b}$ et $\left(\mathrm{e}^a\right)^n = \mathrm{e}^{na}$.
  - |
    Plus précis : pour $D(x)$, développe avec les identités remarquables et utilise $\mathrm{e}^{x} \times \mathrm{e}^{-x} = \mathrm{e}^0 = 1$.

correction: |
  > **1. Démarche.** On multiplie deux exponentielles : on additionne les exposants, avec $\mathrm{e}^a \times \mathrm{e}^b = \mathrm{e}^{a+b}$.

  $$
  A = \mathrm{e}^{3} \times \mathrm{e}^{-5} = \mathrm{e}^{3 + (-5)} = \mathrm{e}^{-2}.
  $$

  On peut aussi écrire $A = \dfrac{1}{\mathrm{e}^2}$.

  > **2. Démarche.** On simplifie d’abord le numérateur avec $\left(\mathrm{e}^a\right)^n = \mathrm{e}^{na}$, puis le quotient avec $\dfrac{\mathrm{e}^a}{\mathrm{e}^b} = \mathrm{e}^{a-b}$.

  $$
  \begin{aligned}
  B &= \frac{\left(\mathrm{e}^{2}\right)^3}{\mathrm{e}^{4}} = \frac{\mathrm{e}^{3 \times 2}}{\mathrm{e}^{4}} \\
  &= \frac{\mathrm{e}^{6}}{\mathrm{e}^{4}} = \mathrm{e}^{6 - 4} = \mathrm{e}^{2}.
  \end{aligned}
  $$

  > **3. Démarche.** C’est encore un quotient. L’exposant du dénominateur a deux termes : on le met entre parenthèses pour ne pas se tromper de signe.

  $$
  \begin{aligned}
  C(x) &= \mathrm{e}^{(x + 1) - (x - 2)} \\
  &= \mathrm{e}^{x + 1 - x + 2} \\
  &= \mathrm{e}^{3}.
  \end{aligned}
  $$

  **Conclusion.** $C(x) = \mathrm{e}^3$ : l’expression ne dépend pas de $x$.

  > **4. Démarche.** On développe chaque carré avec une identité remarquable, puis on soustrait. La clé est le double produit : $\mathrm{e}^{x} \times \mathrm{e}^{-x} = \mathrm{e}^{x - x} = \mathrm{e}^0 = 1$.

  **Étape 1 : premier carré.** Avec $(a + b)^2 = a^2 + 2ab + b^2$ :

  $$
  \begin{aligned}
  \left(\mathrm{e}^{x} + \mathrm{e}^{-x}\right)^2 &= \mathrm{e}^{2x} + 2 \times 1 + \mathrm{e}^{-2x} \\
  &= \mathrm{e}^{2x} + 2 + \mathrm{e}^{-2x}.
  \end{aligned}
  $$

  **Étape 2 : second carré.** Avec $(a - b)^2 = a^2 - 2ab + b^2$ :

  $$
  \left(\mathrm{e}^{x} - \mathrm{e}^{-x}\right)^2 = \mathrm{e}^{2x} - 2 + \mathrm{e}^{-2x}.
  $$

  **Étape 3 : différence.** Les termes $\mathrm{e}^{2x}$ et $\mathrm{e}^{-2x}$ se simplifient :

  $$
  \begin{aligned}
  D(x) &= \left(\mathrm{e}^{2x} + 2 + \mathrm{e}^{-2x}\right) - \left(\mathrm{e}^{2x} - 2 + \mathrm{e}^{-2x}\right) \\
  &= \mathrm{e}^{2x} + 2 + \mathrm{e}^{-2x} - \mathrm{e}^{2x} + 2 - \mathrm{e}^{-2x} \\
  &= 4.
  \end{aligned}
  $$

  **Conclusion.** $D(x) = 4$ pour tout réel $x$.

  **À retenir.** Les règles sont celles des puissances. Attention : elles concernent les produits et les quotients, pas les sommes. $\mathrm{e}^a + \mathrm{e}^b$ ne se simplifie pas, et $\left(\mathrm{e}^x\right)^2 = \mathrm{e}^{2x}$, pas $\mathrm{e}^{x^2}$.
---
