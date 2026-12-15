---
titre: Programmer l’algorithme d’Euclide
type: application
notion: PGCD
difficulte: Moyen
ordre: 4

enonce: |
  On considère la fonction Python suivante.

  ```python
  def pgcd(a, b):
      n = 0
      while b != 0:
          a, b = b, a % b
          n = n + 1
      return a, n
  ```

  1. Faire tourner la fonction à la main pour l’appel `pgcd(252, 198)` : donner les valeurs de `a`, `b` et `n` après chaque passage dans la boucle. Que renvoie l’appel ?
  2. Que représente le nombre `n` renvoyé ?
  3. Que renvoie l’appel `pgcd(198, 252)` ? Combien de passages dans la boucle fait-il ?
  4. Justifier que la boucle s’arrête toujours lorsque `a` et `b` sont des entiers naturels avec `b` non nul.

indices:
  - |
    L’instruction `a, b = b, a % b` remplace simultanément `a` par `b` et `b` par le reste de la division de l’ancien `a` par l’ancien `b`.
  - |
    Si `a < b`, alors `a % b` vaut `a` : le premier passage échange simplement les deux nombres. Pour la question 4, regarde l’évolution de `b`.

correction: |
  > **1. Démarche.** On calcule le reste à chaque passage et on décale le couple.

  | Passage | `a` | `b` | `n` |
  | --- | --- | --- | --- |
  | départ | $252$ | $198$ | $0$ |
  | $1$ | $198$ | $54$ | $1$ |
  | $2$ | $54$ | $36$ | $2$ |
  | $3$ | $36$ | $18$ | $3$ |
  | $4$ | $18$ | $0$ | $4$ |

  En effet $252 = 198 + 54$, $198 = 3 \times 54 + 36$, $54 = 36 + 18$ et $36 = 2 \times 18$. La boucle s’arrête car `b` vaut $0$ : l’appel renvoie $(18, 4)$, et $\operatorname{PGCD}(252\,;\,198) = 18$.

  > **2. Démarche.** On regarde quand `n` augmente.

  `n` augmente de $1$ à chaque division euclidienne : c’est le nombre de divisions effectuées par l’algorithme d’Euclide.

  > **3. Démarche.** On exécute le premier passage.

  Au premier passage, `198 % 252` vaut $198$ : le couple devient $(252, 198)$. On retrouve ensuite les quatre passages de la question 1. L’appel renvoie $(18, 5)$ : même PGCD, avec un passage de plus.

  > **4. Démarche.** On montre qu’une quantité entière positive diminue strictement à chaque passage.

  À chaque passage, la nouvelle valeur de `b` est un reste de division par l’ancienne valeur de `b`, donc elle lui est strictement inférieure, et elle reste positive. Une suite d’entiers naturels strictement décroissante ne peut pas être infinie : `b` finit par valoir $0$ et la boucle s’arrête.

  Conclusion : `pgcd(252, 198)` renvoie $(18, 4)$, `pgcd(198, 252)` renvoie $(18, 5)$, `n` compte les divisions, et l’algorithme se termine toujours.

  **À retenir.** L’algorithme d’Euclide se programme en trois lignes. Il se termine parce que les restes successifs forment une suite strictement décroissante d’entiers naturels.
---
