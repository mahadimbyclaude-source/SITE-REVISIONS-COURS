---
titre: Équation bicarrée et trinôme de racines données
type: application
notion: Équations du second degré
difficulte: Moyen
ordre: 8

enonce: |
  1. Résoudre dans $\C$ l’équation $z^4 + 5z^2 + 4 = 0$, en posant $Z = z^2$.
  2. Déterminer un trinôme $z^2 + bz + c$, à coefficients réels, dont les racines sont $2 + 3\mathrm{i}$ et $2 - 3\mathrm{i}$.
  3. On sait que $3 + \mathrm{i}$ est solution de l’équation $z^2 - 6z + c = 0$, où $c$ est un réel. Déterminer $c$, puis l’autre solution.

indices:
  - |
    Pour la question 1, résous d’abord $Z^2 + 5Z + 4 = 0$, puis, pour chaque valeur de $Z$, l’équation $z^2 = Z$. Pour la question 2, utilise la somme et le produit des racines.
  - |
    Pour la question 3, les coefficients sont réels : l’autre solution est le conjugué de $3 + \mathrm{i}$, et $c$ est le produit des deux solutions.

correction: |
  > **1. Démarche.** L’équation ne contient que $z^4 = \left(z^2\right)^2$ et $z^2$ : avec $Z = z^2$, elle devient du second degré. On résout en $Z$, puis on revient à $z$.

  $Z^2 + 5Z + 4 = 0$ a pour racines évidentes $Z = -1$ et $Z = -4$ (car $1 - 5 + 4 = 0$ et le produit des racines vaut $4$).

  - $z^2 = -1 \iff z^2 - \mathrm{i}^2 = 0 \iff (z - \mathrm{i})(z + \mathrm{i}) = 0 \iff z = \mathrm{i}$ ou $z = -\mathrm{i}$.
  - $z^2 = -4 \iff z^2 - (2\mathrm{i})^2 = 0 \iff z = 2\mathrm{i}$ ou $z = -2\mathrm{i}$.

  L’équation a quatre solutions : $\mathrm{i}$, $-\mathrm{i}$, $2\mathrm{i}$ et $-2\mathrm{i}$.

  > **2. Démarche.** Si $z_1$ et $z_2$ sont les racines de $z^2 + bz + c$, alors $z^2 + bz + c = (z - z_1)(z - z_2) = z^2 - (z_1 + z_2)z + z_1 z_2$.

  $z_1 + z_2 = 4$ et $z_1 z_2 = 2^2 + 3^2 = 13$ (produit de deux conjugués). Le trinôme cherché est $z^2 - 4z + 13$, qui a bien des coefficients réels.

  > **3. Démarche.** On peut remplacer $z$ par $3 + \mathrm{i}$ et trouver $c$, ou utiliser que les racines d’un trinôme à coefficients réels sont conjuguées. On fait le calcul direct, puis on conclut avec la somme des racines.

  $(3 + \mathrm{i})^2 - 6(3 + \mathrm{i}) + c = 8 + 6\mathrm{i} - 18 - 6\mathrm{i} + c = c - 10$. Comme $3 + \mathrm{i}$ est solution, $c - 10 = 0$, donc $c = 10$.

  La somme des racines vaut $-\dfrac{b}{a} = 6$, donc l’autre solution est $6 - (3 + \mathrm{i}) = 3 - \mathrm{i}$, le conjugué de $3 + \mathrm{i}$.

  Conclusion : $c = 10$ et l’autre solution est $3 - \mathrm{i}$.

  **À retenir.** Une équation bicarrée se ramène au second degré avec $Z = z^2$. Pour un trinôme à coefficients réels, connaître une racine non réelle suffit : l’autre est sa conjuguée, la somme des racines donne $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$.
---
