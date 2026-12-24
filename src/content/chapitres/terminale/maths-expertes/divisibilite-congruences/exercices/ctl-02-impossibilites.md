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

  **Étape 1 : tableau.** Par exemple, pour $n \equiv 2\;[5]$, $4 + 2 + 1 = 7 \equiv 2\;[5]$.

  | $n \equiv \dots\;[5]$ | $0$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- | --- |
  | $n^2 + n + 1 \equiv \dots\;[5]$ | $1$ | $3$ | $2$ | $3$ | $1$ |

  **Étape 2 : lecture.** Le reste $0$ n’apparaît jamais.

  **Conclusion.** Pour tout entier $n$, $n^2 + n + 1$ n’est pas divisible par $5$.

  > **2. Démarche.** On raisonne par l’absurde et on lit l’équation modulo $3$.

  **Étape 1 : supposition.** On suppose qu’il existe des entiers $x$ et $y$ tels que $x^2 - 3y^2 = 2$. Comme $3y^2 \equiv 0\;[3]$, on a $x^2 \equiv 2\;[3]$.

  **Étape 2 : carrés modulo $3$.**

  | $x \equiv \dots\;[3]$ | $0$ | $1$ | $2$ |
  | --- | --- | --- | --- |
  | $x^2 \equiv \dots\;[3]$ | $0$ | $1$ | $1$ |

  Un carré n’est jamais congru à $2$ modulo $3$ : c’est une contradiction.

  **Conclusion.** L’équation $x^2 - 3y^2 = 2$ n’a pas de solution en entiers relatifs.

  > **3. Démarche.** On factorise : $a^3 - a$ est le produit de trois entiers consécutifs. On montre qu’il est divisible par $2$ et par $3$, puis on en déduit la divisibilité par $6$.

  **Étape 1 : factorisation.** $a^3 - a = a\left(a^2 - 1\right) = (a - 1)a(a + 1)$ : c’est le produit de trois entiers consécutifs.

  **Étape 2 : divisibilité par $2$ et par $3$.** Parmi deux entiers consécutifs, l’un est pair, donc $2 \mid a^3 - a$. Parmi trois entiers consécutifs, l’un est un multiple de $3$, donc $3 \mid a^3 - a$.

  **Étape 3 : divisibilité par $6$.** On écrit $a^3 - a = 3k$. Si $k$ était impair, $k = 2m + 1$ et $3k = 6m + 3$ serait impair, ce qui est faux. Donc $k = 2m$, et $a^3 - a = 6m$.

  **Conclusion.** Pour tout entier relatif $a$, $6 \mid a^3 - a$.

  > **4. Démarche.** Tableau de $x^2$ modulo $8$ ; comme $(8 - x)^2 \equiv x^2\;[8]$, il suffit de calculer pour $x$ de $0$ à $4$.

  $$
  \begin{array}{|c|cccccccc|}
  \hline
  x\;[8] & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 \\
  \hline
  x^2\;[8] & 0 & 1 & 4 & 1 & 0 & 1 & 4 & 1 \\
  \hline
  \end{array}
  $$

  Par exemple, $3^2 = 9 \equiv 1$, $4^2 = 16 \equiv 0$ et $6^2 = 36 \equiv 4\;[8]$.

  **Conclusion.** Un carré est congru à $0$, $1$ ou $4$ modulo $8$.

  > **5. Démarche.** On liste toutes les sommes de trois restes pris dans $\{0, 1, 4\}$ et on vérifie qu’aucune ne vaut $7$ modulo $8$.

  **Étape 1 : sommes possibles.** On ajoute trois restes pris parmi $0$, $1$ et $4$ (l’ordre ne compte pas) :

  | Trois restes | Somme modulo $8$ |
  | --- | --- |
  | $0 + 0 + 0$ | $0$ |
  | $0 + 0 + 1$ | $1$ |
  | $0 + 0 + 4$ | $4$ |
  | $0 + 1 + 1$ | $2$ |
  | $0 + 1 + 4$ | $5$ |
  | $0 + 4 + 4$ | $8 \equiv 0$ |
  | $1 + 1 + 1$ | $3$ |
  | $1 + 1 + 4$ | $6$ |
  | $1 + 4 + 4$ | $9 \equiv 1$ |
  | $4 + 4 + 4$ | $12 \equiv 4$ |

  **Étape 2 : lecture.** On obtient $0$, $1$, $2$, $3$, $4$, $5$ et $6$, mais jamais $7$.

  **Conclusion.** Un entier naturel congru à $7$ modulo $8$ n’est pas la somme de trois carrés d’entiers. Par exemple : $7$ et $15$.

  **À retenir.** Pour prouver qu’une équation n’a pas de solution entière, on la lit modulo un entier bien choisi (souvent un coefficient de l’équation, ou $4$ et $8$ pour les carrés) : si un des membres ne peut pas prendre la valeur imposée, c’est impossible.
---
