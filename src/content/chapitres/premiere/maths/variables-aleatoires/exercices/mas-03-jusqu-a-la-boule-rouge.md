---
titre: Jusqu’à la boule rouge
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - variables-aleatoires
  - probabilites-conditionnelles
  - suites
ordre: 3
enonce: |
  Une urne contient $N$ boules indiscernables au toucher, avec $N \geq 3$. On tire les boules une par une, **sans remise**, jusqu’à obtenir une boule rouge. On admet que, pour tout entier $n \geq 1$ :

  $$
  1 + 2 + \cdots + n = \frac{n(n + 1)}{2}
  \qquad\text{et}\qquad
  1^2 + 2^2 + \cdots + n^2 = \frac{n(n + 1)(2n + 1)}{6}.
  $$

  **Partie A. Une seule boule rouge**

  L’urne contient $1$ boule rouge et $N - 1$ boules blanches. On note $X$ le rang de la boule rouge.

  1. Dans cette question, $N = 4$. Construire un arbre et donner la loi de $X$.
  2. Retour au cas général.
     1. Montrer que $P(X = 3) = \dfrac{1}{N}$.
     2. Plus généralement, montrer que $P(X = k) = \dfrac{1}{N}$ pour tout entier $k$ compris entre $1$ et $N$.
  3. Calculer $E(X)$, puis montrer que $V(X) = \dfrac{N^2 - 1}{12}$. Vérifier avec $N = 6$ : que reconnaît-on ?

  **Partie B. Deux boules rouges**

  L’urne contient maintenant $2$ boules rouges et $N - 2$ boules blanches. On note $Y$ le rang de la **première** boule rouge tirée ; $Y$ prend les valeurs $1$, $2$, …, $N - 1$.

  4. Dans cette question, $N = 4$. Donner la loi de $Y$ et calculer $E(Y)$.
  5. Retour au cas général. Soit $k$ un entier compris entre $1$ et $N - 1$.
     1. Montrer que la probabilité que les $k - 1$ premières boules tirées soient blanches vaut $\dfrac{(N - k)(N - k + 1)}{N(N - 1)}$.
     2. En déduire que $P(Y = k) = \dfrac{2(N - k)}{N(N - 1)}$.
     3. Vérifier que la somme de ces probabilités vaut bien $1$.
  6. Montrer que $\displaystyle\sum_{k=1}^{N-1} k(N - k) = \frac{(N - 1)N(N + 1)}{6}$, puis que $E(Y) = \dfrac{N + 1}{3}$.
  7. Interprétation. Dans chacune des deux parties, calculer le nombre moyen de boules blanches tirées avant la première boule rouge, et le comparer au nombre total de boules blanches. Que remarque-t-on ?
indices:
  - |
    Piste générale : pour avoir $X = k$, il faut tirer $k - 1$ boules blanches puis la rouge. Sur le chemin de l’arbre, multiplie les probabilités conditionnelles : à chaque tirage, il reste une boule de moins dans l’urne. Dans le produit obtenu, beaucoup de facteurs se simplifient « en cascade ».
  - |
    Plus précis : pour 5.a, le produit vaut $\dfrac{N - 2}{N} \times \dfrac{N - 3}{N - 1} \times \cdots \times \dfrac{N - k}{N - k + 2}$ ; les facteurs $N - 2$, …, $N - k + 2$ apparaissent en haut et en bas. Pour 6, écris $k(N - k) = Nk - k^2$ et utilise les deux sommes de l’énoncé avec $n = N - 1$.
correction: |
  > **1. Démarche.** On construit l’arbre des tirages successifs, en notant à chaque étape la composition de l’urne.

  Au premier tirage, il y a $1$ rouge sur $4$ boules ; s’il est blanc, il reste $1$ rouge sur $3$ boules, etc.

  - $P(X = 1) = \dfrac{1}{4}$ ;
  - $P(X = 2) = \dfrac{3}{4} \times \dfrac{1}{3} = \dfrac{1}{4}$ ;
  - $P(X = 3) = \dfrac{3}{4} \times \dfrac{2}{3} \times \dfrac{1}{2} = \dfrac{1}{4}$ ;
  - $P(X = 4) = \dfrac{3}{4} \times \dfrac{2}{3} \times \dfrac{1}{2} \times 1 = \dfrac{1}{4}$.

  $X$ suit la loi uniforme sur $\{1, 2, 3, 4\}$ : chaque rang a la même probabilité.

  > **2.a. Démarche.** $X = 3$ signifie : blanche, puis blanche, puis rouge. On multiplie les probabilités le long de ce chemin.

  $$
  P(X = 3) = \frac{N - 1}{N} \times \frac{N - 2}{N - 1} \times \frac{1}{N - 2} = \frac{1}{N}.
  $$

  > **2.b. Démarche.** Même chemin avec $k - 1$ boules blanches : chaque numérateur se simplifie avec le dénominateur suivant.

  $$
  P(X = k) = \frac{N - 1}{N} \times \frac{N - 2}{N - 1} \times \cdots \times \frac{N - k + 1}{N - k + 2} \times \frac{1}{N - k + 1} = \frac{1}{N}.
  $$

  Tous les facteurs se simplifient, sauf le premier dénominateur $N$. La loi de $X$ est la loi uniforme sur $\{1, \ldots, N\}$.

  > **3. Démarche.** On calcule $E(X)$ et $E(X^2)$ avec les sommes de l’énoncé ($n = N$), puis on applique la formule de König-Huygens.

  $$
  E(X) = \frac{1 + 2 + \cdots + N}{N} = \frac{N + 1}{2},
  \qquad
  E(X^2) = \frac{1^2 + 2^2 + \cdots + N^2}{N} = \frac{(N + 1)(2N + 1)}{6}.
  $$

  $$
  V(X) = \frac{(N + 1)(2N + 1)}{6} - \frac{(N + 1)^2}{4} = \frac{(N + 1)\bigl(2(2N + 1) - 3(N + 1)\bigr)}{12} = \frac{(N + 1)(N - 1)}{12} = \frac{N^2 - 1}{12}.
  $$

  Pour $N = 6$ : $E(X) = \dfrac{7}{2}$ et $V(X) = \dfrac{35}{12}$. On reconnaît l’espérance et la variance d’un dé équilibré, ce qui est logique puisque $X$ suit la loi uniforme sur $\{1, \ldots, 6\}$.

  > **4. Démarche.** Même arbre, mais l’urne contient $2$ rouges et $2$ blanches au départ.

  - $P(Y = 1) = \dfrac{2}{4} = \dfrac{1}{2}$ ;
  - $P(Y = 2) = \dfrac{2}{4} \times \dfrac{2}{3} = \dfrac{1}{3}$ ;
  - $P(Y = 3) = \dfrac{2}{4} \times \dfrac{1}{3} \times \dfrac{2}{2} = \dfrac{1}{6}$.

  $E(Y) = \dfrac{1}{2} + \dfrac{2}{3} + \dfrac{3}{6} = \dfrac{3 + 4 + 3}{6} = \dfrac{5}{3}$.

  > **5.a. Démarche.** On multiplie les probabilités de tirer une blanche à chaque étape. Il y a $k - 1$ facteurs, et ceux du milieu se simplifient en cascade.

  Au $i$-ième tirage, s’il n’y a eu que des blanches, il reste $N - i + 1$ boules dont $N - i - 1$ blanches. La probabilité cherchée est

  $$
  \frac{N - 2}{N} \times \frac{N - 3}{N - 1} \times \frac{N - 4}{N - 2} \times \cdots \times \frac{N - k}{N - k + 2}.
  $$

  Les numérateurs vont de $N - 2$ à $N - k$, les dénominateurs de $N$ à $N - k + 2$. Les facteurs communs, de $N - k + 2$ à $N - 2$, se simplifient. Il reste en haut les deux plus petits numérateurs, $(N - k + 1)(N - k)$, et en bas les deux plus grands dénominateurs, $N(N - 1)$ :

  $$
  \frac{(N - k)(N - k + 1)}{N(N - 1)}.
  $$

  Cette formule est encore vraie pour $k = 1$ (aucun tirage : probabilité $\dfrac{(N - 1)N}{N(N - 1)} = 1$) et pour $k = 2$ (probabilité $\dfrac{N - 2}{N} = \dfrac{(N - 2)(N - 1)}{N(N - 1)}$).

  > **5.b. Démarche.** Après $k - 1$ blanches, il reste $N - k + 1$ boules dont les $2$ rouges ; on multiplie par la probabilité de tirer alors une rouge.

  $$
  P(Y = k) = \frac{(N - k)(N - k + 1)}{N(N - 1)} \times \frac{2}{N - k + 1} = \frac{2(N - k)}{N(N - 1)}.
  $$

  Pour $N = 4$, on retrouve $\dfrac{6}{12}$, $\dfrac{4}{12}$ et $\dfrac{2}{12}$.

  > **5.c. Démarche.** Quand $k$ va de $1$ à $N - 1$, le nombre $N - k$ prend toutes les valeurs de $N - 1$ à $1$.

  $$
  \sum_{k=1}^{N-1} P(Y = k) = \frac{2}{N(N - 1)} \bigl((N - 1) + (N - 2) + \cdots + 1\bigr) = \frac{2}{N(N - 1)} \times \frac{(N - 1)N}{2} = 1.
  $$

  > **6. Démarche.** On sépare la somme en $N \sum k - \sum k^2$, avec les formules de l’énoncé pour $n = N - 1$, puis on factorise par $(N - 1)N$.

  $$
  \sum_{k=1}^{N-1} k(N - k) = N \times \frac{(N - 1)N}{2} - \frac{(N - 1)N(2N - 1)}{6} = \frac{(N - 1)N\bigl(3N - (2N - 1)\bigr)}{6} = \frac{(N - 1)N(N + 1)}{6}.
  $$

  $$
  E(Y) = \sum_{k=1}^{N-1} k \times \frac{2(N - k)}{N(N - 1)} = \frac{2}{N(N - 1)} \times \frac{(N - 1)N(N + 1)}{6} = \frac{N + 1}{3}.
  $$

  Pour $N = 4$, on retrouve $\dfrac{5}{3}$.

  > **7. Démarche.** Le nombre de boules blanches tirées avant la première rouge est $X - 1$ (ou $Y - 1$) ; son espérance s’obtient avec la propriété $E(aX + b) = aE(X) + b$.

  - Partie A : $E(X - 1) = \dfrac{N + 1}{2} - 1 = \dfrac{N - 1}{2}$, pour $N - 1$ boules blanches : en moyenne, on tire **la moitié** des blanches avant la rouge.
  - Partie B : $E(Y - 1) = \dfrac{N + 1}{3} - 1 = \dfrac{N - 2}{3}$, pour $N - 2$ boules blanches : en moyenne, on tire **le tiers** des blanches avant la première rouge.

  Tout se passe comme si, en moyenne, les boules rouges partageaient la file des boules blanches en paquets égaux : deux paquets avec une rouge, trois paquets avec deux rouges.

  **À retenir.** Dans un tirage sans remise, la probabilité d’un chemin est un produit de fractions dont les dénominateurs diminuent de $1$ à chaque tirage : ces produits se simplifient souvent « en cascade ». Pour vérifier une loi trouvée en fonction de $N$, on contrôle que la somme des probabilités vaut $1$ et on teste une petite valeur de $N$ avec un arbre.
---
