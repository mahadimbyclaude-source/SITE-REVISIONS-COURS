---
titre: Calculer une somme avec un programme
type: application
notion: Seuil et algorithme
difficulte: Moyen
ordre: 19

enonce: |
  Soit $(u_n)$ la suite géométrique de premier terme $u_0 = 2$ et de raison $1,5$. On considère la fonction Python suivante.

  ```python
  def somme(n):
      u = 2
      s = 2
      for k in range(1, n + 1):
          u = 1.5 * u
          s = s + u
      return s
  ```

  1. Faire fonctionner cette fonction à la main pour $n = 3$, en donnant dans un tableau les valeurs de `k`, `u` et `s` à la fin de chaque tour de boucle. Que renvoie `somme(3)` ?
  2. Que calcule `somme(n)` pour un entier $n$ quelconque ? Justifier.
  3. Retrouver la valeur de `somme(3)` avec la formule du cours, puis exprimer `somme(n)` en fonction de $n$.
  4. Écrire une fonction `seuil()` qui renvoie le plus petit entier $n$ tel que $u_0 + u_1 + \cdots + u_n > 1000$, puis donner la valeur renvoyée.

indices:
  - |
    `range(1, n + 1)` fait prendre à `k` les valeurs $1$, $2$, …, $n$. À chaque tour, `u` est multiplié par $1,5$, puis ajouté à `s`.
  - |
    Après le tour où `k` vaut $k$, la variable `u` contient $u_k$. Pour la formule : $u_0 + \cdots + u_n = u_0 \times \dfrac{1 - q^{n+1}}{1 - q}$.
  - |
    Pour la question 4, une boucle `while` répète les calculs **tant que** la somme ne dépasse pas $1000$, et un compteur `n` augmente de $1$ à chaque tour.

correction: |
  > **1. Démarche.** Faire tourner un programme à la main, c’est exécuter les instructions une par une en notant l’état des variables après chaque tour. On commence par les valeurs d’initialisation.

  Avant la boucle : `u` vaut $2$ et `s` vaut $2$. Puis `k` prend les valeurs $1$, $2$ et $3$ :

  | Fin du tour | `k` | `u` | `s` |
  | --- | --- | --- | --- |
  | 1 | $1$ | $1,5 \times 2 = 3$ | $2 + 3 = 5$ |
  | 2 | $2$ | $1,5 \times 3 = 4,5$ | $5 + 4,5 = 9,5$ |
  | 3 | $3$ | $1,5 \times 4,5 = 6,75$ | $9,5 + 6,75 = 16,25$ |

  `somme(3)` renvoie $16,25$.

  > **2. Démarche.** On donne un sens aux variables : on repère ce que contiennent `u` et `s` après chaque tour, en comparant avec les termes de la suite.

  Au départ, `u` contient $u_0$ et `s` contient $u_0$. À chaque tour, `u` est multiplié par la raison $1,5$ : après le tour où `k` vaut $k$, `u` contient $u_k$, et ce terme vient d’être ajouté à `s`. Après le dernier tour ($k = n$), `s` contient donc :

  $$
  u_0 + u_1 + \cdots + u_n.
  $$

  `somme(n)` renvoie la somme des $n + 1$ premiers termes de la suite.

  > **3. Démarche.** C’est la somme de termes consécutifs d’une suite géométrique de raison $q = 1,5 \neq 1$ : on applique la formule du cours, en faisant attention au nombre de termes.

  De $u_0$ à $u_3$, il y a $4$ termes :

  $$
  u_0 + u_1 + u_2 + u_3 = 2 \times \frac{1 - 1,5^4}{1 - 1,5} = 2 \times \frac{1 - 5,0625}{-0,5} = 2 \times 8,125 = 16,25.
  $$

  On retrouve bien la valeur du tableau. De la même façon, pour tout $n \in \N$ :

  $$
  u_0 + \cdots + u_n = 2 \times \frac{1 - 1,5^{n+1}}{-0,5} = 4\left(1,5^{n+1} - 1\right).
  $$

  > **4. Démarche.** On ne connaît pas à l’avance le nombre de tours : on remplace la boucle `for` par une boucle `while`. Elle continue **tant que** la somme est inférieure ou égale à $1000$, c’est-à-dire tant que le seuil n’est pas dépassé.

  ```python
  def seuil():
      n = 0
      u = 2
      s = 2
      while s <= 1000:
          n = n + 1
          u = 1.5 * u
          s = s + u
      return n
  ```

  Pour trouver la valeur renvoyée, on utilise la question 3 : la somme vaut $4\left(1,5^{n+1} - 1\right)$, et elle augmente avec $n$.

  - Pour $n = 12$ : $4\left(1,5^{13} - 1\right) \approx 774,5 \leq 1000$.
  - Pour $n = 13$ : $4\left(1,5^{14} - 1\right) \approx 1163,7 > 1000$.

  La fonction renvoie donc $13$.

  **À retenir.** Pour comprendre un programme, on le fait tourner à la main en notant les variables dans un tableau, puis on interprète chaque variable. Une boucle `for` sert quand on connaît le nombre de tours ; une boucle `while` sert pour un seuil.
---
