---
titre: Le théorème de Sylvester
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 2
enonce: |
  Un restaurant vend des nuggets uniquement par boîtes de $9$ et de $20$. Quels nombres de nuggets peut-on acheter exactement ?

  Plus généralement, soit $a$ et $b$ deux entiers supérieurs ou égaux à $2$ et premiers entre eux. On dit qu’un entier $n$ est **atteignable** s’il existe deux entiers **naturels** $x$ et $y$ tels que $n = ax + by$.

  **Partie A. Un exemple à la main**

  1. On prend $a = 5$ et $b = 7$. Dresser la liste des entiers de $0$ à $34$ qui ne sont pas atteignables. Combien y en a-t-il, et quel est le plus grand ?

  **Partie B. Une écriture privilégiée**

  2. Soit $n$ un entier relatif. Montrer qu’il existe des entiers relatifs $x$ et $y$ tels que $n = ax + by$.
  3. Montrer qu’il existe un **unique** couple $(x, y)$ d’entiers relatifs tel que $n = ax + by$ et $0 \leq x \leq b - 1$. On l’appelle l’écriture privilégiée de $n$.
  4. Montrer que $n$ est atteignable si et seulement si, dans son écriture privilégiée, $y \geq 0$.

  **Partie C. Le plus grand entier non atteignable**

  5. Montrer que $ab - a - b$ n’est pas atteignable.
  6. Montrer que tout entier $n \geq ab - a - b + 1$ est atteignable.

  **Partie D. Combien d’entiers non atteignables ?**

  On pose $g = ab - a - b$.

  7. Soit $n$ un entier tel que $0 \leq n \leq g$. Montrer que $n$ est atteignable si et seulement si $g - n$ ne l’est pas.
  8. En déduire que le nombre d’entiers naturels non atteignables est $\dfrac{(a - 1)(b - 1)}{2}$. Vérifier sur l’exemple de la partie A.
  9. Revenir aux boîtes de $9$ et de $20$ nuggets : quel est le plus grand nombre de nuggets qu’on ne peut pas acheter exactement, et combien de nombres sont impossibles ?
indices:
  - |
    Piste générale : la question 2 vient du théorème de Bézout. Pour la question 3, si $(x_0, y_0)$ convient, toutes les écritures $n = ax + by$ sont de la forme $x = x_0 + kb$, $y = y_0 - ka$ ($k$ entier), par le théorème de Gauss ; un seul $x$ de cette forme tombe entre $0$ et $b - 1$.
  - |
    Plus précis : pour la question 4, si $n = ax + by$ avec $x, y \geq 0$, l’écriture privilégiée s’obtient en retirant $b$ à $x$ (et en ajoutant $a$ à $y$) autant de fois que possible : $y$ reste positif. Pour la question 7, si $n = ax + by$ est l’écriture privilégiée, alors $g - n = a(b - 1 - x) + b(-1 - y)$ est celle de $g - n$.
correction: |
  > **1. Démarche.** On liste les entiers de la forme $5x + 7y$ avec $x, y \geq 0$ inférieurs à $35$, et on prend le complémentaire.

  Les atteignables jusqu’à $34$ sont : $0, 5, 7, 10, 12, 14, 15, 17, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34$. Les non atteignables sont

  $$
  1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18, 23,
  $$

  soit $12$ entiers, le plus grand étant $23$. (À partir de $24$, on trouve cinq entiers consécutifs atteignables, $24$ à $28$ ; en leur ajoutant des multiples de $5$, on obtient tous les entiers suivants.)

  > **2. Démarche.** Théorème de Bézout, puis multiplication par $n$.

  $a$ et $b$ sont premiers entre eux : d’après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $au + bv = 1$. Alors $n = a(nu) + b(nv)$.

  > **3. Démarche.** On décrit toutes les écritures à partir de l’une d’entre elles grâce au théorème de Gauss, puis on choisit $k$ pour ramener $x$ entre $0$ et $b - 1$ : c’est une division euclidienne.

  **Étape 1 : toutes les écritures de $n$.** Soit $(x_0, y_0)$ une écriture donnée par la question 2. Si $n = ax + by$, alors $ax + by = ax_0 + by_0$, donc

  $$
  a(x - x_0) = b(y_0 - y).
  $$

  $b$ divise $a(x - x_0)$ et est premier avec $a$. D’après le théorème de Gauss, $b$ divise $x - x_0$ : il existe un entier $k$ tel que $x = x_0 + kb$, puis $y = y_0 - ka$.

  Réciproquement, ces couples conviennent : $a(x_0 + kb) + b(y_0 - ka) = ax_0 + by_0 = n$.

  **Étape 2 : existence.** On écrit la division euclidienne $x_0 = bq + r$, avec $0 \leq r \leq b - 1$, et on prend $k = -q$ : on obtient $x = r$ et $y = y_0 + qa$.

  **Étape 3 : unicité.** Si $x = x_0 + kb$ et $x' = x_0 + k'b$ sont tous deux dans $[0\,;\,b - 1]$, alors $|x - x'| = |k - k'|\,b \leq b - 1$. Donc $k = k'$ et les couples sont égaux.

  **Conclusion.** Il existe un unique couple $(x, y)$ tel que $n = ax + by$ et $0 \leq x \leq b - 1$.

  > **4. Démarche.** Un sens est immédiat ; pour l’autre, on part d’une écriture avec $x, y \geq 0$ et on la transforme en l’écriture privilégiée, en vérifiant que $y$ ne fait qu’augmenter.

  Si l’écriture privilégiée a $y \geq 0$, alors $x \geq 0$ et $y \geq 0$ : $n$ est atteignable.

  Réciproquement, si $n = ax + by$ avec $x \geq 0$ et $y \geq 0$, on écrit $x = bq + r$ avec $q \geq 0$ et $0 \leq r \leq b - 1$. Alors $n = ar + b(y + qa)$ est l’écriture privilégiée, et $y + qa \geq 0$.

  > **5. Démarche.** On écrit directement l’écriture privilégiée de $ab - a - b$ et on regarde le signe de $y$.

  $ab - a - b = a(b - 1) + b \times (-1)$, avec $0 \leq b - 1 \leq b - 1$ : c’est l’écriture privilégiée, et $y = -1 < 0$. D’après la question 4, $ab - a - b$ n’est pas atteignable.

  > **6. Démarche.** Par l’absurde : si l’écriture privilégiée avait $y \leq -1$, on majorerait $n$ par $ab - a - b$.

  Soit $n \geq ab - a - b + 1$, d’écriture privilégiée $n = ax + by$. Si l’on avait $y \leq -1$, alors, comme $x \leq b - 1$ :

  $$
  \begin{aligned}
  n &= ax + by \leq a(b - 1) - b \\
  &= ab - a - b,
  \end{aligned}
  $$

  ce qui est faux. Donc $y \geq 0$, et $n$ est atteignable.

  > **7. Démarche.** On écrit l’écriture privilégiée de $g - n$ à partir de celle de $n$, et on compare les signes des coefficients $y$.

  Soit $n = ax + by$ l’écriture privilégiée de $n$. Alors

  $$
  \begin{aligned}
  g - n &= a(b - 1) - b - ax - by \\
  &= a(b - 1 - x) + b(-1 - y),
  \end{aligned}
  $$

  et $0 \leq b - 1 - x \leq b - 1$ : c’est l’écriture privilégiée de $g - n$. Or $y \geq 0$ si et seulement si $-1 - y \leq -1$, c’est-à-dire $-1 - y < 0$. D’après la question 4 : $n$ atteignable $\iff$ $g - n$ non atteignable.

  > **8. Démarche.** Les entiers non atteignables sont tous entre $1$ et $g$ ; dans $\{0, 1, \ldots, g\}$, l’application $n \mapsto g - n$ échange atteignables et non atteignables, qui sont donc en même nombre.

  **Étape 1 : où sont les entiers non atteignables ?** On ne compte que les entiers naturels. D’après la question 6, ceux qui ne sont pas atteignables sont tous dans $\{0, 1, \ldots, g\}$. Cet ensemble a

  $$
  \begin{aligned}
  g + 1 &= ab - a - b + 1 \\
  &= (a - 1)(b - 1)
  \end{aligned}
  $$

  éléments.

  **Étape 2 : autant de chaque sorte.** D’après la question 7, l’application $n \mapsto g - n$ associe à chaque entier atteignable de cet ensemble un entier non atteignable, et réciproquement. Il y en a donc autant de chaque sorte : la moitié.

  **Conclusion.** Il y a $\dfrac{(a - 1)(b - 1)}{2}$ entiers naturels non atteignables.

  *Vérification pour $a = 5$ et $b = 7$ :* $\dfrac{4 \times 6}{2} = 12$ et $g = 35 - 12 = 23$, ce qui correspond à la partie A.

  > **9. Démarche.** $9$ et $20$ sont premiers entre eux ; on applique les questions 5, 6 et 8.

  $\operatorname{PGCD}(9, 20) = 1$. Le plus grand nombre impossible est $9 \times 20 - 9 - 20 = 151$, et il y a $\dfrac{8 \times 19}{2} = 76$ nombres impossibles. Au-delà de $151$ nuggets, tout est possible.

  **À retenir.** Quand $\operatorname{PGCD}(a, b) = 1$, toutes les solutions de $ax + by = n$ s’obtiennent à partir de l’une d’elles en ajoutant $kb$ à $x$ et en retirant $ka$ à $y$ (théorème de Gauss). Imposer $0 \leq x \leq b - 1$ rend l’écriture unique, ce qui permet de raisonner sur le signe de $y$.
---
