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

  **Étape 1 : équation en $Z$.** Avec $Z = z^2$, on a $z^4 = Z^2$ : l’équation devient $Z^2 + 5Z + 4 = 0$. Son discriminant est $\Delta = 25 - 16 = 9$ :

  $$
  \begin{aligned}
  Z_1 &= \frac{-5 - 3}{2} = -4 \\
  Z_2 &= \frac{-5 + 3}{2} = -1
  \end{aligned}
  $$

  **Étape 2 : retour à $z$.**

  - $z^2 = -1 \iff z^2 - \mathrm{i}^2 = 0 \iff (z - \mathrm{i})(z + \mathrm{i}) = 0 \iff z = \mathrm{i} \ \text{ou}\ z = -\mathrm{i}$.
  - $z^2 = -4 \iff z^2 - (2\mathrm{i})^2 = 0 \iff z = 2\mathrm{i} \ \text{ou}\ z = -2\mathrm{i}$.

  **Conclusion.** L’équation a quatre solutions : $\mathrm{i}$, $-\mathrm{i}$, $2\mathrm{i}$ et $-2\mathrm{i}$.

  > **2. Démarche.** Si $z_1$ et $z_2$ sont les racines de $z^2 + bz + c$, alors $z^2 + bz + c = (z - z_1)(z - z_2) = z^2 - (z_1 + z_2)z + z_1 z_2$.

  **Étape 1 : somme et produit des racines.**

  $$
  \begin{aligned}
  z_1 + z_2 &= (2 + 3\mathrm{i}) + (2 - 3\mathrm{i}) \\
  &= 4 \\
  z_1 z_2 &= (2 + 3\mathrm{i})(2 - 3\mathrm{i}) \\
  &= 2^2 + 3^2 \\
  &= 13
  \end{aligned}
  $$

  **Étape 2 : trinôme.** $z^2 - (z_1 + z_2)z + z_1 z_2 = z^2 - 4z + 13$.

  **Conclusion.** Le trinôme cherché est $z^2 - 4z + 13$ : ses coefficients sont bien réels.

  > **3. Démarche.** On peut remplacer $z$ par $3 + \mathrm{i}$ et trouver $c$, ou utiliser que les racines d’un trinôme à coefficients réels sont conjuguées. On fait le calcul direct, puis on conclut avec la somme des racines.

  **Étape 1 : valeur de $c$.** On calcule d’abord $(3 + \mathrm{i})^2 = 9 + 6\mathrm{i} - 1 = 8 + 6\mathrm{i}$. On remplace $z$ par $3 + \mathrm{i}$ :

  $$
  \begin{aligned}
  & (3 + \mathrm{i})^2 - 6(3 + \mathrm{i}) + c \\
  =\ & 8 + 6\mathrm{i} - 18 - 6\mathrm{i} + c \\
  =\ & c - 10.
  \end{aligned}
  $$

  $3 + \mathrm{i}$ est solution, donc $c - 10 = 0$ et $c = 10$.

  **Étape 2 : autre solution.** La somme des racines est $-\dfrac{b}{a} = 6$, donc l’autre solution est $6 - (3 + \mathrm{i}) = 3 - \mathrm{i}$.

  **Conclusion.** $c = 10$ et l’autre solution est $3 - \mathrm{i}$, le conjugué de $3 + \mathrm{i}$.

  **À retenir.** Une équation bicarrée se ramène au second degré avec $Z = z^2$. Pour un trinôme à coefficients réels, connaître une racine non réelle suffit : l’autre est sa conjuguée, la somme des racines donne $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$.
---
