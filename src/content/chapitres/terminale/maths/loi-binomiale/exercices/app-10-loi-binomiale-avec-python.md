---
titre: La loi binomiale avec Python
type: application
notion: Loi binomiale
difficulte: Moyen
ordre: 10

enonce: |
  On dispose de la fonction `comb(n, k)` du module `math`, qui renvoie $\dbinom{n}{k}$, et de la fonction `random()` du module `random`, qui renvoie un nombre réel au hasard dans $\interfo{0}{1}$.

  1. Compléter la fonction suivante pour qu’elle renvoie $P(X = k)$ lorsque $X$ suit la loi $\mathcal{B}(n\,;\,p)$.
     ```python
     def proba(n, p, k):
         return ...
     ```
  2. Écrire une fonction `repartition(n, p, k)` qui renvoie $P(X \leq k)$.
  3. Compléter la fonction suivante pour qu’elle renvoie le plus petit entier $k$ tel que $P(X \leq k) \geq s$.
     ```python
     def seuil(n, p, s):
         k = 0
         while ...:
             k = k + 1
         return k
     ```
     Pour $n = 50$, $p = 0,1$ et $s = 0,95$, on sait que $P(X \leq 8) \approx 0,9421$ et $P(X \leq 9) \approx 0,9755$. Que renvoie `seuil(50, 0.1, 0.95)` ?
  4. Expliquer pourquoi la fonction suivante simule une réalisation de $X$.
     ```python
     def simulation(n, p):
         succes = 0
         for i in range(n):
             if random() < p:
                 succes = succes + 1
         return succes
     ```

indices:
  - |
    $P(X = k) = \dbinom{n}{k}p^k(1 - p)^{n - k}$ ; en Python, la puissance s’écrit `**`. $P(X \leq k)$ est la somme des $P(X = i)$ pour $i$ allant de $0$ à $k$.
  - |
    Dans `seuil`, on augmente $k$ **tant que** $P(X \leq k) < s$. Dans `simulation`, la probabilité que `random()` soit inférieur à $p$ vaut $p$.

correction: |
  > **1. Démarche.** On traduit la formule de la loi binomiale.

  ```python
  def proba(n, p, k):
      return comb(n, k) * p**k * (1 - p)**(n - k)
  ```

  **Lecture du code.** La formule est $P(X = k) = \dbinom{n}{k}p^k(1 - p)^{n - k}$. Chaque facteur se traduit ainsi : `comb(n, k)` pour le coefficient binomial, `p**k` pour $p^k$, et `(1 - p)**(n - k)` pour $(1 - p)^{n - k}$.

  > **2. Démarche.** On additionne les probabilités $P(X = i)$ pour $i$ de $0$ à $k$, avec une boucle et un accumulateur.

  ```python
  def repartition(n, p, k):
      total = 0
      for i in range(k + 1):        # i prend les valeurs 0, 1, ..., k
          total = total + proba(n, p, i)
      return total
  ```

  **Lecture du code.**

  - `total` part de $0$ : aucune probabilité n’est encore additionnée.
  - `range(k + 1)` donne les entiers de $0$ à $k$ : il faut écrire `k + 1`, car la borne finale est exclue.
  - À la fin de la boucle, `total` contient $P(X = 0) + P(X = 1) + \dots + P(X = k)$, c’est-à-dire $P(X \leq k)$.

  > **3. Démarche.** On teste $k = 0, 1, 2, \dots$ et on s’arrête dès que la probabilité cumulée atteint le seuil : la boucle continue tant qu’elle est strictement inférieure à $s$.

  ```python
  def seuil(n, p, s):
      k = 0
      while repartition(n, p, k) < s:
          k = k + 1
      return k
  ```

  Comme $P(X \leq 8) \approx 0{,}9421 < 0{,}95$ et $P(X \leq 9) \approx 0{,}9755 \geq 0{,}95$, la fonction renvoie $9$.

  > **4. Démarche.** On vérifie que chaque passage dans la boucle simule une épreuve de Bernoulli de paramètre $p$, et que la variable `succes` compte les succès.

  **Étape 1 : un passage dans la boucle.** `random()` renvoie un nombre au hasard dans $\interfo{0}{1}$. Il est strictement inférieur à $p$ avec la probabilité $p$. Un passage simule donc une épreuve de Bernoulli de paramètre $p$.

  **Étape 2 : toute la boucle.** Il y a $n$ passages, identiques et indépendants : on simule un schéma de Bernoulli. La variable `succes` augmente de $1$ à chaque succès.

  **Conclusion.** La fonction renvoie le nombre de succès en $n$ épreuves : c’est une réalisation d’une variable aléatoire de loi $\mathcal{B}(n\,;\,p)$.

  **À retenir.** En Python, $P(X = k)$ se calcule avec `comb`, $P(X \leq k)$ avec une boucle d’accumulation, un seuil avec une boucle `while`, et une simulation en comptant les tirages `random() < p`.
---
