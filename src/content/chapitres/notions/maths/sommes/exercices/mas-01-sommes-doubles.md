---
titre: Sommes doubles
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - sommes
ordre: 1

enonce: |
  Soit $n \geq 1$. On range des nombres $a_{i,j}$ dans un tableau de $n$ lignes et $n$ colonnes ($i$ est le numéro de ligne, $j$ celui de colonne). La **somme double**

  $$
  \sum_{i=1}^{n} \sum_{j=1}^{n} a_{i,j} = \sum_{i=1}^{n} \left(\sum_{j=1}^{n} a_{i,j}\right)
  $$

  additionne tous les nombres du tableau : on calcule la somme de chaque ligne, puis on additionne ces résultats. On admet qu’on obtient le même total en sommant d’abord chaque colonne.

  On rappelle que $\displaystyle\sum_{k=1}^{n} k = \frac{n(n + 1)}{2}$ et $\displaystyle\sum_{k=1}^{n} k^2 = \frac{n(n + 1)(2n + 1)}{6}$.

  **Partie A. Tableaux carrés**

  1. Montrer que $\displaystyle\sum_{i=1}^{n} \sum_{j=1}^{n} i\,j = \left(\frac{n(n + 1)}{2}\right)^2$.
  2. Calculer $\displaystyle\sum_{i=1}^{n} \sum_{j=1}^{n} (i + j)$.

  **Partie B. Un tableau triangulaire**

  On pose $T_n = \displaystyle\sum_{i=1}^{n} \sum_{j=1}^{i} j$ : dans la ligne $i$, on n’additionne que les colonnes $j \leq i$.

  3. Calculer $T_n$ en sommant d’abord sur $j$. Montrer que $T_n = \dfrac{n(n + 1)(n + 2)}{6}$.
  4. En sommant d’abord sur $i$ (colonne par colonne), montrer que $T_n = \displaystyle\sum_{j=1}^{n} j\,(n - j + 1)$.
  5. En déduire une nouvelle démonstration de la formule donnant $\displaystyle\sum_{k=1}^{n} k^2$, sans l’utiliser.

  **Partie C. Produits de deux entiers distincts**

  On note $P_n = \displaystyle\sum_{1 \leq i < j \leq n} i\,j$ la somme des produits $i\,j$ pour tous les couples d’entiers tels que $1 \leq i < j \leq n$.

  6. Montrer que $\left(\displaystyle\sum_{k=1}^{n} k\right)^2 = \displaystyle\sum_{k=1}^{n} k^2 + 2P_n$.
  7. En déduire que $P_n = \dfrac{(n - 1)\,n\,(n + 1)(3n + 2)}{24}$. Vérifier pour $n = 3$.

  **Partie D. Le plus petit des deux**

  8. Pour $1 \leq k \leq n$, combien de couples $(i\,;\,j)$ du tableau vérifient $\min(i\,;\,j) = k$ ?
  9. En déduire $\displaystyle\sum_{i=1}^{n} \sum_{j=1}^{n} \min(i\,;\,j)$ en fonction de $n$.

indices:
  - |
    Partie A : dans la somme sur $j$, le facteur $i$ ne dépend pas de $j$ et sort de la somme. Partie B : la colonne $j$ contient des nombres dans les lignes $i = j$, $j + 1$, …, $n$, soit $n - j + 1$ lignes.
  - |
    Partie C : développe le carré d’une somme de $n$ termes : chaque carré $k^2$ apparaît une fois, chaque produit $i\,j$ avec $i \neq j$ apparaît deux fois. Partie D : les couples dont le minimum vaut $k$ forment une « équerre » dans le tableau : la ligne $k$ et la colonne $k$ à partir de la case $(k\,;\,k)$.

correction: |
  > **1. Démarche.** Dans la somme intérieure, $i$ est une constante : on la sort, puis on reconnaît deux fois la somme des entiers.

  $$
  \begin{aligned}
  \sum_{i=1}^{n} \sum_{j=1}^{n} i\,j &= \sum_{i=1}^{n} \left(i \sum_{j=1}^{n} j\right) \\
  &= \frac{n(n + 1)}{2} \sum_{i=1}^{n} i \\
  &= \left(\frac{n(n + 1)}{2}\right)^2.
  \end{aligned}
  $$

  > **2. Démarche.** Même principe, en coupant le terme général en deux.

  Pour $i$ fixé, $\displaystyle\sum_{j=1}^{n} (i + j) = n\,i + \frac{n(n + 1)}{2}$. Puis

  $$
  \begin{aligned}
  & \sum_{i=1}^{n} \left(n\,i + \frac{n(n + 1)}{2}\right) \\
  =\ & n \times \frac{n(n + 1)}{2} + n \times \frac{n(n + 1)}{2} \\
  =\ & n^2(n + 1).
  \end{aligned}
  $$

  > **3. Démarche.** La somme intérieure est la somme des entiers de $1$ à $i$ ; ensuite on utilise les deux formules rappelées.

  $$
  \begin{aligned}
  T_n &= \sum_{i=1}^{n} \frac{i(i + 1)}{2} \\
  &= \frac{1}{2}\left(\sum_{i=1}^{n} i^2 + \sum_{i=1}^{n} i\right) \\
  &= \frac{1}{2}\left(\frac{n(n + 1)(2n + 1)}{6} + \frac{3n(n + 1)}{6}\right) \\
  &= \frac{n(n + 1)(2n + 4)}{12},
  \end{aligned}
  $$

  soit $T_n = \dfrac{n(n + 1)(n + 2)}{6}$.

  > **4. Démarche.** On décrit le même ensemble de cases colonne par colonne : quelles lignes contiennent la colonne $j$ ?

  **Étape 1 : les cases.** Ce sont les couples $(i\,;\,j)$ avec $1 \leq j \leq i \leq n$, et la case $(i\,;\,j)$ contient le nombre $j$.

  **Étape 2 : une colonne.** Pour une colonne $j$ fixée, la ligne $i$ va de $j$ à $n$ : il y a $n - j + 1$ cases, qui contiennent toutes le nombre $j$. Leur somme vaut

  $$
  \sum_{i=j}^{n} j = j\,(n - j + 1).
  $$

  **Étape 3 : toutes les colonnes.** On additionne les totaux des colonnes $1$ à $n$ :

  $$
  \begin{aligned}
  T_n &= \sum_{j=1}^{n} \sum_{i=j}^{n} j \\
  &= \sum_{j=1}^{n} j\,(n - j + 1).
  \end{aligned}
  $$

  > **5. Démarche.** On développe la somme de la question 4 : elle fait apparaître $\sum j^2$, qu’on isole. On calcule $T_n$ sans la formule des carrés : en sommant directement $\dfrac{i(i + 1)}{2}$ par télescopage.

  On a $\dfrac{i(i + 1)}{2} = \dfrac{i(i + 1)(i + 2) - (i - 1)i(i + 1)}{6}$, donc par télescopage $T_n = \dfrac{n(n + 1)(n + 2)}{6}$, sans utiliser la somme des carrés. Puis, avec la question 4 :

  $$
  T_n = (n + 1)\sum_{j=1}^{n} j - \sum_{j=1}^{n} j^2,
  $$

  donc

  $$
  \begin{aligned}
  \sum_{j=1}^{n} j^2 &= \frac{n(n + 1)^2}{2} - \frac{n(n + 1)(n + 2)}{6} \\
  &= \frac{n(n + 1)\big(3(n + 1) - (n + 2)\big)}{6} \\
  &= \frac{n(n + 1)(2n + 1)}{6}.
  \end{aligned}
  $$

  > **6. Démarche.** On développe le carré d’une somme comme un produit de deux sommes : on obtient tous les produits $i\,j$ du tableau carré.

  $\left(\displaystyle\sum_{k=1}^{n} k\right)^2 = \displaystyle\sum_{i=1}^{n} \sum_{j=1}^{n} i\,j$ (question 1). On partage le tableau en trois : la diagonale $i = j$ donne $\displaystyle\sum_{k=1}^{n} k^2$, la partie $i < j$ donne $P_n$, et la partie $i > j$ donne aussi $P_n$ (on échange les rôles de $i$ et $j$). D’où l’égalité.

  > **7. Démarche.** On isole $P_n$ et on factorise par $n(n + 1)$.

  $$
  \begin{aligned}
  P_n &= \frac{1}{2}\left(\frac{n^2(n + 1)^2}{4} - \frac{n(n + 1)(2n + 1)}{6}\right) \\
  &= \frac{n(n + 1)\big(3n(n + 1) - 2(2n + 1)\big)}{24} \\
  &= \frac{n(n + 1)(3n^2 - n - 2)}{24}.
  \end{aligned}
  $$

  Or $3n^2 - n - 2 = (n - 1)(3n + 2)$, d’où la formule. Pour $n = 3$ : $1 \times 2 + 1 \times 3 + 2 \times 3 = 11$, et $\dfrac{2 \times 3 \times 4 \times 11}{24} = 11$.

  > **8. Démarche.** On décrit l’équerre des cases de minimum $k$ : la ligne $k$ à partir de la colonne $k$, et la colonne $k$ à partir de la ligne $k$.

  $\min(i\,;\,j) = k$ signifie que l’un des deux vaut $k$ et que l’autre est au moins $k$. Les couples $(k\,;\,j)$ avec $k \leq j \leq n$ sont $n - k + 1$, les couples $(i\,;\,k)$ avec $k \leq i \leq n$ aussi, et la case $(k\,;\,k)$ est comptée deux fois : il y a $2(n - k) + 1$ couples.

  > **9. Démarche.** On regroupe les cases selon la valeur de leur minimum : chaque valeur $k$ est comptée autant de fois qu’il y a de couples.

  $$
  \begin{aligned}
  & \sum_{i=1}^{n} \sum_{j=1}^{n} \min(i\,;\,j) \\
  =\ & \sum_{k=1}^{n} k\,(2n + 1 - 2k) \\
  =\ & (2n + 1)\frac{n(n + 1)}{2} - \frac{n(n + 1)(2n + 1)}{3} \\
  =\ & \frac{n(n + 1)(2n + 1)}{6}.
  \end{aligned}
  $$

  Pour $n = 2$, le tableau contient $1$, $1$, $1$, $2$, de somme $5$, et la formule donne $\dfrac{2 \times 3 \times 5}{6} = 5$.

  **À retenir.** Une somme double se calcule ligne par ligne ou colonne par colonne : changer d’ordre (et décrire correctement les bornes) donne souvent une deuxième expression, donc une égalité gratuite.
---
