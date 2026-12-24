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

  **Étape 1 : les divisions.**

  $$
  \begin{aligned}
  252 &= 198 \times 1 + 54 \\
  198 &= 54 \times 3 + 36 \\
  54 &= 36 \times 1 + 18 \\
  36 &= 18 \times 2 + 0
  \end{aligned}
  $$

  **Étape 2 : valeurs des variables.** À chaque passage, `a` prend l’ancienne valeur de `b`, et `b` prend la valeur du reste :

  | Passage | `a` | `b` | `n` |
  | --- | --- | --- | --- |
  | départ | $252$ | $198$ | $0$ |
  | $1$ | $198$ | $54$ | $1$ |
  | $2$ | $54$ | $36$ | $2$ |
  | $3$ | $36$ | $18$ | $3$ |
  | $4$ | $18$ | $0$ | $4$ |

  **Conclusion.** La boucle s’arrête car `b` vaut $0$ : l’appel renvoie $(18, 4)$. On a donc $\operatorname{PGCD}(252\,;\,198) = 18$.

  > **2. Démarche.** On regarde quand `n` augmente.

  `n` part de $0$ et augmente de $1$ à chaque passage dans la boucle. Chaque passage effectue une seule division euclidienne.

  **Conclusion.** `n` est le nombre de divisions effectuées par l’algorithme d’Euclide.

  > **3. Démarche.** On exécute le premier passage.

  **Étape 1 : premier passage.** $198 = 252 \times 0 + 198$, donc `198 % 252` vaut $198$. Le couple $(198, 252)$ devient $(252, 198)$.

  **Étape 2 : passages suivants.** On retrouve le point de départ de la question 1, qui demande $4$ passages.

  **Conclusion.** L’appel renvoie $(18, 5)$ : c’est le même PGCD, avec un passage de plus. L’ordre des arguments n’a donc pas d’importance pour le résultat.

  > **4. Démarche.** On montre qu’une quantité entière positive diminue strictement à chaque passage.

  **Étape 1 : une quantité qui diminue.** La nouvelle valeur de `b` est le reste d’une division par l’ancienne valeur de `b`. Ce reste est positif ou nul, et strictement inférieur à l’ancienne valeur de `b`.

  **Étape 2 : arrêt.** Les valeurs de `b` forment une suite strictement décroissante d’entiers naturels. Une telle suite ne peut pas être infinie : elle finit par atteindre $0$.

  **Conclusion.** `b` finit par valoir $0$, la condition `b != 0` devient fausse et la boucle s’arrête.

  **À retenir.** L’algorithme d’Euclide se programme en trois lignes. Il se termine parce que les restes successifs forment une suite strictement décroissante d’entiers naturels.
---
