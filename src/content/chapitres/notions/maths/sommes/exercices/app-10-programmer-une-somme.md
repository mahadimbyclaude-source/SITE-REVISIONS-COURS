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

  `range(4)` donne à $k$ les valeurs $0$, $1$, $2$ et $3$ :

  | $k$ | $0$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- | --- |
  | `s` après le tour | $0$ | $1$ | $3$ | $6$ |

  **Conclusion.** `S(4)` renvoie $6$.

  > **2. Démarche.** On lit les valeurs de $k$ données par `range(n)`.

  **Étape 1 : somme calculée.** `range(n)` va de $0$ à $n - 1$. La fonction ajoute donc tous les entiers de $0$ à $n - 1$.

  **Étape 2 : valeur.** Le terme $k = 0$ est nul. On applique la formule de la somme des entiers jusqu’à $n - 1$ :

  $$
  \sum_{k=0}^{n-1} k = \frac{(n - 1)n}{2}.
  $$

  *Vérification :* pour $n = 4$, $\dfrac{3 \times 4}{2} = 6$.

  > **3. Démarche.** Il faut que $k$ aille de $1$ à $n$ compris.

  Il faut que $k$ aille de $1$ à $n$ compris. Comme `range(a, b)` s’arrête à $b - 1$, on écrit `range(1, n + 1)` :

  ```python
  def S(n):
      s = 0
      for k in range(1, n + 1):
          s = s + k
      return s
  ```

  > **4. Démarche.** On ajoute les entiers tant que la somme reste inférieure ou égale à $1\,000$ ; par le calcul, on teste la condition $n(n + 1) > 2\,000$ autour de $\sqrt{2\,000} \approx 45$.

  **Étape 1 : fonction.** On ajoute les entiers un par un, tant que la somme n’a pas dépassé $1\,000$ :

  ```python
  def seuil():
      n = 0
      s = 0
      while s <= 1000:
          n = n + 1
          s = s + n
      return n
  ```

  **Étape 2 : inéquation.** Par le calcul :

  $$
  \begin{aligned}
  & 1 + 2 + \cdots + n > 1\,000 \\
  \iff\ & \frac{n(n + 1)}{2} > 1\,000 \\
  \iff\ & n(n + 1) > 2\,000.
  \end{aligned}
  $$

  **Étape 3 : essais.** $\sqrt{2\,000} \approx 45$, donc on teste autour de $45$ :

  - pour $n = 44$ : $44 \times 45 = 1\,980 \leq 2\,000$ ;
  - pour $n = 45$ : $45 \times 46 = 2\,070 > 2\,000$.

  **Conclusion.** $n(n + 1)$ augmente avec $n$ : le plus petit entier cherché est $45$. La somme est alors $1\,035$.

  **À retenir.** En Python, `range(a, b)` s’arrête à $b - 1$. Pour sommer de $1$ à $n$, on écrit `range(1, n + 1)`.
---
