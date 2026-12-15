---
titre: Trouver le dernier chiffre d’une puissance
type: application
notion: Congruences
difficulte: Facile
ordre: 9

enonce: |
  1. Expliquer pourquoi le chiffre des unités d’un entier naturel $N$ est le reste de la division de $N$ par $10$.
  2. Calculer les restes de $7^1$, $7^2$, $7^3$, $7^4$ dans la division par $10$.
  3. En déduire le chiffre des unités de $7^{2026}$.
  4. Déterminer de même le chiffre des unités de $3^{2027}$.

indices:
  - |
    Si $N$ a pour chiffre des unités $a_0$, alors $N = 10q + a_0$ avec $0 \leq a_0 \leq 9$.
  - |
    $7^4 \equiv 1\;[10]$ : divise l’exposant par $4$. Pour $3$, calcule aussi les premières puissances modulo $10$.

correction: |
  > **1. Démarche.** On écrit $N$ à l’aide de son chiffre des unités et on reconnaît une division euclidienne.

  Si $a_0$ est le chiffre des unités de $N$, alors $N = 10q + a_0$, où $q$ est le nombre formé par les autres chiffres. Comme $0 \leq a_0 < 10$, c’est la division euclidienne de $N$ par $10$ : $a_0$ est le reste.

  > **2. Démarche.** On multiplie par $7$ et on ne garde que le reste à chaque étape.

  $7^1 \equiv 7$, $7^2 = 49 \equiv 9$, $7^3 \equiv 9 \times 7 = 63 \equiv 3$, $7^4 \equiv 3 \times 7 = 21 \equiv 1\;[10]$.

  > **3. Démarche.** Comme $7^4 \equiv 1\;[10]$, on divise $2026$ par $4$.

  $2026 = 4 \times 506 + 2$, donc $7^{2026} = \left(7^4\right)^{506} \times 7^2 \equiv 1 \times 49 \equiv 9\;[10]$. Le chiffre des unités de $7^{2026}$ est $9$.

  > **4. Démarche.** On cherche le cycle des puissances de $3$ modulo $10$.

  $3^1 \equiv 3$, $3^2 = 9$, $3^3 = 27 \equiv 7$, $3^4 = 81 \equiv 1\;[10]$. Et $2027 = 4 \times 506 + 3$, donc $3^{2027} \equiv 3^3 \equiv 7\;[10]$. Le chiffre des unités de $3^{2027}$ est $7$.

  Conclusion : $7^{2026}$ se termine par $9$ et $3^{2027}$ par $7$.

  **À retenir.** Le dernier chiffre d’un entier est son reste modulo $10$. Les restes des puissances successives finissent toujours par se répéter : on cherche la longueur du cycle, puis on divise l’exposant par cette longueur.
---
