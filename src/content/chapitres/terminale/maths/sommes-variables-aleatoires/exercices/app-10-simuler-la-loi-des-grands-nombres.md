---
titre: Simuler la loi des grands nombres
type: application
notion: Concentration et loi des grands nombres
difficulte: Moyen
ordre: 10

enonce: |
  On simule $n$ lancers d’une pièce équilibrée avec Python, et l’on calcule la fréquence $F_n$ de « pile ».

  ```python
  from random import random

  def frequence(n):
      piles = 0
      for i in range(n):
          if random() < 0.5:
              piles = piles + 1
      return piles / n
  ```

  1. Expliquer pourquoi la fonction renvoie la fréquence de « pile » sur $n$ lancers simulés.
  2. On note $X_i$ la variable égale à $1$ si le $i$-ème lancer donne « pile », et $0$ sinon. Exprimer $F_n$ en fonction des $X_i$. Calculer $E(F_n)$ et $V(F_n)$.
  3. Pour $n = 1\,000$, majorer la probabilité que $F_n$ s’écarte de $0,5$ d’au moins $0,05$.
  4. Un élève exécute `frequence(1000)` et obtient `0.448`. Faut-il soupçonner une erreur dans le programme ?
  5. Écrire une fonction `ecarts(n, N)` qui exécute $N$ fois `frequence(n)` et renvoie le nombre de fois où la fréquence obtenue s’écarte de $0,5$ d’au moins $0,05$. Quel ordre de grandeur peut-on attendre pour `ecarts(1000, 100)` d’après la question 3 ?

indices:
  - |
    `random() < 0.5` est vrai avec la probabilité $0,5$. $F_n = \dfrac{X_1 + \dots + X_n}{n}$ est la moyenne d’un échantillon de la loi de Bernoulli de paramètre $0,5$.
  - |
    Inégalité de concentration : $P\big(|F_n - 0,5| \geq \delta\big) \leq \dfrac{V(X_1)}{n\,\delta^2}$ avec $V(X_1) = 0,25$. Pour la question 4, calcule $|0,448 - 0,5|$.

correction: |
  > **1. Démarche.** On regarde ce que simule chaque passage dans la boucle, puis ce que renvoie la fonction.

  **Étape 1 : un passage dans la boucle.** `random()` renvoie un nombre au hasard dans $\interfo{0}{1}$. Il est strictement inférieur à $0{,}5$ avec la probabilité $0{,}5$ : on décide que cela représente « pile ». Dans ce cas, `piles` augmente de $1$.

  **Étape 2 : toute la boucle.** Elle est répétée $n$ fois : à la fin, `piles` contient le nombre de « pile » obtenus.

  **Conclusion.** La fonction renvoie ce nombre divisé par $n$, c’est-à-dire la fréquence de « pile ».

  > **2. Démarche.** $F_n$ est la moyenne d’un échantillon de taille $n$ de la loi de Bernoulli de paramètre $0{,}5$.

  **Étape 1 : expression de $F_n$.** Le nombre de « pile » est $X_1 + \dots + X_n$, donc $F_n = \dfrac{X_1 + \dots + X_n}{n}$ : c’est la moyenne d’un échantillon.

  **Étape 2 : loi des $X_i$.** Elles sont indépendantes, de loi de Bernoulli de paramètre $0{,}5$ : $E(X_i) = 0{,}5$ et $V(X_i) = 0{,}5 \times 0{,}5 = 0{,}25$.

  **Conclusion.** $E(F_n) = 0{,}5$ et $V(F_n) = \dfrac{0{,}25}{n}$.

  > **3. Démarche.** Inégalité de concentration avec $\delta = 0{,}05$ et $n = 1\,000$.

  Avec $\mu = 0{,}5$, $\delta = 0{,}05$ et $n = 1\,000$ :

  $$
  \begin{aligned}
  P\big(|F_{1000} - 0{,}5| \geq 0{,}05\big) &\leq \frac{0{,}25}{1\,000 \times 0{,}05^2} \\
  &\leq \frac{0{,}25}{2{,}5} \\
  &\leq 0{,}1.
  \end{aligned}
  $$

  > **4. Démarche.** On compare l’écart observé à l’écart étudié dans la question 3.

  **Étape 1 : écart observé.** $|0{,}448 - 0{,}5| = 0{,}052 \geq 0{,}05$. D’après la question 3, un tel écart a une probabilité d’au plus $0{,}1$.

  **Conclusion.** C’est peu probable, mais pas impossible : un seul résultat ne suffit pas pour conclure. En réalité, la probabilité d’un tel écart est d’environ $0{,}002$ : il vaut mieux relancer la simulation plusieurs fois, et vérifier le programme si l’écart se reproduit.

  > **5. Démarche.** Une boucle qui répète l’expérience et un compteur.

  ```python
  def ecarts(n, N):
      compteur = 0
      for j in range(N):
          f = frequence(n)
          if abs(f - 0.5) >= 0.05:
              compteur = compteur + 1
      return compteur
  ```

  D’après la question 3, la proportion d’écarts est au plus $0{,}1$ : on attend au plus une dizaine d’écarts sur $100$ simulations (en pratique, on en observe presque toujours $0$ ou $1$, car la majoration est grossière).

  **À retenir.** La fréquence d’un événement sur $n$ répétitions indépendantes est la moyenne d’un échantillon de loi de Bernoulli : elle se concentre autour de la probabilité de l’événement quand $n$ grandit. Une simulation illustre la loi des grands nombres, mais un écart isolé ne prouve rien.
---
