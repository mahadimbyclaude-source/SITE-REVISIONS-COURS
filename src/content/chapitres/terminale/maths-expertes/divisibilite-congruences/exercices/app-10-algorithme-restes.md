---
titre: Un algorithme pour les restes de puissances
type: application
notion: Algorithmes
difficulte: Moyen
ordre: 10

enonce: |
  On considère la fonction Python suivante.

  ```python
  def ordre(a, n):
      k = 1
      r = a % n
      while r != 1:
          r = (r * a) % n
          k = k + 1
      return k
  ```

  1. Calculer à la main les restes de $2^k$ dans la division par $11$ pour $k = 1, \dots, 10$.
  2. Que renvoie l’appel `ordre(2, 11)` ? Que représente ce nombre ?
  3. En déduire le reste de la division de $2^{2026}$ par $11$.
  4. Expliquer pourquoi l’appel `ordre(2, 8)` ne s’arrête jamais.

indices:
  - |
    Dans la boucle, `r` contient le reste de $a^k$ modulo $n$ : on multiplie le reste précédent par $a$ et on reprend le reste.
  - |
    La fonction renvoie le plus petit $k \geq 1$ tel que $a^k \equiv 1\;[n]$. Pour la question 4, calcule les restes de $2^k$ modulo $8$.

correction: |
  > **1. Démarche.** On multiplie par $2$ à chaque étape et on réduit modulo $11$.

  | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $2^k \equiv \dots\;[11]$ | $2$ | $4$ | $8$ | $5$ | $10$ | $9$ | $7$ | $3$ | $6$ | $1$ |

  Par exemple $2^4 = 16 \equiv 5$ et $2^5 \equiv 10$, puis $2^6 \equiv 20 \equiv 9\;[11]$.

  > **2. Démarche.** On suit la boucle : elle s’arrête dès que le reste vaut $1$, et `k` est l’exposant correspondant.

  La variable `r` prend successivement les valeurs du tableau ; elle vaut $1$ pour la première fois quand $k = 10$. L’appel renvoie $10$ : c’est le plus petit entier $k \geq 1$ tel que $2^k \equiv 1\;[11]$.

  > **3. Démarche.** On utilise $2^{10} \equiv 1\;[11]$ et la division de $2026$ par $10$.

  $2026 = 10 \times 202 + 6$, donc $2^{2026} = \left(2^{10}\right)^{202} \times 2^6 \equiv 2^6 \equiv 9\;[11]$. Le reste est $9$.

  > **4. Démarche.** On regarde si le reste $1$ peut apparaître.

  $2^1 \equiv 2$, $2^2 = 4$, et pour $k \geq 3$, $2^k = 8 \times 2^{k-3} \equiv 0\;[8]$. Le reste ne vaut jamais $1$ : la condition `r != 1` reste toujours vraie et la boucle ne s’arrête pas.

  Conclusion : `ordre(2, 11)` renvoie $10$, le reste de $2^{2026}$ modulo $11$ est $9$, et `ordre(2, 8)` boucle indéfiniment car aucune puissance de $2$ n’est congrue à $1$ modulo $8$.

  **À retenir.** Un programme qui réduit modulo $n$ à chaque étape calcule des restes de puissances sans jamais manipuler de grands nombres. Avant d’écrire une boucle `while`, il faut s’assurer qu’elle se termine : ici, seulement si une puissance de $a$ vaut $1$ modulo $n$.
---
