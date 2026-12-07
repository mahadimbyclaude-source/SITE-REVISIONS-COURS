---
titre: Simuler une variable aléatoire avec Python
type: application
notion: Simulation et échantillonnage
difficulte: Moyen
ordre: 11

enonce: |
  On considère la fonction Python suivante, où `random()` renvoie un nombre au hasard dans l’intervalle $[0\,;\,1[$ :

  ```python
  from random import random

  def X():
      if random() < 0.2:
          return 10
      else:
          return -2
  ```

  1. Quelles valeurs la fonction `X` peut-elle renvoyer, et avec quelles probabilités ? En déduire la loi de la variable aléatoire $X$ simulée.
  2. Calculer $E(X)$, $V(X)$ et $\sigma(X)$.
  3. Compléter la fonction suivante pour qu’elle renvoie la moyenne de $n$ valeurs simulées de $X$ :

     ```python
     def moyenne(n):
         total = 0
         for i in range(n):
             total = ...
         return ...
     ```

  4. Un élève exécute `moyenne(10)` et obtient $2,8$. Il exécute ensuite `moyenne(10000)` et obtient $0,41$. Commenter ces résultats.

indices:
  - |
    `random() < 0.2` est vrai avec la probabilité $0,2$, puisque le nombre tiré est uniforme sur $[0\,;\,1[$.
  - |
    On ajoute à chaque tour une nouvelle valeur `X()` au total, puis on divise par $n$. La moyenne d’un grand échantillon est proche de l’espérance.

correction: |
  > **1. Démarche.** On lit le test : la fonction renvoie $10$ quand le nombre tiré est inférieur à $0,2$, ce qui arrive avec la probabilité $0,2$.

  La fonction renvoie $10$ avec la probabilité $0,2$ et $-2$ avec la probabilité $1 - 0,2 = 0,8$.

  | $x_i$ | $10$ | $-2$ |
  | --- | --- | --- |
  | $P(X = x_i)$ | $0,2$ | $0,8$ |

  > **2. Démarche.** On calcule l’espérance, puis la variance avec la formule de König-Huygens.

  $E(X) = 10 \times 0,2 + (-2) \times 0,8 = 2 - 1,6 = 0,4$.

  $E\left(X^2\right) = 100 \times 0,2 + 4 \times 0,8 = 20 + 3,2 = 23,2$, donc $V(X) = 23,2 - 0,4^2 = 23,04$ et $\sigma(X) = \sqrt{23,04} = 4,8$.

  > **3. Démarche.** On accumule les valeurs simulées dans `total`, puis on divise la somme par le nombre de valeurs.

  ```python
  def moyenne(n):
      total = 0
      for i in range(n):
          total = total + X()
      return total / n
  ```

  > **4. Démarche.** On compare chaque moyenne à l’espérance $0,4$, en tenant compte de la taille de l’échantillon.

  Avec $10$ valeurs seulement, la moyenne fluctue beaucoup : $2,8$ correspond à $4$ fois la valeur $10$ et $6$ fois la valeur $-2$, puisque $\dfrac{4 \times 10 + 6 \times (-2)}{10} = \dfrac{28}{10} = 2,8$. C’est possible (en moyenne, on n’attend que $2$ fois la valeur $10$ sur $10$ tirages), mais loin de l’espérance. Avec $10\,000$ valeurs, la moyenne $0,41$ est très proche de $E(X) = 0,4$ : plus l’échantillon est grand, plus sa moyenne est proche de l’espérance.

  **À retenir.** Une fonction Python qui renvoie une valeur au hasard simule une variable aléatoire. La moyenne d’un grand échantillon simulé est proche de l’espérance, alors qu’un petit échantillon peut en être loin.
---
