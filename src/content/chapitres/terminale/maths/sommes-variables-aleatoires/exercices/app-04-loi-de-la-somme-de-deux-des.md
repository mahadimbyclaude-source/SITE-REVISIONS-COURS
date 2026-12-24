---
titre: La somme de deux dés
type: application
notion: Somme de variables aléatoires
difficulte: Moyen
ordre: 4

enonce: |
  On lance deux dés équilibrés, et l’on note $X$ et $Y$ leurs résultats, puis $S = X + Y$.

  1. Calculer $E(X)$ et $V(X)$.
  2. En utilisant les propriétés de l’espérance et de la variance, en déduire $E(S)$ et $V(S)$.
  3. Déterminer la loi de $S$ (on pourra utiliser un tableau à double entrée).
  4. Retrouver $E(S)$ et $V(S)$ à partir de la loi de $S$.
  5. On note $T = 2X$ (on ne lance qu’un dé et on double le résultat). Comparer $E(T)$ et $V(T)$ avec $E(S)$ et $V(S)$. Comment l’expliquer ?

indices:
  - |
    $E(X) = 3,5$ et $E\left(X^2\right) = \dfrac{91}{6}$. Les deux dés sont indépendants : $V(S) = V(X) + V(Y)$.
  - |
    Dans le tableau, chacune des $36$ cases (couples de résultats) a la probabilité $\dfrac{1}{36}$. Pour la question 4, $E\left(S^2\right) = \sum s^2\,P(S = s)$.

correction: |
  > **1. Démarche.** Formules de l’espérance et de König-Huygens pour un dé.

  **Étape 1 : espérance.** $E(X) = \dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5 = \dfrac{7}{2}$.

  **Étape 2 : espérance du carré.**

  $$
  \begin{aligned}
  E\left(X^2\right) &= \frac{1 + 4 + 9 + 16 + 25 + 36}{6} \\
  &= \frac{91}{6}.
  \end{aligned}
  $$

  **Étape 3 : variance.** Avec la formule de König-Huygens :

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - E(X)^2 \\
  &= \frac{91}{6} - \frac{49}{4} \\
  &= \frac{182 - 147}{12} \\
  &= \frac{35}{12}.
  \end{aligned}
  $$

  > **2. Démarche.** Linéarité de l’espérance ; additivité de la variance car les dés sont indépendants.

  **Étape 1 : espérance.** Par linéarité, $E(S) = E(X) + E(Y) = 3{,}5 + 3{,}5 = 7$.

  **Étape 2 : variance.** Les deux dés sont indépendants, donc les variances s’ajoutent :

  $$
  \begin{aligned}
  V(S) &= \frac{35}{12} + \frac{35}{12} \\
  &= \frac{70}{12} \\
  &= \frac{35}{6} \approx 5{,}83.
  \end{aligned}
  $$

  > **3. Démarche.** On compte, pour chaque somme $s$, le nombre de couples $(x\,;\,y)$ tels que $x + y = s$, parmi les $36$ couples équiprobables.

  **Étape 1 : compter les couples.** Il y a $6 \times 6 = 36$ couples $(x\,;\,y)$ équiprobables. Par exemple, la somme $4$ est obtenue avec $(1\,;\,3)$, $(2\,;\,2)$ et $(3\,;\,1)$ : trois couples.

  **Étape 2 : loi de $S$.**

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $36 \times P(S = s)$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |

  *Vérification :* le total de la seconde ligne est $36$.

  > **4. Démarche.** On applique les définitions à la loi de $S$ (par symétrie autour de $7$, l’espérance vaut $7$).

  **Étape 1 : espérance.**

  $$
  \begin{aligned}
  E(S) &= \frac{2 \times 1 + 3 \times 2 + \dots + 12 \times 1}{36} \\
  &= \frac{252}{36} \\
  &= 7.
  \end{aligned}
  $$

  **Étape 2 : espérance du carré.** On calcule d’abord les produits $s^2 \times 36\,P(S = s)$ :

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | produit | $4$ | $18$ | $48$ | $100$ | $180$ | $294$ | $320$ | $324$ | $300$ | $242$ | $144$ |

  Leur somme est $1\,974$, donc $E\left(S^2\right) = \dfrac{1\,974}{36}$.

  **Étape 3 : variance.**

  $$
  \begin{aligned}
  V(S) &= \frac{1\,974}{36} - 7^2 \\
  &= \frac{1\,974 - 1\,764}{36} \\
  &= \frac{210}{36} \\
  &= \frac{35}{6}.
  \end{aligned}
  $$

  **Conclusion.** On retrouve les résultats de la question 2, avec beaucoup plus de calculs.

  > **5. Démarche.** $T = 2X$ : coefficient $2$ pour l’espérance, $2^2$ pour la variance.

  **Étape 1 : espérance et variance de $T$.**

  $$
  \begin{aligned}
  E(T) &= 2E(X) = 2 \times 3{,}5 = 7 \\
  V(T) &= 2^2\,V(X) = 4 \times \frac{35}{12} = \frac{35}{3}
  \end{aligned}
  $$

  **Étape 2 : comparaison.** $E(T) = E(S)$, mais $V(T) = 2V(S)$.

  **Conclusion.** Avec deux dés indépendants, les écarts se compensent souvent (un grand résultat avec un petit). En doublant un seul dé, on double aussi l’écart : $T$ est plus dispersée que $S$, qui prend plus souvent des valeurs proches de $7$.

  **À retenir.** Pour l’espérance et la variance d’une somme de variables indépendantes, les propriétés évitent de calculer la loi de la somme. Additionner deux variables indépendantes de même loi ne revient pas à doubler l’une d’elles : la variance est multipliée par $2$, et non par $4$.
---
