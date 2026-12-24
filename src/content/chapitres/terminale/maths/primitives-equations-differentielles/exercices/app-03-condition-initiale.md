---
titre: Primitive vérifiant une condition
type: application
notion: Primitives
difficulte: Facile
ordre: 3

enonce: |
  1. Déterminer la primitive $F$ de $f(x) = 4x^3 - 2x + 5$ sur $\R$ telle que $F(1) = 0$.
  2. Déterminer la primitive $G$ de $g(x) = \mathrm{e}^{-x}$ sur $\R$ telle que $G(0) = 2$.
  3. Déterminer la primitive $H$ de $h(x) = \dfrac{1}{x}$ sur $\interoo{0}{+\infty}$ telle que $H(\mathrm{e}) = 3$.
  4. Un mobile se déplace sur un axe avec la vitesse $v(t) = 6t - 3t^2$ (en m/s). À l’instant $t = 0$, il est à la position $x(0) = 2$. Sachant que la position $x$ est une primitive de la vitesse, exprimer $x(t)$.

indices:
  - |
    Écris d’abord **toutes** les primitives, sous la forme $F(x) + C$. La condition donne une équation d’inconnue $C$.
  - |
    Une primitive de $\mathrm{e}^{-x}$ est $-\mathrm{e}^{-x}$ (dérive pour vérifier). Pour la question 3, $\ln \mathrm{e} = 1$.

correction: |
  > **Démarche générale.** Une fonction a une infinité de primitives, qui diffèrent d’une constante $C$. On écrit la forme générale, puis on traduit la condition par une équation qui donne la valeur de $C$ : la primitive cherchée est alors unique.

  **1.** **Étape 1 : toutes les primitives de $f$.** Elles sont de la forme $F(x) = x^4 - x^2 + 5x + C$, avec $C \in \R$.

  **Étape 2 : calcul de $C$.**

  $$
  \begin{aligned}
  F(1) = 0 &\iff 1 - 1 + 5 + C = 0 \\
  &\iff C = -5.
  \end{aligned}
  $$

  **Conclusion.** $F(x) = x^4 - x^2 + 5x - 5$.

  **2.** **Étape 1 : toutes les primitives de $g$.** La dérivée de $\mathrm{e}^{-x}$ est $-\mathrm{e}^{-x}$, donc elles sont de la forme $G(x) = -\mathrm{e}^{-x} + C$, avec $C \in \R$.

  **Étape 2 : calcul de $C$.**

  $$
  \begin{aligned}
  G(0) = 2 &\iff -\mathrm{e}^0 + C = 2 \\
  &\iff -1 + C = 2 \\
  &\iff C = 3.
  \end{aligned}
  $$

  **Conclusion.** $G(x) = 3 - \mathrm{e}^{-x}$.

  **3.** **Étape 1 : toutes les primitives de $h$.** Sur $\interoo{0}{+\infty}$, elles sont de la forme $H(x) = \ln x + C$, avec $C \in \R$.

  **Étape 2 : calcul de $C$.** Comme $\ln \mathrm{e} = 1$ :

  $$
  \begin{aligned}
  H(\mathrm{e}) = 3 &\iff 1 + C = 3 \\
  &\iff C = 2.
  \end{aligned}
  $$

  **Conclusion.** $H(x) = \ln x + 2$.

  **4.** **Étape 1 : toutes les primitives de $v$.** $x(t) = 6 \times \dfrac{t^2}{2} - 3 \times \dfrac{t^3}{3} + C = 3t^2 - t^3 + C$.

  **Étape 2 : calcul de $C$.** $x(0) = 2$ donne $0 - 0 + C = 2$, donc $C = 2$.

  **Conclusion.** La position du mobile est $x(t) = 3t^2 - t^3 + 2$ (en m).

  **À retenir.** Pour trouver « la » primitive qui vérifie une condition, on écrit $F(x) + C$ puis on calcule $C$ avec la condition. En physique, la position est une primitive de la vitesse, et la vitesse une primitive de l’accélération : la position initiale fixe la constante.
---
