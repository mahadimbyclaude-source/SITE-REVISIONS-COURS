---
titre: Prouver des impossibilités avec les congruences
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - divisibilite-congruences
ordre: 2

enonce: |
  1. Montrer que, pour tout entier $n$, $n^2 + n + 1$ n’est jamais divisible par $5$.
  2. Montrer que l’équation $x^2 - 3y^2 = 2$ n’a pas de solution en entiers relatifs.
  3. Montrer que, pour tout entier relatif $a$, $a^3 - a$ est divisible par $6$.
  4. Dresser la liste des restes possibles d’un carré dans la division par $8$.
  5. En déduire qu’un entier naturel congru à $7$ modulo $8$ ne peut pas s’écrire comme la somme de trois carrés d’entiers. Donner deux exemples d’entiers concernés.

indices:
  - |
    Dans chaque cas, raisonne modulo un entier bien choisi et dresse un tableau de congruences selon le reste de l’inconnue.
  - |
    Pour la question 2, regarde l’équation modulo $3$ : le terme $3y^2$ disparaît. Pour la question 3, factorise $a^3 - a = (a - 1)a(a + 1)$.
  - |
    Pour la question 5, on additionne trois restes choisis parmi ceux de la question 4 : peut-on obtenir $7$ modulo $8$ ?

correction: |
  > **1. Démarche.** On dresse le tableau de $n^2 + n + 1$ modulo $5$ selon le reste de $n$.

  | $n \equiv \dots\;[5]$ | $0$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- | --- |
  | $n^2 + n + 1 \equiv \dots\;[5]$ | $1$ | $3$ | $2$ | $3$ | $1$ |

  Par exemple, pour $n \equiv 2$ : $4 + 2 + 1 = 7 \equiv 2$. Le reste n’est jamais $0$ : $n^2 + n + 1$ n’est jamais divisible par $5$.

  > **2. Démarche.** On raisonne par l’absurde et on lit l’équation modulo $3$.

  Si $x^2 - 3y^2 = 2$, alors $x^2 \equiv 2\;[3]$. Or un carré est congru à $0$ ou $1$ modulo $3$ ($0^2 = 0$, $1^2 = 1$, $2^2 = 4 \equiv 1$). C’est impossible : l’équation n’a pas de solution entière.

  > **3. Démarche.** On factorise : $a^3 - a$ est le produit de trois entiers consécutifs. On montre qu’il est divisible par $2$ et par $3$, puis on en déduit la divisibilité par $6$.

  $a^3 - a = (a - 1)a(a + 1)$. Parmi deux entiers consécutifs, l’un est pair, donc $2 \mid a^3 - a$. Parmi trois entiers consécutifs, l’un est multiple de $3$ (même raisonnement par cas que pour $n(n+1)(n+2)$), donc $3 \mid a^3 - a$.

  Écrivons $a^3 - a = 3k$. Comme $3k$ est pair, $k$ est pair (sinon $k = 2m + 1$ et $3k = 6m + 3$ serait impair). Donc $k = 2m$ et $a^3 - a = 6m$ : $6 \mid a^3 - a$.

  > **4. Démarche.** Tableau de $x^2$ modulo $8$ ; comme $(8 - x)^2 \equiv x^2\;[8]$, il suffit de calculer pour $x$ de $0$ à $4$.

  $0^2 = 0$, $1^2 = 1$, $2^2 = 4$, $3^2 = 9 \equiv 1$, $4^2 = 16 \equiv 0$, puis $5^2 \equiv 1$, $6^2 \equiv 4$, $7^2 \equiv 1$. Un carré est congru à $0$, $1$ ou $4$ modulo $8$.

  > **5. Démarche.** On liste toutes les sommes de trois restes pris dans $\{0, 1, 4\}$ et on vérifie qu’aucune ne vaut $7$ modulo $8$.

  Les sommes possibles (à l’ordre près) sont $0 + 0 + 0 = 0$, $0 + 0 + 1 = 1$, $0 + 0 + 4 = 4$, $0 + 1 + 1 = 2$, $0 + 1 + 4 = 5$, $0 + 4 + 4 = 8 \equiv 0$, $1 + 1 + 1 = 3$, $1 + 1 + 4 = 6$, $1 + 4 + 4 = 9 \equiv 1$, $4 + 4 + 4 = 12 \equiv 4$.

  Les restes obtenus sont $0, 1, 2, 3, 4, 5, 6$, jamais $7$. Donc un entier congru à $7$ modulo $8$ n’est pas somme de trois carrés : par exemple $7$ et $15$.

  Conclusion : $n^2 + n + 1$ n’est jamais multiple de $5$, $x^2 - 3y^2 = 2$ n’a pas de solution entière, $6 \mid a^3 - a$ pour tout $a$, et les entiers de la forme $8k + 7$ ne sont pas sommes de trois carrés.

  **À retenir.** Pour prouver qu’une équation n’a pas de solution entière, on la lit modulo un entier bien choisi (souvent un coefficient de l’équation, ou $4$ et $8$ pour les carrés) : si un des membres ne peut pas prendre la valeur imposée, c’est impossible.
---
