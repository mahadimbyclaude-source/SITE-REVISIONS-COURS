---
titre: Lire un programme Python
type: application
notion: Algorithmique
difficulte: Moyen
ordre: 12

enonce: |
  1. Quelle valeur affiche ce programme ?

  ```python
  s = 0
  for k in range(1, 5):
      s = s + k * k
  print(s)
  ```

  2. Quelle valeur affiche ce programme ?

  ```python
  u = 1
  n = 0
  while u <= 50:
      u = 2 * u
      n = n + 1
  print(n)
  ```

  3. On définit `def f(x): return 2 * x**2 - 3`. Que renvoie `f(4)` ?

indices:
  - |
    Piste générale : fais un tableau de suivi des variables à chaque tour de boucle.
  - |
    Plus précis : `range(1, 5)` donne $1$, $2$, $3$, $4$ (la borne $5$ est exclue). Dans la boucle `while`, on s’arrête quand la condition devient fausse.

correction: |
  > **1. Démarche.** On suit la boucle tour par tour. Point important : `range(1, 5)` donne les entiers de $1$ à $4$, car la dernière borne est **exclue**.

  La variable `s` commence à $0$, et à chaque tour on lui ajoute `k * k`, c’est-à-dire $k^2$ :

  | `k` | `k * k` | `s` après le tour |
  | --- | --- | --- |
  | $1$ | $1$ | $0 + 1 = 1$ |
  | $2$ | $4$ | $1 + 4 = 5$ |
  | $3$ | $9$ | $5 + 9 = 14$ |
  | $4$ | $16$ | $14 + 16 = 30$ |

  **Conclusion.** Le programme affiche **30**. Il calcule la somme $1^2 + 2^2 + 3^2 + 4^2$.

  > **2. Démarche.** La boucle `while` recommence tant que la condition $u \leq 50$ est vraie. À chaque tour, `u` double et le compteur `n` augmente de $1$. On teste la condition **avant** chaque tour.

  | Tour | `u` après le tour | `n` après le tour | $u \leq 50$ ? |
  | --- | --- | --- | --- |
  | départ | $1$ | $0$ | oui |
  | $1$ | $2$ | $1$ | oui |
  | $2$ | $4$ | $2$ | oui |
  | $3$ | $8$ | $3$ | oui |
  | $4$ | $16$ | $4$ | oui |
  | $5$ | $32$ | $5$ | oui |
  | $6$ | $64$ | $6$ | non |

  Après le $6^{\text{e}}$ tour, $u = 64 > 50$ : la condition est fausse et la boucle s’arrête.

  **Conclusion.** Le programme affiche **6**. C’est le plus petit entier $n$ tel que $2^n > 50$.

  > **3. Démarche.** Appeler `f(4)`, c’est remplacer `x` par $4$ dans l’expression renvoyée. En Python, la double étoile désigne une puissance, et une puissance est calculée avant la multiplication.

  $$
  \begin{aligned}
  2 \times 4^2 - 3 &= 2 \times 16 - 3 \\
  &= 32 - 3 \\
  &= 29.
  \end{aligned}
  $$

  **Conclusion.** `f(4)` renvoie $29$.

  **À retenir.** Pour lire un programme avec une boucle, le plus sûr est de dresser un tableau des variables, tour par tour. Une boucle `for` compte un nombre de tours connu à l’avance ; une boucle `while` s’arrête quand sa condition devient fausse.
---
