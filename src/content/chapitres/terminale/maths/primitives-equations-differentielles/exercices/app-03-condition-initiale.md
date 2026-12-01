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

  **1.** Les primitives de $f$ sont $x \mapsto x^4 - x^2 + 5x + C$. La condition $F(1) = 0$ donne $1 - 1 + 5 + C = 0$, soit $C = -5$. Donc $F(x) = x^4 - x^2 + 5x - 5$.

  **2.** Les primitives de $g$ sont $x \mapsto -\mathrm{e}^{-x} + C$. La condition $G(0) = 2$ donne $-1 + C = 2$, soit $C = 3$. Donc $G(x) = 3 - \mathrm{e}^{-x}$.

  **3.** Les primitives de $h$ sur $\interoo{0}{+\infty}$ sont $x \mapsto \ln x + C$. La condition $H(\mathrm{e}) = 3$ donne $1 + C = 3$, soit $C = 2$. Donc $H(x) = \ln x + 2$.

  **4.** La position est une primitive de la vitesse : $x(t) = 3t^2 - t^3 + C$. La condition $x(0) = 2$ donne $C = 2$, donc $x(t) = 3t^2 - t^3 + 2$.

  **À retenir.** Pour trouver « la » primitive qui vérifie une condition, on écrit $F(x) + C$ puis on calcule $C$ avec la condition. En physique, la position est une primitive de la vitesse, et la vitesse une primitive de l’accélération : la position initiale fixe la constante.
---
