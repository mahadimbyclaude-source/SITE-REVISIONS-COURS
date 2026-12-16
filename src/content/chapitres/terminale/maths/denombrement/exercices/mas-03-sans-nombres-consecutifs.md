---
titre: Des parties sans nombres consécutifs
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - denombrement
  - suites
  - Probabilités (Première)
ordre: 3
enonce: |
  Pour tout entier $n \geq 1$, on note $a_n$ le nombre de parties de $\{1, 2, \ldots, n\}$ qui ne contiennent **pas deux entiers consécutifs**. Par exemple, $\{1, 3, 6\}$ convient pour $n = 6$, mais pas $\{2, 4, 5\}$. La partie vide et les singletons conviennent toujours.

  **Partie A. Une suite de Fibonacci**

  1. Déterminer $a_1$, $a_2$, $a_3$ et $a_4$ en écrivant les parties.
  2. Montrer que, pour tout $n \geq 1$, $a_{n+2} = a_{n+1} + a_n$. On pourra distinguer les parties qui contiennent $n + 2$ et celles qui ne le contiennent pas.
  3. En déduire $a_{10}$.

  **Partie B. Compter selon le nombre d’éléments**

  Soit $k \geq 1$. À une partie $\{x_1, x_2, \ldots, x_k\}$ de $\{1, \ldots, n\}$, écrite avec $x_1 < x_2 < \cdots < x_k$, on associe

  $$
  \{y_1, y_2, \ldots, y_k\} \qquad \text{avec} \qquad y_i = x_i - (i - 1) \quad \text{pour } i = 1, \ldots, k.
  $$

  4. Montrer que, si la partie $\{x_1, \ldots, x_k\}$ ne contient pas deux entiers consécutifs, alors $1 \leq y_1 < y_2 < \cdots < y_k \leq n - k + 1$.
  5. Inversement, montrer que toute partie à $k$ éléments de $\{1, \ldots, n - k + 1\}$ s’obtient ainsi à partir d’une unique partie à $k$ éléments de $\{1, \ldots, n\}$ sans entiers consécutifs.
  6. En déduire que le nombre de parties à $k$ éléments de $\{1, \ldots, n\}$ sans entiers consécutifs est $\dbinom{n - k + 1}{k}$. Que vaut-il si $2k > n + 1$ ? Interpréter.
  7. En déduire une formule pour $a_n$ sous forme de somme, et la vérifier pour $n = 10$.

  **Partie C. Au loto**

  8. Au loto, on tire au hasard $6$ numéros distincts parmi $49$ ; tous les tirages sont équiprobables. Calculer la probabilité qu’aucun des numéros tirés ne soit consécutif à un autre. Arrondir au millième. Commenter.
indices:
  - |
    Piste générale : si $n + 2$ est dans la partie, alors $n + 1$ n’y est pas, et le reste de la partie est une partie de $\{1, \ldots, n\}$ sans entiers consécutifs. En B, l’écart entre deux éléments consécutifs de la partie est au moins $2$ ; on retire $1$ à chaque écart.
  - |
    Plus précis : $y_{i+1} - y_i = (x_{i+1} - x_i) - 1 \geq 1$. Pour la réciproque, on pose $x_i = y_i + (i - 1)$ et l’on montre $x_{i+1} - x_i \geq 2$ et $x_k \leq n$. Au loto, le nombre de tirages sans numéros consécutifs est $\dbinom{44}{6}$.
correction: |
  > **1. Démarche.** On liste les parties en vérifiant qu’aucune ne contient deux entiers qui se suivent.

  - $n = 1$ : $\varnothing$, $\{1\}$. $a_1 = 2$.
  - $n = 2$ : $\varnothing$, $\{1\}$, $\{2\}$. $a_2 = 3$.
  - $n = 3$ : $\varnothing$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 3\}$. $a_3 = 5$.
  - $n = 4$ : $\varnothing$, $\{1\}$, $\{2\}$, $\{3\}$, $\{4\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 4\}$. $a_4 = 8$.

  > **2. Démarche.** On partage les parties convenables de $\{1, \ldots, n + 2\}$ en deux catégories, selon qu’elles contiennent $n + 2$ ou non, et on compte chacune (principe additif).

  - Les parties qui ne contiennent pas $n + 2$ sont exactement les parties de $\{1, \ldots, n + 1\}$ sans entiers consécutifs : il y en a $a_{n+1}$.
  - Une partie qui contient $n + 2$ ne contient pas $n + 1$. Si on lui retire $n + 2$, on obtient une partie de $\{1, \ldots, n\}$ sans entiers consécutifs. Inversement, ajouter $n + 2$ à une telle partie donne une partie convenable de $\{1, \ldots, n + 2\}$, puisque $n + 1$ n’y est pas. Il y en a donc $a_n$.

  Ainsi $a_{n+2} = a_{n+1} + a_n$. C’est la relation de la suite de Fibonacci ($1, 1, 2, 3, 5, 8, \ldots$), décalée : $a_n$ est le $(n + 2)$-ième nombre de Fibonacci.

  > **3. Démarche.** On applique la relation à partir de $a_1 = 2$ et $a_2 = 3$.

  $a_3 = 5$, $a_4 = 8$, $a_5 = 13$, $a_6 = 21$, $a_7 = 34$, $a_8 = 55$, $a_9 = 89$, $a_{10} = 144$.

  > **4. Démarche.** On montre que les $y_i$ sont strictement croissants, puis on encadre $y_1$ et $y_k$.

  Comme la partie ne contient pas deux entiers consécutifs et que $x_i < x_{i+1}$ sont entiers, $x_{i+1} - x_i \geq 2$. Donc :

  $$
  y_{i+1} - y_i = \big(x_{i+1} - i\big) - \big(x_i - (i - 1)\big) = x_{i+1} - x_i - 1 \geq 1.
  $$

  De plus $y_1 = x_1 \geq 1$, et $y_k = x_k - (k - 1) \leq n - k + 1$. Donc $1 \leq y_1 < y_2 < \cdots < y_k \leq n - k + 1$.

  > **5. Démarche.** On écrit la transformation inverse $x_i = y_i + (i - 1)$ et on vérifie que la partie obtenue convient.

  Soit $\{y_1, \ldots, y_k\}$ une partie de $\{1, \ldots, n - k + 1\}$, avec $y_1 < \cdots < y_k$. Si une partie $\{x_1, \ldots, x_k\}$ lui est associée, alors nécessairement $x_i = y_i + (i - 1)$ : elle est unique. Réciproquement, posons $x_i = y_i + (i - 1)$. Alors :

  - $x_{i+1} - x_i = y_{i+1} - y_i + 1 \geq 2$ : les $x_i$ sont rangés dans l’ordre croissant, et deux d’entre eux ne sont jamais consécutifs ;
  - $x_1 = y_1 \geq 1$ et $x_k = y_k + k - 1 \leq n$.

  $\{x_1, \ldots, x_k\}$ est donc une partie à $k$ éléments de $\{1, \ldots, n\}$ sans entiers consécutifs, et $\{y_1, \ldots, y_k\}$ lui est associée.

  > **6. Démarche.** On a une bijection entre deux ensembles : ils ont le même nombre d’éléments.

  Les questions 4 et 5 montrent que l’on a une bijection entre les parties à $k$ éléments de $\{1, \ldots, n\}$ sans entiers consécutifs et les parties à $k$ éléments de $\{1, \ldots, n - k + 1\}$. Ces dernières sont au nombre de $\dbinom{n - k + 1}{k}$.

  Si $2k > n + 1$, alors $k > n - k + 1$ et $\dbinom{n - k + 1}{k} = 0$ : il est impossible de placer $k$ entiers non consécutifs dans $\{1, \ldots, n\}$. En effet, ils occupent au moins $k + (k - 1) = 2k - 1$ places, car il faut un trou entre deux d’entre eux, et $2k - 1 > n$.

  > **7. Démarche.** On additionne selon le nombre d’éléments (principe additif), avec $k = 0$ pour la partie vide.

  La partie vide compte pour $1 = \dbinom{n + 1}{0}$. Donc :

  $$
  a_n = \sum_{k=0}^{n} \binom{n - k + 1}{k},
  $$

  où seuls les termes avec $2k \leq n + 1$ sont non nuls. Pour $n = 10$ ($k \leq 5$) :

  $$
  \binom{11}{0} + \binom{10}{1} + \binom{9}{2} + \binom{8}{3} + \binom{7}{4} + \binom{6}{5} = 1 + 10 + 36 + 56 + 35 + 6 = 144.
  $$

  On retrouve $a_{10} = 144$. Les nombres de Fibonacci s’obtiennent donc en additionnant les coefficients binomiaux le long des « diagonales montantes » du triangle de Pascal.

  > **8. Démarche.** Équiprobabilité : on compte les tirages favorables avec la question 6 ($n = 49$, $k = 6$).

  Il y a $\dbinom{49}{6} = 13\,983\,816$ tirages possibles, et $\dbinom{49 - 6 + 1}{6} = \dbinom{44}{6} = 7\,059\,052$ tirages sans numéros consécutifs. La probabilité cherchée est :

  $$
  \frac{\binom{44}{6}}{\binom{49}{6}} \approx 0{,}505.
  $$

  Un tirage sur deux, environ, contient au moins deux numéros consécutifs ($1 - 0{,}505 \approx 0{,}495$). C’est beaucoup plus que ce que l’intuition suggère : les joueurs qui évitent les numéros consécutifs, les croyant rares, se trompent.

  **À retenir.** Pour compter des parties soumises à une contrainte, on peut établir une relation de récurrence en distinguant selon que le plus grand élément est dans la partie ou non, ou construire une bijection qui « supprime » la contrainte, ici en resserrant les éléments.
---
