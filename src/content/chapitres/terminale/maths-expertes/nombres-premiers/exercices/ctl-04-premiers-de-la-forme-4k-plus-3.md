---
titre: Une infinité de nombres premiers de la forme 4k plus 3
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-premiers
  - divisibilite-congruences
ordre: 4

enonce: |
  **Partie A. Préliminaires.**

  1. Montrer que tout nombre premier impair est congru à $1$ ou à $3$ modulo $4$. Donner trois nombres premiers de chaque sorte.
  2. Montrer que le produit de deux entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$. En déduire, par récurrence, que tout produit d’un nombre fini d’entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$.
  3. En déduire que tout entier naturel congru à $3$ modulo $4$ admet au moins un diviseur premier congru à $3$ modulo $4$.

  **Partie B. Le théorème.**

  On suppose, par l’absurde, qu’il n’existe qu’un nombre fini de nombres premiers congrus à $3$ modulo $4$ ; on les note $p_1, p_2, \dots, p_k$. On pose $N = 4p_1 p_2 \cdots p_k - 1$.

  4. Montrer que $N \equiv 3\;[4]$.
  5. Aboutir à une contradiction et conclure.
  6. Illustration : calculer $N = 4 \times 3 \times 7 \times 11 - 1$ et le décomposer en facteurs premiers, sachant que l’un d’eux est $13$. Quel diviseur premier congru à $3$ modulo $4$ obtient-on ?

  **Partie C. Une tentative qui échoue.**

  7. On voudrait adapter la démonstration aux nombres premiers congrus à $1$ modulo $4$, avec $M = 4p_1 \cdots p_k + 1$. Calculer $M$ pour la seule valeur $p_1 = 5$, le décomposer, et expliquer pourquoi l’argument de la partie B ne fonctionne plus.

indices:
  - |
    Un entier impair est congru à $1$ ou $3$ modulo $4$. Pour la question 3, raisonne par l’absurde sur la décomposition : si tous les facteurs premiers étaient congrus à $1$, que vaudrait le produit modulo $4$ ?
  - |
    Le nombre $N$ est impair, donc tous ses facteurs premiers sont impairs. D’après la question 3, l’un d’eux est un $p_i$ ; il divise alors $4p_1 \cdots p_k - N$.
  - |
    Dans la partie C, un produit de deux nombres congrus à $3$ modulo $4$ est congru à $1$ : $3 \times 3 = 9$.

correction: |
  **Partie A.**

  > **1. Démarche.** On regarde les restes possibles modulo $4$ d’un nombre impair.

  Le reste modulo $4$ est $0$, $1$, $2$ ou $3$. Un nombre premier impair $p$ n’est pas pair, donc son reste n’est ni $0$ ni $2$ : $p \equiv 1$ ou $p \equiv 3\;[4]$. Exemples : $5, 13, 17$ sont congrus à $1$ ; $3, 7, 11$ sont congrus à $3$.

  > **2. Démarche.** Produit de congruences, puis récurrence sur le nombre de facteurs.

  Si $a \equiv 1$ et $b \equiv 1\;[4]$, alors $ab \equiv 1 \times 1 = 1\;[4]$.

  Montrons par récurrence sur $r \geq 1$ la propriété : « tout produit de $r$ entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$ ». Elle est vraie pour $r = 1$. Si elle est vraie au rang $r$, un produit de $r + 1$ tels entiers s’écrit $P \times a_{r+1}$ avec $P \equiv 1$ (hypothèse de récurrence) et $a_{r+1} \equiv 1$ : par le cas de deux facteurs, il est congru à $1$. La propriété est héréditaire, donc vraie pour tout $r \geq 1$.

  > **3. Démarche.** On décompose l’entier et on raisonne par l’absurde sur ses facteurs premiers.

  Soit $N \equiv 3\;[4]$. Il est impair (et $N \geq 3$), donc tous ses facteurs premiers sont impairs, congrus à $1$ ou $3$ modulo $4$. Si tous étaient congrus à $1$, leur produit $N$ (avec répétitions) serait congru à $1$ modulo $4$ d’après la question 2 : contradiction. Donc $N$ a un facteur premier congru à $3$ modulo $4$.

  **Partie B.**

  > **4. Démarche.** Calcul modulo $4$.

  $4p_1 \cdots p_k \equiv 0\;[4]$, donc $N \equiv -1 \equiv 3\;[4]$.

  > **5. Démarche.** On applique la question 3 à $N$ ; le facteur premier obtenu est l’un des $p_i$, qui divise alors $1$.

  D’après la question 3, $N$ a un diviseur premier $q \equiv 3\;[4]$. Par hypothèse, $q$ est l’un des $p_i$. Alors $q$ divise $4p_1 \cdots p_k$ et $N$, donc leur différence $4p_1 \cdots p_k - N = 1$ : c’est impossible.

  L’hypothèse est donc fausse : il existe une infinité de nombres premiers congrus à $3$ modulo $4$.

  > **6. Démarche.** Calcul, puis lecture des restes modulo $4$.

  $N = 4 \times 231 - 1 = 923 = 13 \times 71$. On a $13 \equiv 1\;[4]$ et $71 = 4 \times 17 + 3 \equiv 3\;[4]$. Le nombre $71$ est premier ($\sqrt{71} < 9$ et il n’est divisible ni par $2$, $3$, $5$, ni $7$). On obtient le nombre premier $71$, congru à $3$ modulo $4$ et différent de $3$, $7$, $11$, comme le prévoit la démonstration.

  > **7. Démarche.** On calcule l’exemple et on cherche l’étape du raisonnement qui ne s’adapte pas.

  $M = 4 \times 5 + 1 = 21 = 3 \times 7$. Les deux facteurs premiers sont congrus à $3$ modulo $4$ : $M$ est congru à $1$ modulo $4$ sans avoir de facteur premier congru à $1$. En effet, $3 \times 3 \equiv 1\;[4]$ : un produit de facteurs congrus à $3$ peut être congru à $1$. L’analogue de la question 3 est faux, et on ne peut pas conclure qu’un $p_i$ divise $M$.

  Conclusion : il existe une infinité de nombres premiers de la forme $4k + 3$ ; la même méthode ne prouve pas directement le résultat pour la forme $4k + 1$ (qui est vrai, mais demande un autre argument).

  **À retenir.** La démonstration d’Euclide s’adapte en fabriquant un nombre $N$ qui n’est divisible par aucun des nombres premiers supposés en nombre fini, tout en ayant forcément un facteur premier du type voulu. C’est ce second point qui doit être justifié avec soin, ici par un calcul modulo $4$.
---
