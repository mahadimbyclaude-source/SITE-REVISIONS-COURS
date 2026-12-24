---
titre: Démontrer des égalités
type: application
notion: Calcul avec exponentielle
difficulte: Moyen
ordre: 8

enonce: |
  Démontrer les égalités suivantes, valables pour tout réel $x$.

  1. $\dfrac{\mathrm{e}^{2x} - 1}{\mathrm{e}^{x} + 1} = \mathrm{e}^{x} - 1$
  2. $\dfrac{\mathrm{e}^{x}}{1 + \mathrm{e}^{x}} = \dfrac{1}{1 + \mathrm{e}^{-x}}$

indices:
  - |
    Piste générale : pour la 1, reconnais une identité remarquable au numérateur : $\mathrm{e}^{2x} = \left(\mathrm{e}^{x}\right)^2$.
  - |
    Plus précis : pour la 2, multiplie le numérateur et le dénominateur de la fraction de droite par $\mathrm{e}^{x}$ et utilise $\mathrm{e}^{-x} \times \mathrm{e}^{x} = 1$.

correction: |
  > **1. Démarche.** On part du membre le plus compliqué, celui de gauche, et on le transforme pour obtenir l’autre. Comme $\mathrm{e}^{2x} = \left(\mathrm{e}^x\right)^2$, le numérateur est une différence de deux carrés.

  **Étape 1 : on factorise le numérateur,** avec $a^2 - b^2 = (a - b)(a + b)$ :

  $$
  \begin{aligned}
  \mathrm{e}^{2x} - 1 &= \left(\mathrm{e}^{x}\right)^2 - 1^2 \\
  &= \left(\mathrm{e}^{x} - 1\right)\left(\mathrm{e}^{x} + 1\right).
  \end{aligned}
  $$

  **Étape 2 : on simplifie.** Pour tout réel $x$, $\mathrm{e}^x > 0$, donc $\mathrm{e}^x + 1 > 1$ : le dénominateur n’est jamais nul et on peut simplifier par $\mathrm{e}^x + 1$.

  $$
  \begin{aligned}
  \frac{\mathrm{e}^{2x} - 1}{\mathrm{e}^{x} + 1} &= \frac{\left(\mathrm{e}^{x} - 1\right)\left(\mathrm{e}^{x} + 1\right)}{\mathrm{e}^{x} + 1} \\
  &= \mathrm{e}^{x} - 1.
  \end{aligned}
  $$

  **Conclusion.** L’égalité est vraie pour tout réel $x$.

  > **2. Démarche.** On part du membre de droite. Pour faire disparaître $\mathrm{e}^{-x}$, on multiplie le numérateur et le dénominateur par $\mathrm{e}^x$, puisque $\mathrm{e}^{-x} \times \mathrm{e}^x = 1$.

  On peut le faire, car $\mathrm{e}^x \neq 0$. Pour tout réel $x$ :

  $$
  \begin{aligned}
  \frac{1}{1 + \mathrm{e}^{-x}} &= \frac{1 \times \mathrm{e}^{x}}{\left(1 + \mathrm{e}^{-x}\right) \times \mathrm{e}^{x}} \\
  &= \frac{\mathrm{e}^{x}}{\mathrm{e}^{x} + \mathrm{e}^{-x} \times \mathrm{e}^{x}} \\
  &= \frac{\mathrm{e}^{x}}{\mathrm{e}^{x} + 1}.
  \end{aligned}
  $$

  **Conclusion.** On retrouve le membre de gauche : l’égalité est vraie pour tout réel $x$.

  **À retenir.** Pour démontrer une égalité, on transforme **un seul** membre jusqu’à obtenir l’autre : on n’écrit pas l’égalité à démontrer dès la première ligne. Multiplier en haut et en bas par $\mathrm{e}^x$ est l’astuce habituelle quand $\mathrm{e}^{-x}$ apparaît.
---
