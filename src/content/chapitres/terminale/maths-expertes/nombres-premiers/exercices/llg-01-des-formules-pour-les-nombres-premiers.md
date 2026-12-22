---
titre: Existe-t-il une formule qui donne des nombres premiers ?
type: llg
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-premiers
  - divisibilite-congruences
ordre: 1
enonce: |
  1. Montrer que, pour tous réels $a$ et $b$, $a^4 + 4b^4 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$. En déduire tous les entiers naturels $n$ pour lesquels $n^4 + 4$ est un nombre premier.
  2. Déterminer tous les entiers naturels $n \geq 1$ pour lesquels $n^4 + 4^n$ est un nombre premier.
  3. Déterminer tous les nombres premiers $p$ pour lesquels $8p^2 + 1$ est aussi un nombre premier.
  4. Soit $P$ un polynôme non constant à coefficients entiers. Montrer que les nombres $P(n)$, pour $n \in \N$, ne peuvent pas être tous des nombres premiers.
  5. Montrer que l’on peut trouver $2\,026$ entiers naturels consécutifs dont aucun n’est premier.
indices:
  - |
    Piste générale : pour montrer qu’un nombre n’est pas premier, on le factorise ou on lui trouve un petit diviseur avec une congruence. Pour 4, si $P(m)$ est un nombre premier $p$, que dire de $P(m + p)$, de $P(m + 2p)$, … modulo $p$ ?
  - |
    Plus précis : pour 2, traite à part le cas où $n$ est pair, puis écris $4^n = 4 \times \bigl(2^k\bigr)^4$ si $n = 2k + 1$. Pour 3, travaille modulo $3$. Pour 5, pars d’une factorielle : $N! + 2$ est divisible par $2$, $N! + 3$ par $3$, …
correction: |
  > **1. Démarche.** On vérifie l’identité en développant. Une factorisation de $n^4 + 4$ s’en déduit ; le nombre ne peut être premier que si l’un des facteurs vaut $1$.

  On reconnaît le produit $(u - v)(u + v)$ avec $u = a^2 + 2b^2$ et $v = 2ab$ :

  $$
  (a^2 + 2b^2)^2 - (2ab)^2 = a^4 + 4a^2b^2 + 4b^4 - 4a^2b^2 = a^4 + 4b^4.
  $$

  Avec $a = n$ et $b = 1$ :

  $$
  n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2) = \bigl((n - 1)^2 + 1\bigr)\bigl((n + 1)^2 + 1\bigr).
  $$

  Le second facteur est supérieur ou égal à $2$. Si $n^4 + 4$ est premier, le premier facteur vaut donc $1$, c’est-à-dire $(n - 1)^2 = 0$ et $n = 1$. Réciproquement, $1^4 + 4 = 5$ est premier.

  Le seul entier qui convient est $n = 1$.

  > **2. Démarche.** Si $n$ est pair, le nombre est pair. Si $n$ est impair, $4^n$ s’écrit sous la forme $4b^4$ et l’identité de la question 1 s’applique.

  **Si $n$ est pair**, $n \geq 2$, alors $n^4$ et $4^n$ sont pairs, donc $n^4 + 4^n$ est pair et supérieur à $2$ : il n’est pas premier.

  **Si $n$ est impair**, on écrit $n = 2k + 1$ avec $k \in \N$. Alors $4^n = 4 \times 4^{2k} = 4 \times \bigl(2^k\bigr)^4$. Avec $a = n$ et $b = 2^k$ :

  $$
  n^4 + 4^n = (n^2 - 2nb + 2b^2)(n^2 + 2nb + 2b^2).
  $$

  Le second facteur est supérieur à $1$. Le premier s’écrit $(n - b)^2 + b^2 \geq b^2$. Si $k \geq 1$, alors $b \geq 2$ et ce facteur est supérieur ou égal à $4$ : le nombre n’est pas premier. Si $k = 0$, $n = 1$ et $1^4 + 4^1 = 5$ est premier.

  Le seul entier qui convient est encore $n = 1$.

  > **3. Démarche.** On essaie les premières valeurs : $p = 2$ donne $33 = 3 \times 11$, $p = 3$ donne $73$, $p = 5$ donne $201 = 3 \times 67$. Le diviseur $3$ revient : on travaille modulo $3$.

  Soit $p$ un nombre premier différent de $3$. Alors $p$ n’est pas un multiple de $3$, donc $p \equiv 1\;[3]$ ou $p \equiv 2\;[3]$, et dans les deux cas $p^2 \equiv 1\;[3]$. Donc

  $$
  8p^2 + 1 \equiv 8 + 1 \equiv 0\;[3].
  $$

  Le nombre $8p^2 + 1$ est divisible par $3$ et strictement supérieur à $3$ : il n’est pas premier.

  Pour $p = 3$, $8 \times 9 + 1 = 73$, qui est premier (il n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, et $11^2 > 73$).

  Le seul nombre premier qui convient est $p = 3$.

  > **4. Démarche.** On raisonne par l’absurde. Si une valeur de $P$ est un nombre premier $p$, on montre que $p$ divise aussi une infinité d’autres valeurs. Elles devraient toutes être égales à $p$, ce qu’un polynôme non constant ne permet pas.

  Supposons que $P(n)$ soit premier pour tout $n \in \N$, et notons $p = P(0)$. Pour tout $k \in \N$, $kp \equiv 0\;[p]$. Les congruences sont compatibles avec les sommes et les produits, et $P$ est à coefficients entiers, donc

  $$
  P(kp) \equiv P(0) \equiv 0\;[p].
  $$

  Ainsi $p$ divise $P(kp)$, qui est un nombre premier : donc $P(kp) = p$. C’est vrai pour tout $k \in \N$ : le polynôme $P(x) - p$ aurait une infinité de racines $0$, $p$, $2p$, $3p$, … Or il n’est pas nul, car $P$ n’est pas constant : il a au plus autant de racines que son degré. C’est une contradiction.

  Par exemple, $n^2 + n + 41$ est premier pour tout $n$ de $0$ à $39$, mais pour $n = 41$, c’est un multiple de $41$.

  > **5. Démarche.** On construit les entiers à partir d’une factorielle, qui est divisible par tous les petits entiers à la fois.

  Soit $N = 2\,027$. On considère les $2\,026$ entiers consécutifs

  $$
  N! + 2, \quad N! + 3, \quad \ldots, \quad N! + N.
  $$

  Pour tout entier $j$ tel que $2 \leq j \leq N$, $j$ est l’un des facteurs de $N!$, donc $j$ divise $N!$ et $N! + j$. Comme $1 < j < N! + j$, l’entier $N! + j$ n’est pas premier. Aucun de ces $N - 1 = 2\,026$ entiers n’est premier.

  Il existe donc des « déserts » de nombres premiers aussi longs que l’on veut, alors qu’il y a une infinité de nombres premiers.

  **À retenir.** Pour prouver qu’une expression n’est pas un nombre premier, trois outils : une factorisation dont les deux facteurs dépassent $1$, un petit diviseur trouvé avec une congruence, et le fait que $P(m + kp) \equiv P(m)\;[p]$ pour un polynôme à coefficients entiers.
---
