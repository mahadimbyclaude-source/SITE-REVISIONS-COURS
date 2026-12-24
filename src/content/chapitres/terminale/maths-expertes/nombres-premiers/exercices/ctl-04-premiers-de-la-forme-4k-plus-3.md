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

  **Étape 1 : restes possibles.** Le reste de $p$ dans la division par $4$ est $0$, $1$, $2$ ou $3$. S’il était $0$ ou $2$, $p$ serait pair, ce qui est exclu.

  **Conclusion.** $p \equiv 1$ ou $p \equiv 3\;[4]$.

  *Exemples :* $5$, $13$ et $17$ sont congrus à $1$ modulo $4$ ; $3$, $7$ et $11$ sont congrus à $3$ modulo $4$.

  > **2. Démarche.** Produit de congruences, puis récurrence sur le nombre de facteurs.

  **Étape 1 : deux facteurs.** Si $a \equiv 1\;[4]$ et $b \equiv 1\;[4]$, alors $ab \equiv 1 \times 1 \equiv 1\;[4]$.

  **Étape 2 : propriété à démontrer.** Pour $r \geq 1$, on note $\mathcal{P}(r)$ : « tout produit de $r$ entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$ ».

  **Étape 3 : initialisation.** Pour $r = 1$, il n’y a qu’un facteur, congru à $1$ : $\mathcal{P}(1)$ est vraie.

  **Étape 4 : hérédité.** On suppose $\mathcal{P}(r)$ vraie. Un produit de $r + 1$ tels entiers s’écrit $P \times a_{r+1}$, où $P$ est un produit de $r$ facteurs. Par hypothèse de récurrence, $P \equiv 1\;[4]$, et $a_{r+1} \equiv 1\;[4]$. D’après l’étape 1, leur produit est congru à $1$ : $\mathcal{P}(r + 1)$ est vraie.

  **Conclusion.** Par récurrence, tout produit d’un nombre fini d’entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$.

  > **3. Démarche.** On décompose l’entier et on raisonne par l’absurde sur ses facteurs premiers.

  Soit $N$ un entier naturel tel que $N \equiv 3\;[4]$.

  **Étape 1 : facteurs premiers de $N$.** $N$ est impair et $N \geq 3$. Tous ses facteurs premiers sont donc impairs. D’après la question 1, ils sont congrus à $1$ ou à $3$ modulo $4$.

  **Étape 2 : raisonnement par l’absurde.** Si tous étaient congrus à $1$, leur produit $N$ serait congru à $1$ modulo $4$ d’après la question 2. Or $N \equiv 3\;[4]$ : c’est une contradiction.

  **Conclusion.** $N$ a au moins un diviseur premier congru à $3$ modulo $4$.

  **Partie B.**

  > **4. Démarche.** Calcul modulo $4$.

  $4p_1 p_2 \cdots p_k$ est un multiple de $4$, donc :

  $$
  N \equiv 0 - 1 \equiv -1 \equiv 3\;[4].
  $$

  > **5. Démarche.** On applique la question 3 à $N$ ; le facteur premier obtenu est l’un des $p_i$, qui divise alors $1$.

  **Étape 1 : un diviseur premier de $N$.** $N \equiv 3\;[4]$. D’après la question 3, $N$ a un diviseur premier $q$ tel que $q \equiv 3\;[4]$. Par hypothèse, $q$ est l’un des nombres $p_1$, …, $p_k$.

  **Étape 2 : contradiction.** $q$ divise $4p_1 \cdots p_k$ et $N$, donc il divise leur différence :

  $$
  4p_1 \cdots p_k - N = 1.
  $$

  Un nombre premier ne peut pas diviser $1$ : c’est une contradiction.

  **Conclusion.** L’hypothèse est fausse : il existe une infinité de nombres premiers congrus à $3$ modulo $4$.

  > **6. Démarche.** Calcul, puis lecture des restes modulo $4$.

  **Étape 1 : calcul.** $3 \times 7 \times 11 = 231$, donc $N = 4 \times 231 - 1 = 923$.

  **Étape 2 : décomposition.** $923 = 13 \times 71$. De plus, $71$ est premier : $\sqrt{71} < 9$, et $71$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$.

  **Étape 3 : restes modulo $4$.** $13 = 4 \times 3 + 1 \equiv 1\;[4]$ et $71 = 4 \times 17 + 3 \equiv 3\;[4]$.

  **Conclusion.** On obtient le nombre premier $71$, congru à $3$ modulo $4$. Il est différent de $3$, $7$ et $11$, comme le prévoit la démonstration.

  > **7. Démarche.** On calcule l’exemple et on cherche l’étape du raisonnement qui ne s’adapte pas.

  **Étape 1 : calcul.** $M = 4 \times 5 + 1 = 21 = 3 \times 7$.

  **Étape 2 : restes modulo $4$.** $21 \equiv 1\;[4]$, mais ses deux facteurs premiers, $3$ et $7$, sont congrus à $3$ modulo $4$.

  **Étape 3 : ce qui échoue.** $3 \times 3 = 9 \equiv 1\;[4]$ : un produit de facteurs congrus à $3$ peut être congru à $1$. L’analogue de la question 3 est donc faux : $M$ n’a pas forcément de diviseur premier congru à $1$ modulo $4$. On ne peut pas dire qu’un $p_i$ divise $M$, et il n’y a pas de contradiction.

  **Conclusion.** La méthode de la partie B ne s’applique pas aux nombres premiers congrus à $1$ modulo $4$. Le résultat est vrai dans ce cas aussi, mais il demande un autre argument.

  **À retenir.** La démonstration d’Euclide s’adapte en fabriquant un nombre $N$ qui n’est divisible par aucun des nombres premiers supposés en nombre fini, tout en ayant forcément un facteur premier du type voulu. C’est ce second point qui doit être justifié avec soin, ici par un calcul modulo $4$.
---
