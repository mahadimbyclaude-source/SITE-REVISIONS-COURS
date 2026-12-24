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

  **Division de $2027$ par $13$.** On encadre $2027$ entre deux multiples consécutifs de $13$ :

  $$
  \begin{aligned}
  13 \times 155 &= 2015 \leq 2027 < 2028 \\
  &= 13 \times 156.
  \end{aligned}
  $$

  Le reste est $2027 - 2015 = 12$, donc $2027 = 13 \times 155 + 12$, avec $0 \leq 12 < 13$. Le quotient est $155$ et le reste $12$.

  **Division de $1000$ par $37$.**

  $$
  37 \times 27 = 999 \leq 1000 < 1036 = 37 \times 28.
  $$

  Le reste est $1000 - 999 = 1$, donc $1000 = 37 \times 27 + 1$, avec $0 \leq 1 < 37$. Le quotient est $27$ et le reste $1$.

  > **2. Démarche.** On cherche le plus grand multiple de $7$ **inférieur ou égal** à $-45$ ; c’est $-49$, pas $-42$.

  **Étape 1 : encadrement.** Le multiple de $7$ doit être **inférieur ou égal** à $-45$ :

  $$
  7 \times (-7) = -49 \leq -45 < -42 = 7 \times (-6).
  $$

  **Étape 2 : reste.** $-45 - (-49) = 4$, et $0 \leq 4 < 7$.

  **Conclusion.** $-45 = 7 \times (-7) + 4$ : le quotient est $-7$ et le reste est $4$.

  *Attention :* $-45 = 7 \times (-6) - 3$ est vrai, mais ce n’est pas la division euclidienne, car le « reste » serait négatif.

  > **3. Démarche.** On vérifie la condition sur le reste : $0 \leq r < b$.

  **Division par $7$.** Le reste doit vérifier $0 \leq r < 7$. Or $9 \geq 7$ : ce n’est pas la division euclidienne de $100$ par $7$, qui est $100 = 7 \times 14 + 2$.

  **Division par $13$.** Le reste doit vérifier $0 \leq r < 13$, et $0 \leq 9 < 13$ : c’est vrai.

  **Conclusion.** L’égalité traduit la division euclidienne de $100$ par $13$ (quotient $7$, reste $9$), mais pas celle par $7$.

  > **4. Démarche.** On écrit $n = 7k + 3$, puis on fait apparaître un multiple de $7$ dans $n^2$ et $2n + 5$.

  **Étape 1 : écriture de $n$.** Il existe $k \in \N$ tel que $n = 7k + 3$ (de même si $n$ est négatif, avec $k \in \Z$).

  **Étape 2 : reste de $n^2$.**

  $$
  \begin{aligned}
  n^2 &= (7k + 3)^2 \\
  &= 49k^2 + 42k + 9 \\
  &= 7\left(7k^2 + 6k + 1\right) + 2.
  \end{aligned}
  $$

  Comme $0 \leq 2 < 7$, le reste de $n^2$ est $2$.

  **Étape 3 : reste de $2n + 5$.**

  $$
  \begin{aligned}
  2n + 5 &= 14k + 6 + 5 \\
  &= 14k + 11 \\
  &= 7(2k + 1) + 4.
  \end{aligned}
  $$

  Comme $0 \leq 4 < 7$, le reste de $2n + 5$ est $4$.

  **À retenir.** Une égalité $a = bq + r$ n’est une division euclidienne que si $0 \leq r < b$. Avec un dividende négatif, le quotient est « arrondi vers le bas » pour que le reste reste positif.
---
