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

  **Étape 1 : lemme d’Euclide.** $p$ est premier et divise le produit $a \times a$. Donc $p$ divise l’un des deux facteurs.

  **Conclusion.** Les deux facteurs sont égaux à $a$, donc $p$ divise $a$.

  > **2. Démarche.** On cherche un contre-exemple.

  **Contre-exemple.** Avec $a = 2$ : $4$ divise $2^2 = 4$, mais $4$ ne divise pas $2$.

  **Conclusion.** Non : le résultat est faux avec $4$, car $4$ n’est pas premier.

  > **3. Démarche.** On utilise la question 1 avec $p = 7$.

  **Sens direct.** Si $x^2 \equiv 0\;[7]$, alors $7 \mid x^2$. Comme $7$ est premier, la question 1 donne $7 \mid x$.

  **Réciproque.** Si $7 \mid x$, alors $7 \mid x \times x = x^2$.

  **Conclusion.** Les solutions sont les multiples de $7$, c’est-à-dire les $x \equiv 0\;[7]$.

  > **4. Démarche.** On factorise $x^2 - 1$, puis on applique le lemme d’Euclide.

  **Étape 1 : factorisation.**

  $$
  \begin{aligned}
  x^2 \equiv 1\;[p] &\iff p \mid x^2 - 1 \\
  &\iff p \mid (x - 1)(x + 1).
  \end{aligned}
  $$

  **Étape 2 : lemme d’Euclide.** $p$ est premier, donc $p \mid x - 1$ ou $p \mid x + 1$. La réciproque est immédiate. Les solutions sont :

  $$
  x \equiv 1\;[p] \ \text{ou}\ x \equiv -1\;[p].
  $$

  Pour $p = 2$, ces deux cas sont le même : $x$ est impair.

  **Étape 3 : comparaison avec $8$.**

  | $x \equiv \dots\;[8]$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $x^2 \equiv \dots\;[8]$ | $0$ | $1$ | $4$ | $1$ | $0$ | $1$ | $4$ | $1$ |

  Il y a quatre solutions modulo $8$ : $x \equiv 1$, $3$, $5$ ou $7\;[8]$.

  **Conclusion.** Modulo un nombre premier, il n’y a que $1$ et $-1$. Modulo $8$, il y a d’autres solutions, car $8$ n’est pas premier : par exemple, $8$ divise $(3 - 1)(3 + 1) = 2 \times 4$ sans diviser ni $2$ ni $4$.

  **À retenir.** Modulo un nombre premier $p$, un produit est nul si et seulement si l’un des facteurs l’est. C’est faux modulo un nombre composé : $2 \times 4 \equiv 0\;[8]$.
---
