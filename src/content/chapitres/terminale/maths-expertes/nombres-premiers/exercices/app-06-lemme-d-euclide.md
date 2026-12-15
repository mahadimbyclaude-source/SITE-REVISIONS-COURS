---
titre: Utiliser le lemme d’Euclide
type: application
notion: Lemme d’Euclide
difficulte: Moyen
ordre: 6

enonce: |
  1. Soit $p$ un nombre premier et $a$ un entier. Montrer que si $p$ divise $a^2$, alors $p$ divise $a$.
  2. Le résultat de la question 1 reste-t-il vrai si on remplace $p$ par $4$ ?
  3. Résoudre dans $\Z$ l’équation $x^2 \equiv 0\;[7]$.
  4. Soit $p$ un nombre premier. Résoudre dans $\Z$ l’équation $x^2 \equiv 1\;[p]$. Comparer avec les solutions de $x^2 \equiv 1\;[8]$.

indices:
  - |
    Le lemme d’Euclide : si un nombre premier divise un produit $ab$, il divise $a$ ou $b$. Ici $a^2 = a \times a$.
  - |
    $x^2 \equiv 1\;[p]$ équivaut à $p \mid (x - 1)(x + 1)$. Pour le modulo $8$, fais un tableau des restes.

correction: |
  > **1. Démarche.** On applique le lemme d’Euclide au produit $a \times a$.

  $p$ est premier et divise $a \times a$, donc il divise $a$ (ou $a$, ce qui revient au même).

  > **2. Démarche.** On cherche un contre-exemple.

  Non : $4$ divise $2^2 = 4$, mais $4$ ne divise pas $2$. Le lemme d’Euclide exige un diviseur premier.

  > **3. Démarche.** On utilise la question 1 avec $p = 7$.

  $x^2 \equiv 0\;[7] \iff 7 \mid x^2 \iff 7 \mid x$ (le sens direct par la question 1, la réciproque car $7 \mid x$ implique $7 \mid x \times x$). Les solutions sont les multiples de $7$ : $x \equiv 0\;[7]$.

  > **4. Démarche.** On factorise $x^2 - 1$, puis on applique le lemme d’Euclide.

  $x^2 \equiv 1\;[p] \iff p \mid x^2 - 1 = (x - 1)(x + 1)$. Comme $p$ est premier, c’est équivalent à $p \mid x - 1$ ou $p \mid x + 1$ (le sens réciproque étant immédiat). Les solutions sont donc

  $$
  x \equiv 1\;[p] \quad \text{ou} \quad x \equiv -1\;[p].
  $$

  (Pour $p = 2$, ces deux classes sont confondues : $x$ impair.)

  Modulo $8$, on fait le tableau des restes :

  | $x \equiv$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $x^2 \equiv$ | $0$ | $1$ | $4$ | $1$ | $0$ | $1$ | $4$ | $1$ |

  Il y a quatre solutions modulo $8$ : $x \equiv 1, 3, 5, 7\;[8]$. On n’a pas seulement $\pm 1$, car $8$ n’est pas premier : par exemple $8$ divise $(3 - 1)(3 + 1) = 8$ sans diviser $2$ ni $4$.

  Conclusion : si $p$ premier divise $a^2$, il divise $a$ ; $x^2 \equiv 0\;[7] \iff x \equiv 0\;[7]$ ; $x^2 \equiv 1\;[p] \iff x \equiv \pm 1\;[p]$, alors que modulo $8$ tous les impairs conviennent.

  **À retenir.** Modulo un nombre premier $p$, un produit est nul si et seulement si l’un des facteurs l’est. C’est faux modulo un nombre composé : $2 \times 4 \equiv 0\;[8]$.
---
