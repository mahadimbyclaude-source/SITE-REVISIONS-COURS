---
titre: Une infinité de nombres premiers
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - quantificateurs
  - Factorielle (Terminale, dénombrement)
ordre: 2

enonce: |
  Un entier $p \geq 2$ est **premier** si ses seuls diviseurs positifs sont $1$ et $p$. Pour $n \geq 1$, on note $n! = 1 \times 2 \times \cdots \times n$.

  **Partie A. Un diviseur premier**

  1. Soit $N \geq 2$ un entier, et $d$ le plus petit diviseur de $N$ supérieur ou égal à $2$. Montrer par l’absurde que $d$ est premier. Ainsi, tout entier $N \geq 2$ a au moins un diviseur premier.

  **Partie B. Les nombres premiers ne s’arrêtent jamais**

  2. Écrire avec des quantificateurs la phrase « au-delà de n’importe quel entier naturel, il y a encore un nombre premier ». Écrire sa négation, et la traduire en français.
  3. Soit $n \geq 1$ et $N = n! + 1$. Soit $p$ un diviseur premier de $N$. Montrer par l’absurde que $p > n$. Conclure.
  4. La proposition « il existe un nombre premier $p$ tel que, pour tout entier naturel $n$, $p > n$ » est-elle vraie ?
  5. Le nombre $n! + 1$ est-il premier pour tout $n \geq 1$ ?

  **Partie C. Des trous aussi grands qu’on veut**

  6. Soit $k \geq 1$. Montrer que les $k$ entiers consécutifs $(k + 1)! + 2$, $(k + 1)! + 3$, …, $(k + 1)! + (k + 1)$ ne sont pas premiers.
  7. Écrire ce résultat avec des quantificateurs, puis l’illustrer pour $k = 4$.
  8. Les résultats des parties B et C sont-ils contradictoires ?

indices:
  - |
    Question 1 : si $d$ n’était pas premier, il aurait un diviseur $a$ avec $2 \leq a < d$ ; $a$ diviserait aussi $N$. Question 3 : si $p \leq n$, alors $p$ est l’un des facteurs de $n!$ ; $p$ divise donc $n!$ et $N$, donc leur différence.
  - |
    Question 5 : calcule $4! + 1$. Question 6 : pour $2 \leq j \leq k + 1$, l’entier $j$ divise $(k + 1)!$. Question 7 : $\forall k \geq 1,\ \exists m \in \N$, …

correction: |
  > **1. Démarche.** On suppose le contraire et on trouve un diviseur de $N$ plus petit que $d$.

  **Étape 1 : $d$ existe.** $N$ est un diviseur de lui-même, et $N \geq 2$. Il y a donc au moins un diviseur supérieur ou égal à $2$, et on peut prendre le plus petit.

  **Étape 2 : raisonnement par l’absurde.** On suppose que $d$ n’est pas premier. Il a donc un diviseur $a$ tel que $2 \leq a < d$.

  **Étape 3 : contradiction.** $a$ divise $d$ et $d$ divise $N$, donc $a$ divise $N$. C’est un diviseur de $N$ supérieur ou égal à $2$, et plus petit que $d$. C’est absurde, car $d$ est le plus petit.

  **Conclusion.** $d$ est premier. Tout entier $N \geq 2$ a donc au moins un diviseur premier.

  > **2. Démarche.** On traduit, puis on échange les quantificateurs.

  **Étape 1 : la phrase.**

  $$
  \forall n \in \N,\ \exists p \text{ premier},\ p > n.
  $$

  **Étape 2 : sa négation.** On échange les quantificateurs, et $>$ devient $\leq$ :

  $$
  \exists n \in \N,\ \forall p \text{ premier},\ p \leq n.
  $$

  **Conclusion.** En français, la négation dit : « tous les nombres premiers sont inférieurs ou égaux à un même entier $n$ ». Il n’y en aurait alors qu’un nombre fini.

  > **3. Démarche.** Par l’absurde : si $p \leq n$, alors $p$ divise $1$.

  **Étape 1 : $p$ existe.** $N = n! + 1 \geq 2$, donc $N$ a un diviseur premier $p$ d’après la partie A.

  **Étape 2 : raisonnement par l’absurde.** On suppose que $p \leq n$. Alors $p$ est l’un des facteurs $1$, $2$, …, $n$ du produit $n!$, donc $p$ divise $n!$.

  **Étape 3 : contradiction.** $p$ divise aussi $N$, donc il divise la différence

  $$
  N - n! = (n! + 1) - n! = 1.
  $$

  C’est impossible, car $p \geq 2$. Donc $p > n$.

  **Conclusion.** Pour tout $n \geq 1$, il existe un nombre premier $p > n$. Pour $n = 0$, $p = 2$ convient. La phrase de la question 2 est vraie : il y a une infinité de nombres premiers.

  > **4. Démarche.** L’ordre des quantificateurs a changé : un même $p$ devrait dépasser tous les entiers.

  **Étape 1 : fixer $p$.** Soit $p$ un nombre premier quelconque.

  **Étape 2 : trouver un entier qui pose problème.** On prend $n = p$. L’inégalité $p > n$ devient $p > p$ : elle est fausse.

  **Conclusion.** La proposition est **fausse** : aucun nombre premier n’est plus grand que tous les entiers.

  > **5. Démarche.** On teste les premières valeurs.

  On calcule les premières valeurs.

  - $1! + 1 = 2$ est premier.
  - $2! + 1 = 3$ est premier.
  - $3! + 1 = 7$ est premier.
  - $4! + 1 = 25 = 5^2$ n’est pas premier.

  **Conclusion.** Non : $n = 4$ est un contre-exemple. Le diviseur premier $5$ de $25$ est bien plus grand que $4$, comme le prévoit la question 3.

  > **6. Démarche.** Chacun de ces entiers a un diviseur qui n’est ni $1$ ni lui-même.

  **Étape 1 : un diviseur.** Ces entiers s’écrivent $(k + 1)! + j$, avec $2 \leq j \leq k + 1$. L’entier $j$ est l’un des facteurs de $(k + 1)!$, donc il divise $(k + 1)!$. Il divise aussi $j$. Il divise donc la somme $(k + 1)! + j$.

  **Étape 2 : ce diviseur n’est ni $1$ ni le nombre lui-même.** En effet, $j \geq 2$ et $(k + 1)! + j > j$.

  **Conclusion.** Aucun des $k$ entiers $(k + 1)! + 2$, …, $(k + 1)! + (k + 1)$ n’est premier.

  > **7. Démarche.** On écrit la phrase avec $m = (k + 1)! + 1$.

  **Étape 1 : la phrase.** Pour tout entier $k \geq 1$, il existe un entier naturel $m$ tel que les $k$ entiers $m + 1$, $m + 2$, …, $m + k$ ne sont pas premiers :

  $$
  \forall k \geq 1,\ \exists m \in \N,\ \forall i \in \{1, \ldots, k\},\ m + i \text{ n’est pas premier}.
  $$

  D’après la question 6, $m = (k + 1)! + 1$ convient.

  **Étape 2 : cas $k = 4$.** On a $5! = 120$, donc $m = 121$. Les quatre entiers suivants ne sont pas premiers :

  - $122 = 2 \times 61$ ;
  - $123 = 3 \times 41$ ;
  - $124 = 4 \times 31$ ;
  - $125 = 5 \times 25$.

  **Conclusion.** On obtient bien $4$ entiers consécutifs non premiers, de $122$ à $125$.

  > **8. Démarche.** On compare précisément ce que disent les deux phrases.

  - La partie B dit que, quel que soit l’entier choisi, il y a encore un nombre premier plus loin.
  - La partie C dit qu’il existe des intervalles sans nombre premier aussi longs qu’on veut.

  **Conclusion.** Il n’y a pas de contradiction. Après chaque trou, aussi long soit-il, on trouve encore des nombres premiers. Ils ne s’arrêtent jamais, mais ils peuvent être très éloignés les uns des autres.

  **À retenir.** « Il y a une infinité de » se traduit par $\forall n\ \exists p,\ p > n$. Le raisonnement par l’absurde est souvent le bon outil pour démontrer qu’un objet ne peut pas exister.
---
