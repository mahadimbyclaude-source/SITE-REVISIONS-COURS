---
titre: Les sommes de deux carrés
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-complexes-algebrique
ordre: 2
enonce: |
  On dit qu’un entier naturel $n$ est **somme de deux carrés** s’il existe deux entiers naturels $a$ et $b$ tels que $n = a^2 + b^2$. Par exemple, $5 = 1^2 + 2^2$ et $13 = 2^2 + 3^2$. Le module va nous servir à fabriquer de telles écritures.

  **Partie A. Le produit de deux sommes de deux carrés**

  1. Soit $z = a + b\mathrm{i}$ et $w = c + d\mathrm{i}$, avec $a$, $b$, $c$, $d$ entiers. En calculant $|zw|^2$ de deux façons, démontrer l’**identité de Lagrange** :
     $$
     \left(a^2 + b^2\right)\left(c^2 + d^2\right) = (ac - bd)^2 + (ad + bc)^2.
     $$
  2. En déduire que le produit de deux sommes de deux carrés est une somme de deux carrés.
  3. En calculant $(1 + 2\mathrm{i})(2 + 3\mathrm{i})$ et $(1 + 2\mathrm{i})(2 - 3\mathrm{i})$, écrire $65$ de deux façons différentes comme somme de deux carrés.
  4. Sachant que $17 = 1^2 + 4^2$, écrire $1\,105 = 5 \times 13 \times 17$ de quatre façons différentes comme somme de deux carrés. On pourra partir des produits de la question 3 et les multiplier par $1 + 4\mathrm{i}$ ou par $1 - 4\mathrm{i}$.

  **Partie B. Des nombres qui ne sont pas sommes de deux carrés**

  5. Montrer que le carré d’un entier est de la forme $4k$ ou $4k + 1$, avec $k$ entier, selon que cet entier est pair ou impair.
  6. En déduire qu’un entier de la forme $4k + 3$ n’est jamais somme de deux carrés. Le nombre $1\,105 \times 3 = 3\,315$ l’est-il ?

  **Partie C. Les triangles rectangles à côtés entiers**

  7. Soit $p$ et $q$ deux entiers tels que $p > q \geq 1$. En calculant $\left|(p + q\mathrm{i})^2\right|$ de deux façons, montrer que
     $$
     \left(p^2 - q^2\right)^2 + (2pq)^2 = \left(p^2 + q^2\right)^2.
     $$
  8. En déduire trois triangles rectangles dont les trois côtés sont des entiers, en prenant $p + q\mathrm{i}$ égal à $2 + \mathrm{i}$, $3 + 2\mathrm{i}$, puis $4 + \mathrm{i}$.
indices:
  - |
    Piste générale : $|zw| = |z|\,|w|$, donc $|zw|^2 = |z|^2|w|^2$, et $|x + y\mathrm{i}|^2 = x^2 + y^2$. Le signe dans une écriture $n = x^2 + y^2$ n’a pas d’importance : $(-7)^2 = 7^2$.
  - |
    Plus précis : $(1 + 2\mathrm{i})(2 + 3\mathrm{i}) = -4 + 7\mathrm{i}$ et $(1 + 2\mathrm{i})(2 - 3\mathrm{i}) = 8 + \mathrm{i}$. Pour la question 6, une somme de deux nombres de la forme $4k$ ou $4k + 1$ est de la forme $4k$, $4k + 1$ ou $4k + 2$.
correction: |
  > **1. Démarche.** $|zw|^2 = |z|^2|w|^2$ d’une part ; d’autre part, on calcule la forme algébrique de $zw$ et on prend le carré de son module.

  $zw = (a + b\mathrm{i})(c + d\mathrm{i}) = (ac - bd) + (ad + bc)\mathrm{i}$, donc $|zw|^2 = (ac - bd)^2 + (ad + bc)^2$.

  Et $|zw|^2 = |z|^2|w|^2 = \left(a^2 + b^2\right)\left(c^2 + d^2\right)$. D’où l’identité.

  > **2. Démarche.** Lecture directe de l’identité : les nombres $ac - bd$ et $ad + bc$ sont entiers.

  Si $m = a^2 + b^2$ et $n = c^2 + d^2$, alors $mn = (ac - bd)^2 + (ad + bc)^2 = |ac - bd|^2 + |ad + bc|^2$, avec $|ac - bd|$ et $|ad + bc|$ entiers naturels : $mn$ est somme de deux carrés.

  > **3. Démarche.** On calcule les deux produits, puis on prend le carré de leur module, qui vaut $5 \times 13$ dans les deux cas.

  $$
  \begin{aligned}
  & (1 + 2\mathrm{i})(2 + 3\mathrm{i}) \\
  =\ & 2 + 3\mathrm{i} + 4\mathrm{i} - 6 \\
  =\ & -4 + 7\mathrm{i},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  & (1 + 2\mathrm{i})(2 - 3\mathrm{i}) \\
  =\ & 2 - 3\mathrm{i} + 4\mathrm{i} + 6 \\
  =\ & 8 + \mathrm{i}.
  \end{aligned}
  $$

  Les deux produits ont pour module au carré $|1 + 2\mathrm{i}|^2 \times |2 \pm 3\mathrm{i}|^2 = 5 \times 13 = 65$. Donc

  $$
  65 = 4^2 + 7^2 = 8^2 + 1^2.
  $$

  > **4. Démarche.** On multiplie chacun des deux produits par $1 + 4\mathrm{i}$, puis par $1 - 4\mathrm{i}$ : les quatre résultats ont pour module au carré $65 \times 17 = 1\,105$.

  On a $1\,105 = 65 \times 17$, et $17 = 1^2 + 4^2 = |1 + 4\mathrm{i}|^2 = |1 - 4\mathrm{i}|^2$.

  **Étape 1 : quatre produits.** On multiplie les deux nombres $-4 + 7\mathrm{i}$ et $8 + \mathrm{i}$, dont le module au carré vaut $65$, par $1 + 4\mathrm{i}$, puis par $1 - 4\mathrm{i}$ :

  $$
  \begin{aligned}
  (-4 + 7\mathrm{i})(1 + 4\mathrm{i}) &= -4 - 16\mathrm{i} + 7\mathrm{i} - 28 \\
  &= -32 - 9\mathrm{i},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  (-4 + 7\mathrm{i})(1 - 4\mathrm{i}) &= -4 + 16\mathrm{i} + 7\mathrm{i} + 28 \\
  &= 24 + 23\mathrm{i},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  (8 + \mathrm{i})(1 + 4\mathrm{i}) &= 8 + 32\mathrm{i} + \mathrm{i} - 4 \\
  &= 4 + 33\mathrm{i},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  (8 + \mathrm{i})(1 - 4\mathrm{i}) &= 8 - 32\mathrm{i} + \mathrm{i} + 4 \\
  &= 12 - 31\mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : lecture des carrés.** Chacun de ces quatre nombres a pour module au carré $65 \times 17 = 1\,105$.

  **Conclusion.** On obtient quatre écritures différentes :

  - $1\,105 = 9^2 + 32^2$ ;
  - $1\,105 = 23^2 + 24^2$ ;
  - $1\,105 = 4^2 + 33^2$ ;
  - $1\,105 = 12^2 + 31^2$.

  *Vérification de la première :* $81 + 1\,024 = 1\,105$.

  *Remarque :* on peut vérifier qu’il n’y en a pas d’autre.

  > **5. Démarche.** On écrit l’entier sous la forme $2m$ ou $2m + 1$ et on développe.

  Si $a = 2m$, alors $a^2 = 4m^2$, de la forme $4k$. Si $a = 2m + 1$, alors $a^2 = 4m^2 + 4m + 1 = 4\left(m^2 + m\right) + 1$, de la forme $4k + 1$.

  > **6. Démarche.** On liste les formes possibles d’une somme de deux carrés, puis on raisonne par l’absurde.

  **Étape 1 : formes possibles d’une somme de deux carrés.** D’après la question 5, un carré est de la forme $4k$ ou $4k + 1$. Donc $a^2 + b^2$ est de la forme $4K$, $4K + 1$ ou $4K + 2$.

  **Étape 2 : raisonnement par l’absurde.** On suppose que $n = 4k + 3$ est une somme de deux carrés. Alors $4k + 3 = 4K + r$, avec $r \in \{0\,;\,1\,;\,2\}$, donc

  $$
  4(k - K) = r - 3.
  $$

  Or $r - 3 \in \{-3\,;\,-2\,;\,-1\}$ : ce n’est pas un multiple de $4$. C’est impossible.

  **Étape 3 : application.** $3\,315 = 4 \times 828 + 3$, donc $3\,315$ n’est pas une somme de deux carrés.

  **Conclusion.** Aucun entier de la forme $4k + 3$ n’est une somme de deux carrés. En particulier, $3\,315 = 3 \times 1\,105$ n’en est pas une, alors que $1\,105$ en est une.

  > **7. Démarche.** $|z^2| = |z|^2$ ; on calcule d’un côté la forme algébrique de $(p + q\mathrm{i})^2$, de l’autre $|p + q\mathrm{i}|^2$.

  $(p + q\mathrm{i})^2 = p^2 - q^2 + 2pq\,\mathrm{i}$, donc $\left|(p + q\mathrm{i})^2\right|^2 = \left(p^2 - q^2\right)^2 + (2pq)^2$. Et $\left|(p + q\mathrm{i})^2\right|^2 = \left(|p + q\mathrm{i}|^2\right)^2 = \left(p^2 + q^2\right)^2$.

  > **8. Démarche.** On calcule les trois carrés et on applique la réciproque du théorème de Pythagore.

  $(2 + \mathrm{i})^2 = 3 + 4\mathrm{i}$, $(3 + 2\mathrm{i})^2 = 5 + 12\mathrm{i}$ et $(4 + \mathrm{i})^2 = 15 + 8\mathrm{i}$. D’après la question 7 :

  $$
  3^2 + 4^2 = 5^2,
  $$

  $$
  5^2 + 12^2 = 13^2,
  $$

  $$
  8^2 + 15^2 = 17^2.
  $$

  Par la réciproque du théorème de Pythagore, les triangles de côtés $(3, 4, 5)$, $(5, 12, 13)$ et $(8, 15, 17)$ sont rectangles.

  **À retenir.** Le module est multiplicatif : $|zw| = |z|\,|w|$. Avec $|x + y\mathrm{i}|^2 = x^2 + y^2$, cela transforme des produits de nombres complexes en identités entre sommes de carrés d’entiers.
---
