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
  > **1. Démarche.** On lit le test : la fonction renvoie $10$ quand le nombre tiré est inférieur à $0{,}2$, ce qui arrive avec la probabilité $0{,}2$.

  **Étape 1 : lecture du test.** `random()` renvoie un nombre au hasard dans l’intervalle $[0\,;\,1[$.

  - Ce nombre est inférieur à $0{,}2$ avec la probabilité $0{,}2$, qui est la longueur de l’intervalle $[0\,;\,0{,}2[$ : la fonction renvoie alors $10$.
  - Dans le cas contraire, avec la probabilité $1 - 0{,}2 = 0{,}8$, elle renvoie $-2$.

  **Conclusion.** La loi de $X$ est :

  | $x_i$ | $10$ | $-2$ |
  | --- | --- | --- |
  | $P(X = x_i)$ | $0{,}2$ | $0{,}8$ |

  > **2. Démarche.** On calcule l’espérance, puis la variance avec la formule de König-Huygens.

  **Étape 1 : espérance.**

  $$
  \begin{aligned}
  E(X) &= 10 \times 0{,}2 + (-2) \times 0{,}8 \\
  &= 2 - 1{,}6 \\
  &= 0{,}4.
  \end{aligned}
  $$

  **Étape 2 : espérance de $X^2$.** Les carrés des valeurs sont $10^2 = 100$ et $(-2)^2 = 4$ :

  $$
  \begin{aligned}
  E\left(X^2\right) &= 100 \times 0{,}2 + 4 \times 0{,}8 \\
  &= 20 + 3{,}2 \\
  &= 23{,}2.
  \end{aligned}
  $$

  **Étape 3 : variance et écart-type.**

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - \left(E(X)\right)^2 \\
  &= 23{,}2 - 0{,}4^2 \\
  &= 23{,}2 - 0{,}16 \\
  &= 23{,}04,
  \end{aligned}
  $$

  $$
  \sigma(X) = \sqrt{23{,}04} = 4{,}8.
  $$

  **Conclusion.** $E(X) = 0{,}4$, $V(X) = 23{,}04$ et $\sigma(X) = 4{,}8$.

  > **3. Démarche.** On accumule les valeurs simulées dans `total`, puis on divise la somme par le nombre de valeurs.

  À chaque tour de boucle, on appelle la fonction `X()`, qui simule une nouvelle valeur, et on l’ajoute à `total`. Après les `n` tours, `total` contient la somme des `n` valeurs : la moyenne est `total / n`.

  ```python
  def moyenne(n):
      total = 0
      for i in range(n):
          total = total + X()
      return total / n
  ```

  *Attention :* le `return` est aligné avec le `for`. S’il était dans la boucle, la fonction s’arrêterait dès le premier tour.

  > **4. Démarche.** On compare chaque moyenne à l’espérance $0{,}4$, en tenant compte de la taille de l’échantillon.

  **Étape 1 : l’échantillon de taille $10$.** La moyenne $2{,}8$ correspond à $4$ fois la valeur $10$ et $6$ fois la valeur $-2$ :

  $$
  \begin{aligned}
  \frac{4 \times 10 + 6 \times (-2)}{10} &= \frac{40 - 12}{10} \\
  &= \frac{28}{10} \\
  &= 2{,}8.
  \end{aligned}
  $$

  En moyenne, on n’attend que $10 \times 0{,}2 = 2$ fois la valeur $10$ sur $10$ tirages. Ce résultat est possible, mais loin de l’espérance $0{,}4$ : un petit échantillon fluctue beaucoup.

  **Étape 2 : l’échantillon de taille $10\,000$.** La moyenne $0{,}41$ est très proche de $E(X) = 0{,}4$.

  **Conclusion.** Plus l’échantillon est grand, plus sa moyenne est proche de l’espérance, en général. Les deux résultats de l’élève sont donc normaux.

  **À retenir.** Une fonction Python qui renvoie une valeur au hasard simule une variable aléatoire. La moyenne d’un grand échantillon simulé est proche de l’espérance, alors qu’un petit échantillon peut en être loin.
---
