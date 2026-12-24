---
titre: Les zéros au bout de n factorielle
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-premiers
ordre: 3
enonce: |
  Pour tout entier $n \geq 1$, $n! = 1 \times 2 \times \cdots \times n$. Pour un nombre premier $p$ et un entier $m \geq 1$, on note $v_p(m)$ l’exposant de $p$ dans la décomposition de $m$ en produit de facteurs premiers ($v_p(m) = 0$ si $p$ ne divise pas $m$). Pour un réel $x$, on note $\lfloor x \rfloor$ sa partie entière.

  **Partie A. La formule de Legendre**

  1. Montrer que $v_p(ab) = v_p(a) + v_p(b)$, puis que $v_p(n!) = \displaystyle\sum_{m=1}^{n} v_p(m)$.
  2. Soit $k \geq 1$. Montrer que le nombre de multiples de $p^k$ parmi $1, 2, \ldots, n$ est $\left\lfloor \dfrac{n}{p^k} \right\rfloor$.
  3. Pour $1 \leq m \leq n$, $v_p(m)$ est le nombre d’entiers $k \geq 1$ tels que $p^k$ divise $m$. En comptant de deux façons, en déduire la **formule de Legendre** :
     $$
     v_p(n!) = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots
     $$
     (la somme est finie, car les termes sont nuls dès que $p^k > n$).

  **Partie B. Les zéros de la fin**

  4. Expliquer pourquoi le nombre de zéros à la fin de l’écriture décimale de $n!$ est le plus petit des deux nombres $v_2(n!)$ et $v_5(n!)$, puis pourquoi c’est $v_5(n!)$.
  5. Combien de zéros terminent l’écriture de $100!$ ? de $1\,000!$ ? de $2\,026!$ ?
  6. Calculer $v_5(24!)$ et $v_5(25!)$. Existe-t-il un entier $n$ tel que $n!$ se termine par exactement $5$ zéros ?
  7. Quelle est la plus grande puissance de $2$ qui divise $100!$ ?

  **Partie C. De longues plages sans nombre premier**

  8. Montrer que les $1\,000$ entiers consécutifs $1\,001! + 2$, $1\,001! + 3$, …, $1\,001! + 1\,001$ ne sont pas premiers.
  9. Soit $n \geq 2$. Montrer que tout diviseur premier de $n! + 1$ est strictement supérieur à $n$. En déduire qu’il existe un nombre premier compris entre $n + 1$ et $n! + 1$.
indices:
  - |
    Piste générale : on multiplie deux décompositions en facteurs premiers en ajoutant les exposants. Pour la question 3, compte les couples $(m, k)$ tels que $1 \leq m \leq n$, $k \geq 1$ et $p^k \mid m$, d’abord à $m$ fixé, puis à $k$ fixé.
  - |
    Plus précis : les multiples de $p^k$ dans $\{1, \ldots, n\}$ sont $p^k, 2p^k, \ldots, qp^k$ avec $qp^k \leq n < (q + 1)p^k$. Un zéro final correspond à un facteur $10 = 2 \times 5$. Pour $100!$ : $\left\lfloor \frac{100}{5} \right\rfloor + \left\lfloor \frac{100}{25} \right\rfloor = 20 + 4$. Pour la question 8, $k$ divise $1\,001!$ pour $2 \leq k \leq 1\,001$.
correction: |
  > **1. Démarche.** Les exposants s’ajoutent quand on multiplie des décompositions ; on itère sur les $n$ facteurs de $n!$.

  **Étape 1 : pour un produit de deux nombres.** On écrit $a = p^{\alpha}a_1$ et $b = p^{\beta}b_1$, où $a_1$ et $b_1$ ne sont pas divisibles par $p$, donc $v_p(a) = \alpha$ et $v_p(b) = \beta$. Alors

  $$
  ab = p^{\alpha + \beta}a_1b_1.
  $$

  $p$ ne divise pas $a_1b_1$, car un nombre premier qui divise un produit divise l’un des facteurs. Donc $v_p(ab) = \alpha + \beta = v_p(a) + v_p(b)$.

  **Étape 2 : pour $n!$.** On a $n! = 1 \times 2 \times \cdots \times n$. On applique l’étape 1 à chaque nouveau facteur (récurrence sur le nombre de facteurs).

  **Conclusion.** $v_p(n!) = v_p(1) + v_p(2) + \cdots + v_p(n)$.

  > **2. Démarche.** On écrit la liste des multiples de $p^k$ inférieurs ou égaux à $n$ et on encadre le dernier.

  Les multiples de $p^k$ dans $\{1, \ldots, n\}$ sont $p^k, 2p^k, \ldots, qp^k$, où $q$ est le plus grand entier tel que $qp^k \leq n$, c’est-à-dire $q \leq \dfrac{n}{p^k} < q + 1$. Donc $q = \left\lfloor \dfrac{n}{p^k} \right\rfloor$.

  > **3. Démarche.** Double comptage des couples $(m, k)$ avec $p^k \mid m$.

  **Étape 1 : compter les mêmes couples de deux façons.** Soit $\mathcal{N}$ le nombre de couples $(m, k)$ tels que $1 \leq m \leq n$, $k \geq 1$ et $p^k \mid m$.

  - À $m$ fixé, les $k$ qui conviennent sont $1, 2, \ldots, v_p(m)$ : il y en a $v_p(m)$. Donc $\mathcal{N} = \displaystyle\sum_{m=1}^{n} v_p(m) = v_p(n!)$.
  - À $k$ fixé, les $m$ qui conviennent sont les multiples de $p^k$ : il y en a $\left\lfloor \frac{n}{p^k} \right\rfloor$. Donc $\mathcal{N} = \displaystyle\sum_{k \geq 1} \left\lfloor \frac{n}{p^k} \right\rfloor$.

  **Conclusion.** La formule de Legendre.

  > **4. Démarche.** Un nombre se termine par $z$ zéros si et seulement si $10^z$ le divise et $10^{z+1}$ ne le divise pas ; on traduit avec les exposants de $2$ et $5$.

  $10^z = 2^z5^z$ divise $n!$ si et seulement si $z \leq v_2(n!)$ et $z \leq v_5(n!)$. Le nombre de zéros finaux est le plus grand $z$ possible, c’est-à-dire $\min\left(v_2(n!), v_5(n!)\right)$.

  Pour tout $k$, $2^k \leq 5^k$, donc $\left\lfloor \frac{n}{2^k} \right\rfloor \geq \left\lfloor \frac{n}{5^k} \right\rfloor$ : la formule de Legendre donne $v_2(n!) \geq v_5(n!)$. Le minimum est $v_5(n!)$.

  > **5. Démarche.** Formule de Legendre avec $p = 5$.

  - $100!$ : $20 + 4 = 24$ zéros.
  - $1\,000!$ : $200 + 40 + 8 + 1 = 249$ zéros.
  - $2\,026!$ : $405 + 81 + 16 + 3 = 505$ zéros (car $\frac{2026}{5} = 405{,}2$, $\frac{2026}{25} = 81{,}04$, $\frac{2026}{125} = 16{,}2$, $\frac{2026}{625} \approx 3{,}2$ et $5^5 = 3\,125 > 2\,026$).

  > **6. Démarche.** On calcule les deux valeurs ; la suite $\left(v_5(n!)\right)$ est croissante et ne change qu’aux multiples de $5$.

  $v_5(24!) = 4 + 0 = 4$ et $v_5(25!) = 5 + 1 = 6$. La suite $n \mapsto v_5(n!)$ est croissante. Pour $n \leq 24$, $v_5(n!) \leq 4$ ; pour $n \geq 25$, $v_5(n!) \geq 6$. Aucun $n!$ ne se termine par exactement $5$ zéros : le passage de $24!$ à $25!$ fait gagner deux zéros, car $25 = 5^2$.

  > **7. Démarche.** Formule de Legendre avec $p = 2$.

  $v_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97$ : la plus grande puissance de $2$ qui divise $100!$ est $2^{97}$.

  > **8. Démarche.** Pour $2 \leq k \leq 1\,001$, $k$ divise $1\,001!$, donc divise $1\,001! + k$, qui est strictement plus grand que $k$.

  **Étape 1 : un diviseur de $1\,001! + k$.** Soit $k$ un entier tel que $2 \leq k \leq 1\,001$. $k$ est l’un des facteurs de $1\,001!$, donc $k$ divise $1\,001!$. Il divise aussi $k$, donc il divise la somme $1\,001! + k$.

  **Étape 2 : ce nombre n’est pas premier.** Comme $1 < k < 1\,001! + k$, le nombre $1\,001! + k$ a un diviseur différent de $1$ et de lui-même.

  **Étape 3 : compter.** $k$ prend toutes les valeurs de $2$ à $1\,001$, soit $1\,000$ valeurs.

  **Conclusion.** Les nombres $1\,001! + 2$, …, $1\,001! + 1\,001$ sont $1\,000$ entiers consécutifs, et aucun n’est premier.

  > **9. Démarche.** Par l’absurde : un nombre premier $p \leq n$ divise $n!$ ; s’il divisait aussi $n! + 1$, il diviserait $1$.

  **Étape 1 : un diviseur premier.** $n! + 1 \geq 3$, donc ce nombre a au moins un diviseur premier $p$.

  **Étape 2 : $p$ est strictement supérieur à $n$.** Si l’on avait $p \leq n$, $p$ serait l’un des facteurs de $n!$, donc $p$ diviserait $n!$. Il diviserait alors $(n! + 1) - n! = 1$ : c’est impossible. Donc $p \geq n + 1$.

  **Étape 3 : majoration.** $p$ divise $n! + 1$, donc $p \leq n! + 1$.

  **Conclusion.** Il existe un nombre premier compris entre $n + 1$ et $n! + 1$. Comme c’est vrai pour tout $n$, on retrouve qu’il y a une infinité de nombres premiers.

  **À retenir.** Pour trouver l’exposant de $p$ dans $n!$, on compte les multiples de $p$, puis ceux de $p^2$, de $p^3$, etc. : $v_p(n!) = \displaystyle\sum_{k \geq 1}\left\lfloor \frac{n}{p^k} \right\rfloor$. Les factorielles servent aussi à construire des nombres « loin » des nombres premiers ($n! + k$) ou divisibles par un grand nombre premier ($n! + 1$).
---
