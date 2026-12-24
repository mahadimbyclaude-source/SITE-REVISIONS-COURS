---
titre: Paris sur la somme de deux dés
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - variables-aleatoires
ordre: 3

enonce: |
  On lance deux dés équilibrés à six faces et l’on note $S$ la somme des deux résultats.

  **Partie A. La loi de la somme**

  1. À l’aide d’un tableau à double entrée, déterminer la loi de $S$.
  2. Calculer $E(S)$. Comment pouvait-on prévoir ce résultat en observant le tableau de la loi ?
  3. Calculer $E\left(S^2\right)$, puis $V(S)$ et $\sigma(S)$.

  **Partie B. Deux paris**

  Dans un casino, on peut miser $1$ € sur l’un des paris suivants. Si le pari est gagné, le joueur récupère sa mise et reçoit en plus un gain ; sinon, il perd sa mise.

  - Pari « sept » : le joueur gagne si $S = 7$ ; le gain est alors de $4$ €.
  - Pari « extrêmes » : le joueur gagne si $S = 2$ ou $S = 12$ ; le gain est alors de $a$ euros.

  4. On note $G_1$ le gain algébrique du joueur au pari « sept ». Donner la loi de $G_1$ et calculer $E(G_1)$. Interpréter.
  5. On note $G_2$ le gain algébrique au pari « extrêmes ». Exprimer $E(G_2)$ en fonction de $a$. Pour quelle valeur de $a$ ce pari est-il équitable ?
  6. Le casino fixe $a = 15$. Lequel des deux paris est le moins défavorable au joueur ?

  **Partie C. Simulation**

  7. Écrire une fonction Python `somme()` qui simule le lancer des deux dés et renvoie $S$, puis une fonction `moyenne(n)` qui renvoie la moyenne de $n$ valeurs simulées de $S$. Quelle valeur `moyenne(100000)` devrait-elle renvoyer, environ ?

indices:
  - |
    Le tableau a $36$ cases équiprobables ; les sommes vont de $2$ à $12$. Le tableau de la loi est symétrique par rapport à $7$.
  - |
    $E\left(S^2\right) = \dfrac{1 \times 4 + 2 \times 9 + 3 \times 16 + \dots + 1 \times 144}{36}$. Au pari « sept », le joueur gagne avec la probabilité $\dfrac{6}{36}$ ; au pari « extrêmes », avec $\dfrac{2}{36}$. En Python, `randint(1, 6)` simule un dé.

correction: |
  > **1. Démarche.** Les $36$ couples de résultats sont équiprobables. On compte, dans le tableau à double entrée, les cases donnant chaque somme.

  **Étape 1 : tableau à double entrée.** Chaque case contient la somme des deux dés :

  | Dé 1 \ Dé 2 | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
  | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
  | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
  | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
  | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
  | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

  **Étape 2 : loi de $S$.** Les $36$ cases sont équiprobables, car les dés sont équilibrés. On compte les cases contenant chaque somme. Pour alléger l’écriture, le tableau donne $36 \times P(S = s)$, c’est-à-dire le nombre de cases :

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $36 \times P(S = s)$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |

  Par exemple $P(S = 7) = \dfrac{6}{36} = \dfrac{1}{6}$ et $P(S = 2) = \dfrac{1}{36}$.

  *Vérification :* la somme des nombres de cases vaut $36$, donc la somme des probabilités vaut $1$.

  > **2. Démarche.** On applique la définition, puis on remarque la symétrie de la loi.

  **Étape 1 : calcul.** On met $\dfrac{1}{36}$ en facteur. La somme des produits (valeur × nombre de cases) vaut

  $$
  \begin{aligned}
  & 2 \times 1 + 3 \times 2 + 4 \times 3 + 5 \times 4 + 6 \times 5 + 7 \times 6 \\
  & \quad + 8 \times 5 + 9 \times 4 + 10 \times 3 + 11 \times 2 + 12 \times 1 \\
  =\ & 2 + 6 + 12 + 20 + 30 + 42 + 40 + 36 + 30 + 22 + 12 \\
  =\ & 252,
  \end{aligned}
  $$

  donc

  $$
  E(S) = \frac{252}{36} = 7.
  $$

  **Étape 2 : explication.** La loi est symétrique par rapport à $7$ : $6$ et $8$ ont la même probabilité, $5$ et $9$ aussi, et ainsi de suite, c’est-à-dire $P(S = 7 - k) = P(S = 7 + k)$. Les valeurs situées à gauche de $7$ sont exactement compensées par celles situées à droite.

  **Conclusion.** $E(S) = 7$, et on pouvait le prévoir grâce à la symétrie du tableau.

  > **3. Démarche.** On calcule la moyenne pondérée des carrés des valeurs, puis on applique la formule de König-Huygens.

  **Étape 1 : $E\left(S^2\right)$.** On multiplie le carré de chaque valeur par le nombre de cases ; par exemple, pour $s = 4$, $16 \times 3 = 48$. La somme de ces produits vaut

  $$
  \begin{aligned}
  & 4 + 18 + 48 + 100 + 180 + 294 \\
  & \quad + 320 + 324 + 300 + 242 + 144 = 1\,974,
  \end{aligned}
  $$

  donc $E\left(S^2\right) = \dfrac{1\,974}{36}$.

  **Étape 2 : variance.** On met tout au dénominateur $36$, avec $7^2 = 49 = \dfrac{1\,764}{36}$ :

  $$
  \begin{aligned}
  V(S) &= E\left(S^2\right) - \left(E(S)\right)^2 \\
  &= \frac{1\,974}{36} - \frac{1\,764}{36} \\
  &= \frac{210}{36} \\
  &= \frac{35}{6} \approx 5{,}83.
  \end{aligned}
  $$

  **Étape 3 : écart-type.**

  $$
  \sigma(S) = \sqrt{\frac{35}{6}} \approx 2{,}42.
  $$

  **Conclusion.** $V(S) = \dfrac{35}{6}$ et $\sigma(S) \approx 2{,}42$.

  > **4. Démarche.** Le joueur gagne $4$ € avec la probabilité $P(S = 7)$ et perd sa mise sinon.

  **Étape 1 : loi de $G_1$.**

  - Si $S = 7$, le joueur gagne $4$ € : cela arrive avec la probabilité $\dfrac{6}{36} = \dfrac{1}{6}$.
  - Sinon, il perd sa mise de $1$ € : cela arrive avec la probabilité $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

  | $g$ | $4$ | $-1$ |
  | --- | --- | --- |
  | $P(G_1 = g)$ | $\dfrac{1}{6}$ | $\dfrac{5}{6}$ |

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(G_1) &= 4 \times \frac{1}{6} + (-1) \times \frac{5}{6} \\
  &= \frac{4 - 5}{6} \\
  &= -\frac{1}{6} \approx -0{,}17.
  \end{aligned}
  $$

  **Conclusion.** L’espérance est négative : le pari est défavorable au joueur, qui perd en moyenne environ $0{,}17$ € par partie (pour $1$ € misé).

  > **5. Démarche.** Même raisonnement avec $P(S = 2 \text{ ou } S = 12) = \dfrac{2}{36} = \dfrac{1}{18}$, puis on résout $E(G_2) = 0$.

  **Étape 1 : probabilité de gagner.** Les événements $\{S = 2\}$ et $\{S = 12\}$ sont incompatibles :

  $$
  \begin{aligned}
  P(S = 2) + P(S = 12) &= \frac{1}{36} + \frac{1}{36} \\
  &= \frac{2}{36} \\
  &= \frac{1}{18}.
  \end{aligned}
  $$

  Le joueur gagne $a$ euros avec la probabilité $\dfrac{1}{18}$ et perd $1$ € avec la probabilité $\dfrac{17}{18}$.

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(G_2) &= a \times \frac{1}{18} + (-1) \times \frac{17}{18} \\
  &= \frac{a - 17}{18}.
  \end{aligned}
  $$

  **Étape 3 : pari équitable.**

  $$
  \begin{aligned}
  E(G_2) = 0 &\iff a - 17 = 0 \\
  &\iff a = 17.
  \end{aligned}
  $$

  **Conclusion.** $E(G_2) = \dfrac{a - 17}{18}$, et le pari est équitable pour un gain de $17$ €.

  > **6. Démarche.** On compare les espérances des deux gains : le pari le moins défavorable est celui dont l’espérance est la plus grande.

  **Étape 1 : espérance pour $a = 15$.**

  $$
  \begin{aligned}
  E(G_2) &= \frac{15 - 17}{18} \\
  &= -\frac{2}{18} \\
  &= -\frac{1}{9} \approx -0{,}11.
  \end{aligned}
  $$

  **Étape 2 : comparaison.** On a $\dfrac{1}{9} < \dfrac{1}{6}$, donc $-\dfrac{1}{9} > -\dfrac{1}{6}$, c’est-à-dire $E(G_2) > E(G_1)$.

  **Conclusion.** Le pari « extrêmes » est le moins défavorable : le joueur y perd en moyenne $0{,}11$ € par partie, contre $0{,}17$ € au pari « sept ». Il y gagne pourtant beaucoup plus rarement ($1$ fois sur $18$ au lieu de $1$ fois sur $6$).

  > **7. Démarche.** On simule chaque dé par un entier au hasard entre $1$ et $6$, puis on fait la moyenne de $n$ simulations ; pour $n$ grand, elle est proche de l’espérance.

  **Étape 1 : simuler un lancer.** `randint(1, 6)` renvoie un entier au hasard entre $1$ et $6$, bornes comprises. On l’appelle **deux fois**, une fois par dé ; écrire `2 * randint(1, 6)` serait faux, car les deux dés auraient toujours le même résultat.

  **Étape 2 : faire la moyenne.** On additionne `n` sommes simulées dans `total`, puis on divise par `n` :

  ```python
  from random import randint

  def somme():
      return randint(1, 6) + randint(1, 6)

  def moyenne(n):
      total = 0
      for i in range(n):
          total = total + somme()
      return total / n
  ```

  **Étape 3 : valeur attendue.** La moyenne d’un grand échantillon est proche de l’espérance $E(S) = 7$. On peut préciser l’écart avec $n = 100\,000$ :

  $$
  \frac{2\sigma}{\sqrt{n}} \approx \frac{4{,}83}{316} \approx 0{,}015.
  $$

  **Conclusion.** `moyenne(100000)` devrait renvoyer une valeur très proche de $7$ : on obtient presque toujours un nombre compris entre $6{,}98$ et $7{,}02$.

  **À retenir.** Une loi symétrique par rapport à une valeur a pour espérance cette valeur. Pour comparer des paris, on compare les espérances des gains : un casino propose toujours des paris d’espérance négative pour le joueur.
---
