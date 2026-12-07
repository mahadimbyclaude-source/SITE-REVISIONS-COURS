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

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $36 \times P(S = s)$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |

  Par exemple $P(S = 7) = \dfrac{6}{36} = \dfrac{1}{6}$ et $P(S = 2) = \dfrac{1}{36}$. La somme des numérateurs vaut $36$, donc la somme des probabilités vaut $1$.

  > **2. Démarche.** On applique la définition, puis on remarque la symétrie de la loi.

  $$
  E(S) = \frac{2 \times 1 + 3 \times 2 + 4 \times 3 + 5 \times 4 + 6 \times 5 + 7 \times 6 + 8 \times 5 + 9 \times 4 + 10 \times 3 + 11 \times 2 + 12 \times 1}{36} = \frac{252}{36} = 7.
  $$

  La loi est symétrique par rapport à $7$ ($P(S = 7 - k) = P(S = 7 + k)$) : le diagramme est en équilibre en $7$, donc $E(S) = 7$.

  > **3. Démarche.** On calcule la moyenne pondérée des carrés des valeurs, puis on applique la formule de König-Huygens.

  $$
  E\left(S^2\right) = \frac{4 + 18 + 48 + 100 + 180 + 294 + 320 + 324 + 300 + 242 + 144}{36} = \frac{1\,974}{36}.
  $$

  $$
  V(S) = \frac{1\,974}{36} - 7^2 = \frac{1\,974 - 1\,764}{36} = \frac{210}{36} = \frac{35}{6} \approx 5,83 \qquad \text{et} \qquad \sigma(S) = \sqrt{\frac{35}{6}} \approx 2,42.
  $$

  > **4. Démarche.** Le joueur gagne $4$ € avec la probabilité $P(S = 7)$ et perd sa mise sinon.

  | $g$ | $4$ | $-1$ |
  | --- | --- | --- |
  | $P(G_1 = g)$ | $\dfrac{1}{6}$ | $\dfrac{5}{6}$ |

  $E(G_1) = \dfrac{4}{6} - \dfrac{5}{6} = -\dfrac{1}{6} \approx -0,17$. En moyenne, le joueur perd environ $0,17$ € par euro misé : le pari est défavorable au joueur.

  > **5. Démarche.** Même raisonnement avec $P(S = 2 \text{ ou } S = 12) = \dfrac{2}{36} = \dfrac{1}{18}$, puis on résout $E(G_2) = 0$.

  $$
  E(G_2) = a \times \frac{1}{18} + (-1) \times \frac{17}{18} = \frac{a - 17}{18}.
  $$

  $E(G_2) = 0 \iff a = 17$ : le pari est équitable pour un gain de $17$ €.

  > **6. Démarche.** On compare les espérances des deux gains : le pari le moins défavorable est celui dont l’espérance est la plus grande.

  Pour $a = 15$, $E(G_2) = \dfrac{15 - 17}{18} = -\dfrac{1}{9} \approx -0,11$. Comme $-\dfrac{1}{9} > -\dfrac{1}{6}$, le pari « extrêmes » est le moins défavorable au joueur (même s’il gagne beaucoup plus rarement).

  > **7. Démarche.** On simule chaque dé par un entier au hasard entre $1$ et $6$, puis on fait la moyenne de $n$ simulations ; pour $n$ grand, elle est proche de l’espérance.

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

  Pour $n = 100\,000$, la moyenne doit être très proche de $E(S) = 7$. (Ici $\dfrac{2\sigma}{\sqrt{n}} \approx \dfrac{4,83}{316} \approx 0,015$ : on obtient presque toujours une valeur entre $6,98$ et $7,02$.)

  **À retenir.** Une loi symétrique par rapport à une valeur a pour espérance cette valeur. Pour comparer des paris, on compare les espérances des gains : un casino propose toujours des paris d’espérance négative pour le joueur.
---
