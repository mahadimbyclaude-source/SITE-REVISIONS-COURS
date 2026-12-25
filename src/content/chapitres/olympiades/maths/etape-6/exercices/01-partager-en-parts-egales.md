---
titre: Partager en parts égales
type: olympiade
theme: Arithmétique
difficulte: Très difficile
duree_estimee: 60
ordre: 1
enonce: |
  On écrit les entiers de $1$ à $n$ sur des cartons. On veut les répartir en plusieurs paquets **de même somme**, en utilisant tous les cartons. Par exemple, pour $n = 3$, les paquets $\{1\,;\,2\}$ et $\{3\}$ conviennent.

  1. Trouver un partage en deux paquets pour $n = 4$ et pour $n = 7$. Montrer que c’est impossible pour $n = 5$ et pour $n = 6$.
  2. Montrer que, si le partage en deux paquets est possible, alors le reste de $n$ dans la division par $4$ est $0$ ou $3$.
  3. Montrer que quatre entiers consécutifs peuvent toujours être partagés en deux paquets de même somme. En déduire que la condition de la question 2 est suffisante.
  4. On veut deux paquets de même somme **et** contenant le même nombre de cartons. Pour quelles valeurs de $n$ est-ce possible ?
  5. On veut maintenant **trois** paquets de même somme. Pour quelles valeurs de $n$ est-ce possible ?
  6. Que peut-on dire pour $n = 2\,027$, avec deux paquets ? avec trois paquets ?
indices:
  - |
    Piste générale : la somme de tous les cartons vaut $\dfrac{n(n + 1)}{2}$. Pour deux paquets, elle doit être paire ; pour trois paquets, elle doit être un multiple de $3$.
  - |
    Plus précis : parmi $a$, $a + 1$, $a + 2$ et $a + 3$, associe le plus petit et le plus grand. Pour trois paquets, trouve des partages pour $n = 5$, $6$, $8$ et $9$, puis cherche comment ajouter six cartons consécutifs d’un coup.
correction: |
  > **1. Démarche.** On calcule la somme totale. Chaque paquet doit en contenir la moitié.

  - $n = 4$ : la somme est $10$. On prend $\{1\,;\,4\}$ et $\{2\,;\,3\}$.
  - $n = 7$ : la somme est $28$. On prend $\{7\,;\,6\,;\,1\}$ et $\{2\,;\,3\,;\,4\,;\,5\}$, de somme $14$.
  - $n = 5$ : la somme est $15$, impaire. Elle ne peut pas être le double d’un entier.
  - $n = 6$ : la somme est $21$, impaire aussi.

  **Conclusion.** Le partage est possible pour $4$ et $7$, impossible pour $5$ et $6$.

  > **2. Démarche.** La somme $\dfrac{n(n + 1)}{2}$ doit être paire. On étudie les quatre restes possibles de $n$ dans la division par $4$.

  **Étape 1 : traduire.** $\dfrac{n(n + 1)}{2}$ est pair quand $n(n + 1)$ est un multiple de $4$.

  **Étape 2 : utiliser la parité.** Parmi $n$ et $n + 1$, un seul est pair. L’autre est impair et n’apporte aucun facteur $2$. Il faut donc que celui qui est pair soit un multiple de $4$.

  - Si $n$ est un multiple de $4$, son reste est $0$.
  - Si $n + 1$ est un multiple de $4$, le reste de $n$ est $3$.

  **Conclusion.** Le reste de $n$ dans la division par $4$ est $0$ ou $3$.

  > **3. Démarche.** On équilibre les entiers quatre par quatre. Les premiers cartons servent de point de départ.

  **Étape 1 : quatre entiers consécutifs.** On a $a + (a + 3) = 2a + 3$ et $(a + 1) + (a + 2) = 2a + 3$. Les paquets $\{a\,;\,a + 3\}$ et $\{a + 1\,;\,a + 2\}$ ont la même somme.

  **Étape 2 : si le reste est $0$.** On découpe les cartons en groupes de quatre entiers consécutifs. Dans chaque groupe, on met une paire dans chaque paquet. Les deux paquets restent équilibrés.

  **Étape 3 : si le reste est $3$.** On commence par $\{1\,;\,2\}$ et $\{3\}$, qui sont équilibrés. Les cartons qui restent, à partir de $4$, forment des groupes de quatre entiers consécutifs. On les partage comme à l’étape 2.

  **Conclusion.** Le partage en deux paquets est possible **si et seulement si** le reste de $n$ dans la division par $4$ est $0$ ou $3$.

  > **4. Démarche.** Il faut en plus que le nombre de cartons soit pair. On regarde si cela suffit.

  **Étape 1 : une condition nécessaire.** Deux paquets de même taille imposent que $n$ soit pair. Avec la question 2, il ne reste que le cas où $n$ est un multiple de $4$.

  **Étape 2 : cela suffit.** Dans l’étape 2 de la question 3, chaque groupe de quatre donne **deux** cartons à chaque paquet. Les paquets ont donc aussi la même taille.

  **Conclusion.** C’est possible si et seulement si $n$ est un multiple de $4$.

  > **5. Démarche.** On cherche d’abord les valeurs interdites. On donne ensuite quelques partages de départ, puis une façon d’ajouter six cartons.

  **Étape 1 : une condition nécessaire.** La somme $\dfrac{n(n + 1)}{2}$ doit être un multiple de $3$. Comme $3$ est premier, il doit diviser $n$ ou $n + 1$. Le reste de $n$ dans la division par $3$ est donc $0$ ou $2$.

  **Étape 2 : les petites valeurs.** Pour $n = 2$, la somme est $3$ : chaque paquet devrait valoir $1$, mais le carton $2$ est trop grand. Pour $n = 3$, chaque paquet devrait valoir $2$, mais le carton $3$ est trop grand. C’est impossible.

  **Étape 3 : quatre partages de départ.**

  - $n = 5$ : $\{5\}$, $\{1\,;\,4\}$, $\{2\,;\,3\}$ ;
  - $n = 6$ : $\{1\,;\,6\}$, $\{2\,;\,5\}$, $\{3\,;\,4\}$ ;
  - $n = 8$ : $\{8\,;\,4\}$, $\{7\,;\,5\}$, $\{1\,;\,2\,;\,3\,;\,6\}$ ;
  - $n = 9$ : $\{9\,;\,6\}$, $\{8\,;\,7\}$, $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$.

  **Étape 4 : ajouter six cartons.** Six entiers consécutifs, de $a$ à $a + 5$, se rangent en trois paires de même somme $2a + 5$ : $a$ avec $a + 5$, $a + 1$ avec $a + 4$, et $a + 2$ avec $a + 3$. On donne une paire à chaque paquet. Un partage pour $n$ donne donc un partage pour $n + 6$.

  **Étape 5 : toutes les valeurs sont atteintes.** En partant de $5$, $6$, $8$ et $9$ et en avançant de $6$ en $6$, on obtient tous les entiers supérieurs ou égaux à $5$ dont le reste dans la division par $3$ est $0$ ou $2$.

  **Conclusion.** Le partage en trois paquets est possible si et seulement si $n \geq 5$ et si le reste de $n$ dans la division par $3$ est $0$ ou $2$.

  > **6. Démarche.** On calcule les restes de $2\,027$.

  - $2\,027 = 4 \times 506 + 3$ : le reste est $3$, donc deux paquets sont possibles.
  - $2\,027 = 3 \times 675 + 2$ : le reste est $2$, donc trois paquets sont possibles.

  **Conclusion.** Pour $n = 2\,027$, les deux partages existent.

  **À retenir.** Un problème « pour quelles valeurs de $n$ ? » se résout en deux temps : une condition **nécessaire** (souvent un calcul de reste), puis une **construction** qui prouve qu’elle suffit. La construction part de petits cas et avance par blocs.
---
