---
titre: Écrire 1 comme une somme d’inverses
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - suites
ordre: 1
enonce: |
  On considère la suite $(u_n)$ définie par $u_1 = 2$ et, pour tout entier $n \geq 1$, $u_{n+1} = u_n^2 - u_n + 1$. Pour tout entier $n \geq 1$, on pose

  $$
  S_n = \frac{1}{u_1} + \frac{1}{u_2} + \cdots + \frac{1}{u_n}.
  $$

  1. Calculer $u_2$, $u_3$, $u_4$, puis $S_1$, $S_2$ et $S_3$ sous forme de fractions. Que peut-on conjecturer ?
  2. Montrer que la suite $(u_n)$ est croissante et que $u_n \geq 2$ pour tout entier $n \geq 1$.
  3. Exprimer $S_n$ en fonction de $u_{n+1}$ seulement.
  4. Montrer que, pour tout entier $n \geq 1$, $0 < 1 - S_n \leq \dfrac{1}{2^n}$.
  5. Montrer que deux termes de la suite, de rangs différents, n’ont pas d’autre diviseur positif commun que $1$.
  6. Écrire $1$ comme la somme des inverses de cinq entiers naturels tous différents. Peut-on faire de même avec cent entiers naturels tous différents ? Avec deux ?
indices:
  - |
    Piste générale : pour 3, une somme se simplifie bien quand chaque terme s’écrit comme une différence de deux termes consécutifs d’une même suite. Commence par factoriser $u_{n+1} - 1$.
  - |
    Plus précis : $u_{n+1} - 1 = u_n(u_n - 1)$, donc $\dfrac{1}{u_{n+1} - 1} = \dfrac{1}{u_n - 1} - \dfrac{1}{u_n}$. Pour 5, la même égalité, appliquée plusieurs fois, montre que $u_n - 1$ est un multiple de tous les termes précédents.
correction: |
  > **1. Démarche.** On calcule, puis on compare les sommes à $1$.

  $u_2 = 4 - 2 + 1 = 3$, $u_3 = 9 - 3 + 1 = 7$ et $u_4 = 49 - 7 + 1 = 43$. Puis $S_1 = \dfrac{1}{2}$, $S_2 = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$ et $S_3 = \dfrac{5}{6} + \dfrac{1}{7} = \dfrac{41}{42}$.

  Il manque à chaque fois un seul inverse pour atteindre $1$ : $\dfrac{1}{2}$, $\dfrac{1}{6}$, $\dfrac{1}{42}$. Or $2 = u_2 - 1$, $6 = u_3 - 1$ et $42 = u_4 - 1$. On conjecture que $S_n = 1 - \dfrac{1}{u_{n+1} - 1}$.

  > **2. Démarche.** On étudie le signe de $u_{n+1} - u_n$, qui est un carré.

  Pour tout $n \geq 1$, $u_{n+1} - u_n = u_n^2 - 2u_n + 1 = (u_n - 1)^2 \geq 0$. La suite est croissante, donc $u_n \geq u_1 = 2$ pour tout $n \geq 1$.

  > **3. Démarche.** On écrit $\dfrac{1}{u_n}$ comme une différence, pour que les termes de la somme s’annulent deux à deux (somme télescopique).

  Pour tout $n \geq 1$, $u_{n+1} - 1 = u_n^2 - u_n = u_n(u_n - 1)$, et ces nombres ne sont pas nuls d’après la question 2. Donc

  $$
  \frac{1}{u_n - 1} - \frac{1}{u_{n+1} - 1} = \frac{1}{u_n - 1} - \frac{1}{u_n(u_n - 1)} = \frac{u_n - 1}{u_n(u_n - 1)} = \frac{1}{u_n}.
  $$

  On ajoute ces égalités pour les rangs $1$, $2$, …, $n$. Tous les termes intermédiaires s’annulent :

  $$
  \begin{aligned}
  S_n &= \left(\frac{1}{u_1 - 1} - \frac{1}{u_2 - 1}\right) + \cdots + \left(\frac{1}{u_n - 1} - \frac{1}{u_{n+1} - 1}\right) \\
  &= \frac{1}{u_1 - 1} - \frac{1}{u_{n+1} - 1} = 1 - \frac{1}{u_{n+1} - 1}.
  \end{aligned}
  $$

  > **4. Démarche.** $1 - S_n$ est l’inverse de $u_{n+1} - 1$ : il suffit de montrer que $u_{n+1} - 1$ est au moins égal à $2^n$, en le comparant à une suite géométrique de raison $2$.

  D’après la question 3, $1 - S_n = \dfrac{1}{u_{n+1} - 1} > 0$. De plus, pour tout $k \geq 1$, comme $u_k \geq 2$ et $u_k - 1 > 0$ :

  $$
  u_{k+1} - 1 = u_k(u_k - 1) \geq 2(u_k - 1).
  $$

  À chaque rang, le nombre $u_k - 1$ est donc au moins doublé. En partant de $u_1 - 1 = 1$ et en avançant de $n$ rangs, on obtient $u_{n+1} - 1 \geq 2^n \times 1 = 2^n$. En passant aux inverses de ces nombres strictement positifs, $0 < 1 - S_n \leq \dfrac{1}{2^n}$.

  Les sommes $S_n$ s’approchent donc de $1$ autant que l’on veut, sans jamais l’atteindre.

  > **5. Démarche.** On montre que $u_n - 1$ est le produit de tous les termes précédents. Un diviseur commun à $u_n$ et à l’un d’eux divise alors $u_n$ et $u_n - 1$, donc leur différence.

  En appliquant plusieurs fois $u_{k+1} - 1 = u_k(u_k - 1)$ :

  $$
  \begin{aligned}
  u_n - 1 &= u_{n-1}(u_{n-1} - 1) \\
  &= u_{n-1}\,u_{n-2}(u_{n-2} - 1) \\
  &= \cdots = u_{n-1}\,u_{n-2} \times \cdots \times u_1(u_1 - 1).
  \end{aligned}
  $$

  Comme $u_1 - 1 = 1$, $u_n - 1 = u_1 \times u_2 \times \cdots \times u_{n-1}$ pour tout $n \geq 2$.

  Soit $m < n$, et $d$ un diviseur positif commun à $u_m$ et $u_n$. Comme $u_m$ est l’un des facteurs du produit, $d$ divise $u_n - 1$. Il divise aussi $u_n$, donc il divise $u_n - (u_n - 1) = 1$. Ainsi $d = 1$.

  > **6. Démarche.** La question 3 se lit aussi comme une écriture de $1$ : les $n$ premiers inverses, plus celui de $u_{n+1} - 1$. Il reste à vérifier que ces entiers sont tous différents.

  D’après la question 3, $\dfrac{1}{u_1} + \cdots + \dfrac{1}{u_n} + \dfrac{1}{u_{n+1} - 1} = 1$ : c’est une somme de $n + 1$ inverses d’entiers.

  **Avec cinq entiers.** On prend $n = 4$ : $u_5 = 43^2 - 43 + 1 = 1\,807$, donc

  $$
  1 = \frac{1}{2} + \frac{1}{3} + \frac{1}{7} + \frac{1}{43} + \frac{1}{1\,806}.
  $$

  **Avec cent entiers.** On prend $n = 99$. Les nombres $u_1 < u_2 < \cdots < u_{99}$ sont tous différents, car $u_{k+1} - u_k = (u_k - 1)^2 > 0$. Et $u_{100} - 1 = u_{99}(u_{99} - 1) > u_{99}$, car $u_{99} - 1 > 1$ : le dernier entier est différent de tous les autres. C’est donc possible, et l’argument marche pour tout nombre d’entiers supérieur ou égal à $3$.

  **Avec deux entiers.** Si $1 = \dfrac{1}{p} + \dfrac{1}{q}$ avec $p < q$, alors $p \geq 2$ (sinon $\dfrac{1}{p} = 1$ et la somme dépasse $1$) et $q \geq 3$, donc $\dfrac{1}{p} + \dfrac{1}{q} \leq \dfrac{1}{2} + \dfrac{1}{3} < 1$. C’est impossible.

  **À retenir.** Pour calculer une somme, on cherche à écrire chaque terme comme une différence de deux termes consécutifs : la somme se réduit alors au premier et au dernier. Les premières valeurs, écrites en fractions, suffisent souvent à deviner la formule.
---
