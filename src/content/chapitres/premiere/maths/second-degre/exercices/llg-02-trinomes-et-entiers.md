---
titre: Des trinômes et des nombres entiers
type: llg
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - second-degre
  - Nombres pairs, nombres impairs (Seconde)
ordre: 2
enonce: |
  Les quatre questions portent sur des nombres entiers. On rappelle qu’un nombre rationnel non nul s’écrit $\dfrac{p}{q}$, où $p$ et $q$ sont deux entiers sans diviseur commun autre que $1$ et $-1$, et $q \geq 1$.

  1. Déterminer tous les entiers relatifs $n$ pour lesquels $n^2 + 10n + 37$ est le carré d’un entier.
  2. Déterminer tous les entiers relatifs $n$ pour lesquels $n^2 + n + 1$ est le carré d’un entier.
  3. Soit $a$, $b$ et $c$ trois entiers **impairs**. Montrer que l’équation $ax^2 + bx + c = 0$ n’a aucune solution rationnelle.
  4. En déduire que, si $a$, $b$ et $c$ sont trois entiers impairs, alors $b^2 - 4ac$ n’est jamais le carré d’un entier.
indices:
  - |
    Piste générale : pour 1, la forme canonique fait apparaître une différence de deux carrés, donc un produit de deux entiers. Pour 2, essaie de coincer $n^2 + n + 1$ entre deux carrés consécutifs. Pour 3, raisonne par l’absurde et regarde la parité.
  - |
    Plus précis : pour 1, $m^2 - (n + 5)^2 = 12$ : les deux facteurs ont la même parité (pourquoi ?). Pour 3, remplace $x$ par $\dfrac{p}{q}$, multiplie par $q^2$, puis étudie les cas « $p$ et $q$ impairs » et « un seul des deux est pair ».
correction: |
  > **1. Démarche.** On met le trinôme sous forme canonique pour obtenir une différence de deux carrés, que l’on factorise. Un entier n’a qu’un nombre fini de factorisations : il reste à les passer en revue.

  $n^2 + 10n + 37 = (n + 5)^2 + 12$. On cherche donc les entiers $n$ pour lesquels il existe un entier $m \geq 0$ tel que $m^2 = (n + 5)^2 + 12$, c’est-à-dire

  $$
  \bigl(m - (n + 5)\bigr)\bigl(m + (n + 5)\bigr) = 12.
  $$

  La somme des deux facteurs vaut $2m$, qui est pair : ils ont la même parité. Leur produit est pair, donc ils sont tous les deux pairs. De plus, leur produit est strictement positif et leur somme $2m$ est positive : ils sont strictement positifs. Les seules possibilités sont $2 \times 6$ et $6 \times 2$ :

  $$
  \begin{cases} m - (n + 5) = 2 \\ m + (n + 5) = 6 \end{cases}
  \iff
  \begin{cases} m = 4 \\ n = -3 \end{cases}
  \quad \text{ou} \quad
  \begin{cases} m - (n + 5) = 6 \\ m + (n + 5) = 2 \end{cases}
  \iff
  \begin{cases} m = 4 \\ n = -7 \end{cases}
  $$

  Vérification : $(-3)^2 - 30 + 37 = 16 = 4^2$ et $(-7)^2 - 70 + 37 = 16 = 4^2$.

  Les solutions sont $n = -3$ et $n = -7$.

  > **2. Démarche.** Entre deux carrés d’entiers consécutifs, il n’y a pas d’autre carré. On compare donc $n^2 + n + 1$ à $n^2$ et à $(n + 1)^2$, selon le signe de $n$.

  - **Si $n \geq 1$.** Alors $n^2 < n^2 + n + 1 < n^2 + 2n + 1 = (n + 1)^2$. Le nombre est strictement compris entre deux carrés consécutifs : ce n’est pas un carré.
  - **Si $n \leq -2$.** Alors $n + 1 < 0$, donc $n^2 + n + 1 < n^2$. Et $n^2 + n + 1 - (n + 1)^2 = -n > 0$. Donc $(n + 1)^2 < n^2 + n + 1 < n^2$ : là encore, strictement entre deux carrés consécutifs.
  - **Si $n = 0$ ou $n = -1$.** $n^2 + n + 1 = 1 = 1^2$ : c’est un carré.

  Les solutions sont $n = 0$ et $n = -1$.

  > **3. Démarche.** On raisonne par l’absurde avec une fraction irréductible, et on regarde la parité de l’égalité obtenue : $0$ est pair, il suffit de trouver un membre impair.

  Supposons qu’il existe une solution rationnelle. Elle n’est pas nulle, car $c \neq 0$ ($c$ est impair). On l’écrit $\dfrac{p}{q}$ sous forme irréductible. En multipliant l’équation par $q^2$ :

  $$
  ap^2 + bpq + cq^2 = 0.
  $$

  Les entiers $p$ et $q$ ne sont pas tous les deux pairs, sinon la fraction ne serait pas irréductible. Il reste trois cas.

  - **$p$ et $q$ impairs.** Un produit d’entiers impairs est impair, donc $ap^2$, $bpq$ et $cq^2$ sont impairs. La somme de trois nombres impairs est impaire.
  - **$p$ pair et $q$ impair.** $ap^2$ et $bpq$ sont pairs, $cq^2$ est impair : la somme est impaire.
  - **$p$ impair et $q$ pair.** $ap^2$ est impair, $bpq$ et $cq^2$ sont pairs : la somme est impaire.

  Dans tous les cas, la somme est impaire, donc différente de $0$ : c’est une contradiction. L’équation n’a aucune solution rationnelle.

  > **4. Démarche.** Si le discriminant était le carré d’un entier, les formules du cours donneraient une solution rationnelle.

  Supposons que $b^2 - 4ac = d^2$, avec $d$ entier. Alors le discriminant $\Delta = d^2$ est positif ou nul, et $\dfrac{-b + d}{2a}$ est une solution de $ax^2 + bx + c = 0$. C’est un quotient de deux entiers, donc un nombre rationnel, ce qui contredit la question 3. Donc $b^2 - 4ac$ n’est jamais le carré d’un entier.

  **À retenir.** Avec des entiers, trois idées reviennent sans cesse : factoriser pour n’avoir qu’un nombre fini de cas, encadrer strictement entre deux carrés consécutifs, et comparer les parités des deux membres.
---
