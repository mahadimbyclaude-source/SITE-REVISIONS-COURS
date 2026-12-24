---
titre: Tous les triangles rectangles à côtés entiers
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - nombres-premiers
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 1
enonce: |
  Un **triplet pythagoricien** est un triplet $(x, y, z)$ d’entiers naturels non nuls tels que $x^2 + y^2 = z^2$. Il est dit **primitif** si $\operatorname{PGCD}(x, y) = 1$. Par exemple, $(3, 4, 5)$ est primitif, mais $(6, 8, 10)$ ne l’est pas.

  Le but est de trouver **tous** les triplets primitifs. Dans les parties A et B, $(x, y, z)$ est un triplet pythagoricien primitif.

  **Partie A. Premières propriétés**

  1. Montrer que $x$, $y$ et $z$ sont premiers entre eux deux à deux. On pourra considérer un nombre premier $p$ qui diviserait deux d’entre eux.
  2. En étudiant les carrés modulo $4$, montrer que $x$ et $y$ ne sont pas tous les deux impairs, puis que l’un est pair et l’autre impair. Dans la suite, on suppose $y$ pair ; alors $x$ et $z$ sont impairs.

  **Partie B. La paramétrisation**

  3. Justifier que $z - x$ et $z + x$ sont pairs. On pose $z - x = 2u$ et $z + x = 2v$. Montrer que $\left(\dfrac{y}{2}\right)^2 = uv$ et que $\operatorname{PGCD}(u, v) = 1$.
  4. En utilisant la décomposition en produit de facteurs premiers, montrer que si le produit de deux entiers naturels premiers entre eux est un carré, alors chacun d’eux est un carré.
  5. En déduire qu’il existe deux entiers $p > q \geq 1$, premiers entre eux et de parités différentes, tels que
     $$
     x = p^2 - q^2, \qquad y = 2pq, \qquad z = p^2 + q^2.
     $$
  6. Réciproquement, vérifier que pour de tels $p$ et $q$, $\left(p^2 - q^2, 2pq, p^2 + q^2\right)$ est un triplet pythagoricien. (On admet qu’il est primitif.)

  **Partie C. Applications**

  7. Dresser la liste de tous les triplets primitifs avec $z \leq 50$ (en écrivant le plus petit des deux côtés en premier).
  8. Montrer que, pour tout triplet primitif, $3$ divise $xy$, $4$ divise $y$, et $5$ divise $xyz$. En déduire que $60$ divise $xyz$.
indices:
  - |
    Piste générale : si $p$ divise $x$ et $z$, il divise $z^2 - x^2 = y^2$, donc $y$ (car $p$ est premier). Un carré est congru à $0$ ou $1$ modulo $4$. Pour la question 4, dans la décomposition d’un carré, tous les exposants sont pairs ; et un nombre premier ne peut pas diviser à la fois $u$ et $v$.
  - |
    Plus précis : $u = q^2$ et $v = p^2$, donc $x = v - u$, $z = u + v$ et $y^2 = 4uv$. Pour la question 8, utilise les carrés modulo $3$ (ce sont $0$ et $1$) et modulo $5$ (ce sont $0$, $1$ et $4$), ainsi que $y = 2pq$ avec $p$ ou $q$ pair.
correction: |
  > **1. Démarche.** Par l’absurde, avec un nombre premier $p$ divisant deux des trois nombres : la relation $x^2 + y^2 = z^2$ montre qu’il divise le carré du troisième, donc le troisième.

  On raisonne par l’absurde : on suppose que deux des trois nombres ont un diviseur premier commun $p$. On rappelle qu’un nombre premier qui divise un carré divise le nombre lui-même.

  **Étape 1 : $p$ divise $x$ et $y$.** C’est impossible, car $\operatorname{PGCD}(x, y) = 1$.

  **Étape 2 : $p$ divise $x$ et $z$.** Alors $p$ divise $z^2 - x^2 = y^2$, donc $p$ divise $y$. Il divise donc $x$ et $y$ : c’est impossible.

  **Étape 3 : $p$ divise $y$ et $z$.** De même, $p$ divise $z^2 - y^2 = x^2$, donc $p$ divise $x$ et $y$ : c’est impossible.

  **Conclusion.** Deux quelconques des trois nombres n’ont aucun diviseur premier commun : ils sont premiers entre eux.

  > **2. Démarche.** On regarde $x^2 + y^2 = z^2$ modulo $4$ ; puis on exclut le cas « tous deux pairs » avec la primitivité.

  **Étape 1 : les carrés modulo $4$.** Un nombre pair a un carré congru à $0$ modulo $4$, un nombre impair a un carré congru à $1$ modulo $4$.

  **Étape 2 : $x$ et $y$ ne sont pas tous les deux impairs.** Sinon $z^2 \equiv 1 + 1 \equiv 2\;[4]$, ce qui est impossible pour un carré.

  **Étape 3 : $x$ et $y$ ne sont pas tous les deux pairs.** Sinon $2$ diviserait $x$ et $y$, qui sont premiers entre eux.

  **Étape 4 : parité de $z$.** L’un des nombres $x$, $y$ est donc pair et l’autre impair. Avec $y$ pair et $x$ impair, $z^2 = x^2 + y^2$ est la somme d’un nombre impair et d’un nombre pair : il est impair, donc $z$ aussi.

  **Conclusion.** L’un des nombres $x$ et $y$ est pair, l’autre est impair, et $z$ est impair.

  > **3. Démarche.** $x$ et $z$ sont impairs ; on factorise $y^2 = z^2 - x^2$, puis on montre qu’un diviseur commun de $u$ et $v$ divise $x$ et $z$.

  **Étape 1 : $u$ et $v$ sont entiers.** $x$ et $z$ sont impairs, donc $z - x$ et $z + x$ sont pairs. Les nombres $u = \dfrac{z - x}{2}$ et $v = \dfrac{z + x}{2}$ sont entiers.

  **Étape 2 : produit $uv$.**

  $$
  \begin{aligned}
  y^2 &= z^2 - x^2 \\
  &= (z - x)(z + x) \\
  &= 2u \times 2v \\
  &= 4uv.
  \end{aligned}
  $$

  Comme $y$ est pair, $\dfrac{y}{2}$ est entier et $\left(\dfrac{y}{2}\right)^2 = uv$.

  **Étape 3 : $u$ et $v$ sont premiers entre eux.** Soit $d$ un diviseur commun de $u$ et $v$. Il divise $v - u = x$ et $u + v = z$. Or $\operatorname{PGCD}(x, z) = 1$ d’après la question 1, donc $d = 1$ ou $d = -1$.

  **Conclusion.** $uv = \left(\dfrac{y}{2}\right)^2$ et $\operatorname{PGCD}(u, v) = 1$.

  > **4. Démarche.** On décompose $u$ et $v$ en facteurs premiers ; comme ils n’ont aucun facteur premier commun, les exposants de $uv$ sont ceux de $u$ ou ceux de $v$.

  Soit $u$ et $v$ premiers entre eux tels que $uv = m^2$. Si l’un des deux vaut $1$, le résultat est évident.

  **Étape 1 : exposants dans $m^2$.** Les exposants de la décomposition de $m^2$ en facteurs premiers sont les doubles de ceux de $m$ : ils sont tous pairs.

  **Étape 2 : exposants dans $u$.** Soit $p$ un nombre premier qui divise $u$. Comme $\operatorname{PGCD}(u, v) = 1$, $p$ ne divise pas $v$. L’exposant de $p$ dans $uv$ est donc égal à son exposant dans $u$. Il est pair, d’après l’étape 1.

  **Étape 3 : conclusion pour $u$.** Tous les exposants de la décomposition de $u$ sont pairs, donc $u$ est un carré.

  **Conclusion.** Le même raisonnement s’applique à $v$ : $u$ et $v$ sont tous les deux des carrés d’entiers.

  > **5. Démarche.** On applique la question 4 à $u$ et $v$, puis on exprime $x$, $y$, $z$ ; il reste à vérifier les conditions sur $p$ et $q$.

  **Étape 1 : $u$ et $v$ sont des carrés.** $u$ et $v$ sont des entiers naturels non nuls ($z > x$ car $y \neq 0$), premiers entre eux, de produit $\left(\frac{y}{2}\right)^2$ : ce sont des carrés, $u = q^2$ et $v = p^2$, avec $p, q \geq 1$. Alors

  $$
  x = v - u = p^2 - q^2,
  $$

  $$
  z = u + v = p^2 + q^2.
  $$

  De plus $y^2 = 4uv = (2pq)^2$, donc $y = 2pq$.

  **Étape 2 : propriétés de $p$ et de $q$.** $x > 0$ donne $p > q$. Un diviseur commun de $p$ et $q$ divise $u$ et $v$, donc $\operatorname{PGCD}(p, q) = 1$. Si $p$ et $q$ étaient de même parité, $x = p^2 - q^2$ serait pair, ce qui est faux : ils sont de parités différentes.

  > **6. Démarche.** On développe.

  $$
  \begin{aligned}
  & \left(p^2 - q^2\right)^2 + (2pq)^2 \\
  =\ & p^4 - 2p^2q^2 + q^4 + 4p^2q^2 \\
  =\ & p^4 + 2p^2q^2 + q^4 \\
  =\ & \left(p^2 + q^2\right)^2.
  \end{aligned}
  $$

  > **7. Démarche.** On parcourt les couples $(p, q)$ avec $p > q \geq 1$, premiers entre eux, de parités différentes et tels que $p^2 + q^2 \leq 50$.

  **Étape 1 : les couples qui conviennent.**

  | $(p, q)$ | $(2, 1)$ | $(3, 2)$ | $(4, 1)$ | $(4, 3)$ | $(5, 2)$ | $(6, 1)$ | $(5, 4)$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | triplet | $(3, 4, 5)$ | $(5, 12, 13)$ | $(8, 15, 17)$ | $(7, 24, 25)$ | $(20, 21, 29)$ | $(12, 35, 37)$ | $(9, 40, 41)$ |

  **Étape 2 : les couples exclus.** Les autres couples tels que $p^2 + q^2 \leq 50$ sont exclus : $(3, 1)$, $(5, 1)$, $(5, 3)$ et $(7, 1)$ sont formés de deux nombres impairs ; $(4, 2)$, $(6, 2)$ et $(6, 3)$ ne sont pas premiers entre eux. Il y a $7$ triplets primitifs avec $z \leq 50$.

  > **8. Démarche.** On raisonne modulo $3$ et modulo $5$ avec les carrés, et on utilise $y = 2pq$ pour le facteur $4$ ; enfin $3$, $4$, $5$ sont premiers entre eux deux à deux.

  **Étape 1 : divisibilité par $3$, par $4$ et par $5$.**

  - **Modulo 3.** Les carrés sont congrus à $0$ ou $1$. Si ni $x$ ni $y$ n’étaient multiples de $3$, on aurait $z^2 \equiv 1 + 1 = 2\;[3]$ : impossible. Donc $3$ divise $x$ ou $y$, donc $xy$.
  - **Facteur 4.** $y = 2pq$, et l’un des deux nombres $p$, $q$ est pair : $4$ divise $y$.
  - **Modulo 5.** Les carrés sont congrus à $0$, $1$ ou $4$. Si aucun des trois n’était multiple de $5$, $x^2 + y^2$ serait congru à $1 + 1 = 2$, $1 + 4 = 5 \equiv 0$ ou $4 + 4 = 8 \equiv 3$ ; le cas $0$ est exclu car $z^2 \not\equiv 0$, et $2$, $3$ ne sont pas des carrés modulo $5$. Donc $5$ divise $xyz$.

  **Conclusion.** $3$, $4$ et $5$ divisent $xyz$ et sont premiers entre eux deux à deux, donc $3 \times 4 \times 5 = 60$ divise $xyz$. Par exemple, $3 \times 4 \times 5 = 60$ et $5 \times 12 \times 13 = 780 = 60 \times 13$.

  **À retenir.** Si un produit de deux entiers premiers entre eux est un carré, chacun est un carré : c’est une conséquence de l’unicité de la décomposition en facteurs premiers. Les carrés modulo $3$, $4$, $5$ (ou $8$) permettent d’éliminer rapidement de nombreux cas.
---
