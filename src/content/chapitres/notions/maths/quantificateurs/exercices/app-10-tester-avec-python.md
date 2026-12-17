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

  test1 : $\forall n \in \{0, \ldots, 999\}$, le reste de $n^2$ par $4$ vaut $0$ ou $1$. test2 : $\exists n \in \{0, \ldots, 999\},\ n^3 + n = 130$. test3 : $\forall n \in \{0, \ldots, 999\},\ n^2 + 1 > 2n$.

  > **2. Démarche.** On démontre ou on réfute chaque propriété à la main.

  - test1 renvoie `True` : si $n = 2k$, $n^2 = 4k^2$ (reste $0$) ; si $n = 2k + 1$, $n^2 = 4k^2 + 4k + 1$ (reste $1$).
  - test2 renvoie `True` : $5^3 + 5 = 125 + 5 = 130$.
  - test3 renvoie `False` : pour $n = 1$, $n^2 + 1 = 2$ n’est pas strictement supérieur à $2n = 2$.

  > **3. Démarche.** Un « il existe » trouvé ou un contre-exemple trouvé valent pour $\N$ ; un « pour tout » testé sur $1000$ valeurs ne prouve rien pour les autres.

  - test1 : le programme ne prouve rien au-delà de $999$, mais la démonstration de la question 2 vaut pour tout $n \in \N$.
  - test2 : $n = 5$ est un entier naturel, donc $\exists n \in \N,\ n^3 + n = 130$ est démontré.
  - test3 : $n = 1$ est un contre-exemple, donc $\forall n \in \N,\ n^2 + 1 > 2n$ est fausse. En revanche, $n^2 + 1 - 2n = (n - 1)^2 > 0$ pour $n \neq 1$.

  **À retenir.** Un programme peut trouver un exemple ou un contre-exemple, mais il ne démontre pas un « pour tout » sur un ensemble infini.
---
