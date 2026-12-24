---
titre: Seuil et algorithme
type: application
notion: Seuil et algorithme
difficulte: Moyen
ordre: 14

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$.

  1. Compléter le programme suivant pour qu’il affiche le plus petit entier $n$ tel que $u_n > 100$.

  ```python
  n = 0
  u = 1
  while ...:
      u = ...
      n = n + 1
  print(n)
  ```

  2. Quelle valeur ce programme affiche-t-il ? Quelle est alors la valeur de $u_n$ ?

indices:
  - |
    La boucle `while` continue tant que le seuil n’est **pas** dépassé.
  - |
    La condition est $u \leq 100$, et dans la boucle on applique la relation de récurrence. Calcule ensuite les termes à la main : $1$, $3$, $7$, $\ldots$

correction: |
  > **1. Démarche.** La boucle `while` doit tourner **tant que** le but n’est pas atteint. Le but est $u_n > 100$ : on continue donc tant que $u_n \leq 100$. À l’intérieur, on applique la relation de récurrence.

  **Étape 1 : la condition.** Le contraire de « $u > 100$ » est « $u \leq 100$ », que l’on écrit `u <= 100` en Python.

  **Étape 2 : le calcul.** La relation $u_{n+1} = 2u_n + 1$ se traduit par `u = 2 * u + 1` : la nouvelle valeur de `u` remplace l’ancienne. Le compteur `n` augmente ensuite de $1$, pour rester le rang de `u`.

  ```python
  n = 0
  u = 1
  while u <= 100:
      u = 2 * u + 1
      n = n + 1
  print(n)
  ```

  > **2. Démarche.** On exécute le programme à la main, en notant la valeur de `u` et de `n` après chaque tour, jusqu’à ce que la condition soit fausse.

  | `n` | `u` | `u <= 100` ? |
  | --- | --- | --- |
  | $0$ | $1$ | oui |
  | $1$ | $2 \times 1 + 1 = 3$ | oui |
  | $2$ | $2 \times 3 + 1 = 7$ | oui |
  | $3$ | $2 \times 7 + 1 = 15$ | oui |
  | $4$ | $2 \times 15 + 1 = 31$ | oui |
  | $5$ | $2 \times 31 + 1 = 63$ | oui |
  | $6$ | $2 \times 63 + 1 = 127$ | non |

  La boucle s’arrête quand `u` vaut $127$, et `n` vaut alors $6$.

  **Conclusion.** Le programme affiche $6$. On a alors $u_6 = 127 > 100$, alors que $u_5 = 63 \leq 100$ : $6$ est bien le plus petit entier qui convient.

  **À retenir.** Pour un algorithme de seuil, la condition du `while` est le **contraire** de l’objectif. Ne pas oublier d’augmenter le compteur dans la boucle, sinon le programme afficherait toujours $0$.
---
