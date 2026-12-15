---
titre: Effectuer des divisions euclidiennes
type: application
notion: Division euclidienne
difficulte: Facile
ordre: 3

enonce: |
  1. Effectuer la division euclidienne de $2027$ par $13$, puis celle de $1000$ par $37$.
  2. Effectuer la division euclidienne de $-45$ par $7$.
  3. L’égalité $100 = 7 \times 13 + 9$ traduit-elle la division euclidienne de $100$ par $7$ ? Par $13$ ?
  4. Un entier $n$ a pour reste $3$ dans la division par $7$. Quel est le reste de $n^2$ dans la division par $7$ ? Et celui de $2n + 5$ ?

indices:
  - |
    Cherche le plus grand multiple du diviseur inférieur ou égal au dividende. Pour un dividende négatif, le quotient est négatif mais le reste doit rester positif.
  - |
    Pour la question 4, écris $n = 7k + 3$ et développe ; ou utilise $n \equiv 3\;[7]$.

correction: |
  > **1. Démarche.** On encadre le dividende entre deux multiples consécutifs du diviseur.

  $13 \times 155 = 2015 \leq 2027 < 2028 = 13 \times 156$, donc $2027 = 13 \times 155 + 12$ : quotient $155$, reste $12$.

  $37 \times 27 = 999 \leq 1000 < 1036$, donc $1000 = 37 \times 27 + 1$ : quotient $27$, reste $1$.

  > **2. Démarche.** On cherche le plus grand multiple de $7$ **inférieur ou égal** à $-45$ ; c’est $-49$, pas $-42$.

  $7 \times (-7) = -49 \leq -45 < -42 = 7 \times (-6)$, donc $-45 = 7 \times (-7) + 4$ : quotient $-7$, reste $4$.

  > **3. Démarche.** On vérifie la condition sur le reste : $0 \leq r < b$.

  Pour la division par $7$ : il faudrait $0 \leq 9 < 7$, ce qui est faux. Ce n’est pas la division euclidienne par $7$ (qui est $100 = 7 \times 14 + 2$).

  Pour la division par $13$ : $0 \leq 9 < 13$, donc oui, le quotient est $7$ et le reste $9$.

  > **4. Démarche.** On écrit $n = 7k + 3$, puis on fait apparaître un multiple de $7$ dans $n^2$ et $2n + 5$.

  $n^2 = 49k^2 + 42k + 9 = 7\left(7k^2 + 6k + 1\right) + 2$, avec $0 \leq 2 < 7$ : le reste de $n^2$ est $2$.

  $2n + 5 = 14k + 11 = 7(2k + 1) + 4$ : le reste de $2n + 5$ est $4$.

  Conclusion : $2027 = 13 \times 155 + 12$, $1000 = 37 \times 27 + 1$, $-45 = 7 \times (-7) + 4$ ; l’égalité de la question 3 est la division euclidienne par $13$ mais pas par $7$ ; enfin $n^2$ et $2n + 5$ ont pour restes $2$ et $4$.

  **À retenir.** Une égalité $a = bq + r$ n’est une division euclidienne que si $0 \leq r < b$. Avec un dividende négatif, le quotient est « arrondi vers le bas » pour que le reste reste positif.
---
