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

  $E(X) = 3,5$, $E\left(X^2\right) = \dfrac{1 + 4 + 9 + 16 + 25 + 36}{6} = \dfrac{91}{6}$, donc $V(X) = \dfrac{91}{6} - \dfrac{49}{4} = \dfrac{182 - 147}{12} = \dfrac{35}{12}$.

  > **2. Démarche.** Linéarité de l’espérance ; additivité de la variance car les dés sont indépendants.

  $E(S) = 3,5 + 3,5 = 7$ et $V(S) = \dfrac{35}{12} + \dfrac{35}{12} = \dfrac{35}{6} \approx 5,83$.

  > **3. Démarche.** On compte, pour chaque somme $s$, le nombre de couples $(x\,;\,y)$ tels que $x + y = s$, parmi les $36$ couples équiprobables.

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $36 \times P(S = s)$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |

  > **4. Démarche.** On applique les définitions à la loi de $S$ (par symétrie autour de $7$, l’espérance vaut $7$).

  $E(S) = \dfrac{2 \times 1 + 3 \times 2 + \dots + 12 \times 1}{36} = \dfrac{252}{36} = 7$.

  $E\left(S^2\right) = \dfrac{N}{36}$, où $N = 4 \times 1 + 9 \times 2 + 16 \times 3 + 25 \times 4 + 36 \times 5$ $+ 49 \times 6 + 64 \times 5 + 81 \times 4$ $+ 100 \times 3 + 121 \times 2 + 144 \times 1 = 1\,974$. Donc $V(S) = \dfrac{1\,974}{36} - 49 = \dfrac{1\,974 - 1\,764}{36} = \dfrac{210}{36} = \dfrac{35}{6}$. On retrouve les résultats de la question 2, avec beaucoup plus de calculs.

  > **5. Démarche.** $T = 2X$ : coefficient $2$ pour l’espérance, $2^2$ pour la variance.

  $E(T) = 2 \times 3,5 = 7 = E(S)$, mais $V(T) = 4 \times \dfrac{35}{12} = \dfrac{35}{3}$, soit le double de $V(S)$. Avec deux dés indépendants, les écarts se compensent souvent (un grand résultat avec un petit) ; en doublant un seul dé, les écarts s’amplifient. C’est pour cela que $S$ prend plus souvent des valeurs proches de $7$ que $T$.

  **À retenir.** Pour l’espérance et la variance d’une somme de variables indépendantes, les propriétés évitent de calculer la loi de la somme. Additionner deux variables indépendantes de même loi ne revient pas à doubler l’une d’elles : la variance est multipliée par $2$, et non par $4$.
---
