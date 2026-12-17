---
titre: La somme des cubes
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - sommes
ordre: 1

enonce: |
  Pour tout entier $n \geq 1$, on note $S_1(n) = \displaystyle\sum_{k=1}^{n} k$, $S_2(n) = \displaystyle\sum_{k=1}^{n} k^2$ et $S_3(n) = \displaystyle\sum_{k=1}^{n} k^3$. On rappelle que $S_1(n) = \dfrac{n(n + 1)}{2}$ et $S_2(n) = \dfrac{n(n + 1)(2n + 1)}{6}$.

  **Partie A. Conjecture**

  1. Calculer $S_3(n)$ et $S_1(n)$ pour $n = 1$, $2$, $3$, $4$ et $5$. Présenter les résultats dans un tableau.
  2. Quelle relation semble lier $S_3(n)$ et $S_1(n)$ ?

  **Partie B. Démonstration par télescopage**

  3. Développer $(k + 1)^4 - k^4$.
  4. En sommant l’égalité précédente de $k = 1$ à $k = n$, montrer que

     $$
     (n + 1)^4 - 1 = 4S_3(n) + 6S_2(n) + 4S_1(n) + n.
     $$

  5. En déduire que $S_3(n) = \left(\dfrac{n(n + 1)}{2}\right)^2$. On pourra remarquer que $(n + 1)^4 - 1 - n = (n + 1)\big((n + 1)^3 - 1\big)$.

  **Partie C. Applications**

  6. Calculer $1^3 + 2^3 + \cdots + 20^3$.
  7. Calculer $11^3 + 12^3 + \cdots + 20^3$.

indices:
  - |
    Partie B : $(k + 1)^4 = k^4 + 4k^3 + 6k^2 + 4k + 1$. À gauche, la somme est télescopique ; à droite, on utilise la linéarité.
  - |
    Question 5 : isole $4S_3(n)$, puis factorise tout par $n + 1$ : $6S_2(n) + 4S_1(n) = n(n + 1)(2n + 1) + 2n(n + 1) = n(n + 1)(2n + 3)$.

correction: |
  > **1. Démarche.** On calcule les sommes de proche en proche : chaque somme est la précédente plus un terme.

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- |
  | $S_3(n)$ | $1$ | $9$ | $36$ | $100$ | $225$ |
  | $S_1(n)$ | $1$ | $3$ | $6$ | $10$ | $15$ |

  > **2. Démarche.** On compare les deux lignes : la première ne contient que des carrés.

  $1 = 1^2$, $9 = 3^2$, $36 = 6^2$, $100 = 10^2$, $225 = 15^2$ : il semble que $S_3(n) = S_1(n)^2$.

  > **3. Démarche.** On développe avec la formule du binôme, ou en écrivant $(k + 1)^4 = \big((k + 1)^2\big)^2$.

  $(k + 1)^4 - k^4 = 4k^3 + 6k^2 + 4k + 1$.

  > **4. Démarche.** On somme les deux membres de $k = 1$ à $k = n$ : à gauche, télescopage ; à droite, linéarité.

  À gauche, $\displaystyle\sum_{k=1}^{n} \big((k + 1)^4 - k^4\big) = (n + 1)^4 - 1^4$. À droite :

  $$
  \sum_{k=1}^{n} (4k^3 + 6k^2 + 4k + 1) = 4S_3(n) + 6S_2(n) + 4S_1(n) + n.
  $$

  > **5. Démarche.** On isole $4S_3(n)$ et on factorise par $n + 1$, qui apparaît partout.

  $6S_2(n) + 4S_1(n) = n(n + 1)(2n + 1) + 2n(n + 1) = n(n + 1)(2n + 3)$. Donc

  $$
  4S_3(n) = (n + 1)\big((n + 1)^3 - 1\big) - n(n + 1)(2n + 3) = (n + 1)\big(n^3 + 3n^2 + 3n - 2n^2 - 3n\big) = (n + 1)(n^3 + n^2).
  $$

  Comme $n^3 + n^2 = n^2(n + 1)$, on obtient $4S_3(n) = n^2(n + 1)^2$, soit $S_3(n) = \left(\dfrac{n(n + 1)}{2}\right)^2 = S_1(n)^2$ : la conjecture est démontrée.

  > **6. Démarche.** On applique la formule avec $n = 20$.

  $1^3 + \cdots + 20^3 = \left(\dfrac{20 \times 21}{2}\right)^2 = 210^2 = 44\,100$.

  > **7. Démarche.** Relation de Chasles : on retire les cubes de $1$ à $10$.

  $1^3 + \cdots + 10^3 = 55^2 = 3\,025$, donc $11^3 + \cdots + 20^3 = 44\,100 - 3\,025 = 41\,075$.

  **À retenir.** La méthode de la partie B se généralise : en télescopant $(k + 1)^{p+1} - k^{p+1}$, on obtient la somme des puissances $p$-ièmes à partir des sommes des puissances plus petites.
---
