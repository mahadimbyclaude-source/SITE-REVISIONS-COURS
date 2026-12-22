---
titre: Trois nombres sous contrainte
type: llg
difficulte: Très difficile
duree_estimee: 40
chapitres_mobilises:
  - variations-courbes
  - second-degre
ordre: 1
enonce: |
  Soit $x$, $y$ et $z$ trois réels tels que

  $$
  \begin{cases} x + y + z = 6 \\ xy + yz + zx = 9 \end{cases}
  $$

  1. Montrer que $x$, $y$ et $z$ appartiennent tous les trois à l’intervalle $\interff{0}{4}$.
  2. Déterminer l’ensemble des valeurs que peut prendre le produit $xyz$.
  3. Déterminer tous les triplets $(x\,;\,y\,;\,z)$ pour lesquels ce produit est maximal.
  4. La somme des longueurs des douze arêtes d’une boîte (un pavé droit) vaut $24$ cm, et l’aire totale de ses six faces vaut $18$ cm². Quel est le plus grand volume possible ? Existe-t-il un plus petit volume possible ?
indices:
  - |
    Piste générale : fixe $z$ et exprime $x + y$ et $xy$ en fonction de $z$. À quelle condition existe-t-il deux réels dont on connaît la somme et le produit ?
  - |
    Plus précis : $xy = 9 - z(x + y) = (z - 3)^2$. Écris que le discriminant de $X^2 - (6 - z)X + (z - 3)^2$ est positif ou nul. Pour 2, $xyz$ devient une fonction de $z$ seulement, à étudier sur $\interff{0}{4}$.
correction: |
  > **1. Démarche.** On fixe $z$ : on connaît alors la somme et le produit de $x$ et $y$, qui sont donc les racines d’un trinôme. Son discriminant doit être positif ou nul, ce qui donne une condition sur $z$.

  On a $x + y = 6 - z$ et

  $$
  xy = 9 - z(x + y) = 9 - z(6 - z) = z^2 - 6z + 9 = (z - 3)^2.
  $$

  Les réels $x$ et $y$ sont donc les racines du trinôme $X^2 - (6 - z)X + (z - 3)^2$. Son discriminant est positif ou nul :

  $$
  \begin{aligned}
  \Delta &= (6 - z)^2 - 4(z - 3)^2 \\
  &= \bigl(6 - z - 2(z - 3)\bigr)\bigl(6 - z + 2(z - 3)\bigr) \\
  &= (12 - 3z)\,z = 3z(4 - z).
  \end{aligned}
  $$

  Ce trinôme en $z$ est positif ou nul exactement entre ses racines $0$ et $4$ : donc $z \in \interff{0}{4}$. Les trois nombres jouent le même rôle dans les deux équations, donc $x$ et $y$ appartiennent aussi à $\interff{0}{4}$.

  > **2. Démarche.** Le produit ne dépend plus que de $z$ : on étudie une fonction de degré 3 sur $\interff{0}{4}$. Attention, il faut deux choses : montrer que le produit reste dans un intervalle, puis que toutes les valeurs de cet intervalle sont atteintes.

  $xyz = z(z - 3)^2$. On pose $\varphi(t) = t(t - 3)^2 = t^3 - 6t^2 + 9t$ sur $\interff{0}{4}$. Alors

  $$
  \varphi'(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3).
  $$

  Donc $\varphi$ est croissante sur $\interff{0}{1}$, décroissante sur $\interff{1}{3}$ et croissante sur $\interff{3}{4}$, avec

  $$
  \varphi(0) = 0, \quad \varphi(1) = 4, \quad \varphi(3) = 0, \quad \varphi(4) = 4.
  $$

  Le produit $xyz$ est donc toujours compris entre $0$ et $4$.

  **Réciproquement**, soit $p \in \interff{0}{4}$. Sur $\interff{0}{1}$, $\varphi$ est strictement croissante et passe de $0$ à $4$ : il existe $t \in \interff{0}{1}$ tel que $\varphi(t) = p$. On prend $z = t$. Comme $t \in \interff{0}{4}$, le discriminant calculé à la question 1 est positif ou nul : il existe deux réels $x$ et $y$ de somme $6 - t$ et de produit $(t - 3)^2$. Le triplet $(x\,;\,y\,;\,z)$ vérifie les deux équations, et son produit vaut $p$.

  L’ensemble des valeurs possibles de $xyz$ est l’intervalle $\interff{0}{4}$.

  > **3. Démarche.** On résout $\varphi(t) = 4$ : c’est une condition que $x$, $y$ et $z$ vérifient tous les trois.

  Le tableau de variations montre que, sur $\interff{0}{4}$, $\varphi(t) = 4$ seulement pour $t = 1$ et $t = 4$. Si $xyz = 4$, alors $\varphi(z) = 4$, et de même $\varphi(x) = \varphi(y) = 4$ puisque les trois nombres jouent le même rôle. Chacun vaut donc $1$ ou $4$ ; comme leur somme vaut $6$, il y a deux $1$ et un $4$.

  Vérification : $1 + 1 + 4 = 6$, $1 \times 1 + 1 \times 4 + 4 \times 1 = 9$ et $1 \times 1 \times 4 = 4$.

  Les triplets cherchés sont $(1\,;\,1\,;\,4)$, $(1\,;\,4\,;\,1)$ et $(4\,;\,1\,;\,1)$.

  > **4. Démarche.** On traduit les deux données par des équations sur les dimensions de la boîte : on retrouve le système de l’énoncé, avec en plus des nombres strictement positifs.

  Soit $x$, $y$ et $z$ les dimensions en centimètres. Il y a quatre arêtes de chaque longueur et deux faces de chaque sorte :

  $$
  \begin{cases} 4(x + y + z) = 24 \\ 2(xy + yz + zx) = 18 \end{cases}
  \iff
  \begin{cases} x + y + z = 6 \\ xy + yz + zx = 9 \end{cases}
  $$

  Le volume $xyz$ vaut donc au plus $4$ cm³, et cette valeur est atteinte par la boîte de dimensions $1$ cm, $1$ cm et $4$ cm.

  Il n’y a pas de plus petit volume. Le volume est strictement positif, car les dimensions le sont. Et tout $p \in \interoo{0}{4}$ est le volume d’une boîte : le triplet construit à la question 2 est formé de réels positifs ou nuls (question 1), de produit non nul, donc strictement positifs. Le volume peut ainsi être aussi proche de $0$ que l’on veut, sans jamais l’atteindre.

  **À retenir.** Deux réels de somme $S$ et de produit $P$ existent si et seulement si $S^2 - 4P \geq 0$ : c’est l’outil pour passer de trois inconnues à une seule. Et pour déterminer un ensemble de valeurs, il faut toujours deux parties : toutes les valeurs sont dans l’intervalle, et tout nombre de l’intervalle est atteint.
---
