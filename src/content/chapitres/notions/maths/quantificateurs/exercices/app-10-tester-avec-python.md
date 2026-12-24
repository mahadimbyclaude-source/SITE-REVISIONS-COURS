---
titre: Tester une propriété avec Python
type: application
notion: Python
difficulte: Facile
ordre: 10

enonce: |
  On considère les trois fonctions Python suivantes.

  ```python
  def test1():
      return all(n * n % 4 in (0, 1) for n in range(1000))

  def test2():
      return any(n ** 3 + n == 130 for n in range(1000))

  def test3():
      return all(n ** 2 + 1 > 2 * n for n in range(1000))
  ```

  On rappelle que `all(...)` vaut `True` si toutes les conditions sont vraies, `any(...)` vaut `True` si au moins une l’est, et que `n * n % 4` est le reste de la division de $n^2$ par $4$.

  1. Traduire chaque fonction par une phrase avec un quantificateur, sur l’ensemble $\{0, 1, \ldots, 999\}$.
  2. Prévoir la valeur renvoyée par chaque fonction, en justifiant.
  3. Pour chaque fonction, que peut-on en déduire sur la même propriété pour **tous** les entiers naturels ?

indices:
  - |
    `range(1000)` parcourt les entiers de $0$ à $999$. `all` correspond à $\forall$ et `any` à $\exists$.
  - |
    test1 : distingue $n$ pair ($n = 2k$) et $n$ impair ($n = 2k + 1$). test2 : essaie $n = 5$. test3 : $n^2 + 1 - 2n = (n - 1)^2$.

correction: |
  > **1. Démarche.** `all` donne un « pour tout », `any` un « il existe ».

  `all` correspond à « pour tout », et `any` à « il existe » :

  - **test1** : $\forall n \in \{0, 1, \ldots, 999\}$, le reste de la division de $n^2$ par $4$ est $0$ ou $1$ ;
  - **test2** : $\exists n \in \{0, 1, \ldots, 999\},\ n^3 + n = 130$ ;
  - **test3** : $\forall n \in \{0, 1, \ldots, 999\},\ n^2 + 1 > 2n$.

  > **2. Démarche.** On démontre ou on réfute chaque propriété à la main.

  **test1.** On distingue deux cas :

  - si $n = 2k$, alors $n^2 = 4k^2$ : le reste est $0$ ;
  - si $n = 2k + 1$, alors $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$ : le reste est $1$.

  La condition est toujours vraie : `test1()` renvoie `True`.

  **test2.** Pour $n = 5$, $5^3 + 5 = 125 + 5 = 130$. La condition est vraie au moins une fois : `test2()` renvoie `True`.

  **test3.** Pour $n = 1$, $n^2 + 1 = 2$ et $2n = 2$. L’inégalité stricte $2 > 2$ est fausse : `test3()` renvoie `False`.

  > **3. Démarche.** Un « il existe » trouvé ou un contre-exemple trouvé valent pour $\N$ ; un « pour tout » testé sur $1000$ valeurs ne prouve rien pour les autres.

  **test1.** Le programme teste seulement $1\,000$ valeurs : il ne prouve rien pour les autres. En revanche, la démonstration de la question 2 est valable pour tout $n$. La propriété est donc vraie sur $\N$.

  **test2.** L’exemple $n = 5$ est un entier naturel. La propriété « il existe » est donc vraie sur $\N$.

  **test3.** Le contre-exemple $n = 1$ est un entier naturel. La propriété « pour tout » est donc fausse sur $\N$.

  *Remarque :* $n^2 + 1 - 2n = (n - 1)^2$, qui est strictement positif pour tout $n \neq 1$. L’entier $1$ est donc le seul contre-exemple.

  **À retenir.** Un programme peut trouver un exemple ou un contre-exemple, mais il ne démontre pas un « pour tout » sur un ensemble infini.
---
