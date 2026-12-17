---
titre: Programmer une somme
type: application
notion: Sommes et suites
difficulte: Facile
ordre: 10

enonce: |
  On considère la fonction Python suivante.

  ```python
  def S(n):
      s = 0
      for k in range(n):
          s = s + k
      return s
  ```

  1. Quelle valeur renvoie `S(4)` ?
  2. Quelle somme la fonction calcule-t-elle ? L’écrire avec le symbole $\Sigma$, puis en donner la valeur en fonction de $n$.
  3. Modifier la fonction pour qu’elle renvoie $\displaystyle\sum_{k=1}^{n} k$.
  4. On cherche le plus petit entier $n$ tel que $1 + 2 + \cdots + n > 1\,000$. Écrire une fonction Python qui le renvoie, puis trouver ce nombre par le calcul.

indices:
  - |
    `range(n)` parcourt les entiers $0$, $1$, …, $n - 1$ : le dernier entier $n$ n’est pas compris.
  - |
    Pour la question 4, ajoute les entiers un par un dans une boucle `while` tant que la somme ne dépasse pas $1\,000$. Par le calcul : $\dfrac{n(n + 1)}{2} > 1\,000$ équivaut à $n(n + 1) > 2\,000$.

correction: |
  > **1. Démarche.** On suit la boucle : $k$ prend les valeurs $0$, $1$, $2$, $3$.

  `S(4)` renvoie $0 + 1 + 2 + 3 = 6$.

  > **2. Démarche.** On lit les valeurs de $k$ données par `range(n)`.

  La fonction calcule $\displaystyle\sum_{k=0}^{n-1} k = 0 + 1 + \cdots + (n - 1) = \frac{(n - 1)n}{2}$. Pour $n = 4$ : $\dfrac{3 \times 4}{2} = 6$.

  > **3. Démarche.** Il faut que $k$ aille de $1$ à $n$ compris.

  On remplace `range(n)` par `range(1, n + 1)` : la boucle parcourt alors $1$, $2$, …, $n$.

  > **4. Démarche.** On ajoute les entiers tant que la somme reste inférieure ou égale à $1\,000$ ; par le calcul, on teste la condition $n(n + 1) > 2\,000$ autour de $\sqrt{2\,000} \approx 45$.

  ```python
  def seuil():
      n = 0
      s = 0
      while s <= 1000:
          n = n + 1
          s = s + n
      return n
  ```

  Par le calcul, $1 + 2 + \cdots + n = \dfrac{n(n + 1)}{2}$. Pour $n = 44$ : $44 \times 45 = 1\,980 \leq 2\,000$ ; pour $n = 45$ : $45 \times 46 = 2\,070 > 2\,000$. Le plus petit entier cherché est $n = 45$ (la somme vaut alors $1\,035$).

  **À retenir.** En Python, `range(a, b)` s’arrête à $b - 1$. Pour sommer de $1$ à $n$, on écrit `range(1, n + 1)`.
---
