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

  L’entier $N$ est un diviseur de lui-même supérieur ou égal à $2$, donc $d$ existe. Supposons que $d$ n’est pas premier : il a un diviseur $a$ avec $2 \leq a < d$. Comme $a$ divise $d$ et $d$ divise $N$, $a$ divise $N$. C’est un diviseur de $N$ supérieur ou égal à $2$ et plus petit que $d$ : c’est absurde. Donc $d$ est premier.

  > **2. Démarche.** On traduit, puis on échange les quantificateurs.

  $\forall n \in \N,\ \exists p \text{ premier},\ p > n$. Négation : $\exists n \in \N,\ \forall p \text{ premier},\ p \leq n$, c’est-à-dire « tous les nombres premiers sont inférieurs à un même entier $n$ » : il n’y en aurait qu’un nombre fini.

  > **3. Démarche.** Par l’absurde : si $p \leq n$, alors $p$ divise $1$.

  $N \geq 2$, donc $N$ a un diviseur premier $p$ (partie A). Supposons $p \leq n$ : $p$ est l’un des facteurs $1$, $2$, …, $n$, donc $p$ divise $n!$. Comme $p$ divise aussi $N = n! + 1$, il divise $N - n! = 1$, ce qui est impossible car $p \geq 2$. Donc $p > n$.

  Ainsi, pour tout $n \geq 1$, il existe un nombre premier $p > n$ ; pour $n = 0$, $p = 2$ convient. La phrase de la question 2 est vraie : il y a une infinité de nombres premiers.

  > **4. Démarche.** L’ordre des quantificateurs a changé : un même $p$ devrait dépasser tous les entiers.

  Fausse : pour tout nombre premier $p$, l’entier $n = p$ ne vérifie pas $p > n$.

  > **5. Démarche.** On teste les premières valeurs.

  Non : $1! + 1 = 2$, $2! + 1 = 3$ et $3! + 1 = 7$ sont premiers, mais $4! + 1 = 25 = 5^2$ ne l’est pas. (Son diviseur premier $5$ est bien plus grand que $4$, comme prévu par la question 3.)

  > **6. Démarche.** Chacun de ces entiers a un diviseur qui n’est ni $1$ ni lui-même.

  Soit $j$ un entier avec $2 \leq j \leq k + 1$. L’entier $j$ est l’un des facteurs de $(k + 1)!$, donc il divise $(k + 1)!$, et il divise $j$ : il divise donc $(k + 1)! + j$. Comme $(k + 1)! + j > j \geq 2$, ce diviseur $j$ n’est ni $1$ ni le nombre lui-même : $(k + 1)! + j$ n’est pas premier.

  > **7. Démarche.** On écrit la phrase avec $m = (k + 1)! + 1$.

  $\forall k \geq 1,\ \exists m \in \N$, les $k$ entiers $m + 1$, $m + 2$, …, $m + k$ ne sont pas premiers. Pour $k = 4$ : $5! = 120$, et $122 = 2 \times 61$, $123 = 3 \times 41$, $124 = 4 \times 31$, $125 = 5 \times 25$ ne sont pas premiers.

  > **8. Démarche.** On compare précisément ce que disent les deux phrases.

  Non : la partie B dit qu’il y a toujours un nombre premier plus loin, la partie C dit qu’il y a des intervalles sans nombre premier aussi longs qu’on veut. Les deux sont vraies : les nombres premiers ne s’arrêtent jamais, mais ils se raréfient.

  **À retenir.** « Il y a une infinité de » se traduit par $\forall n\ \exists p,\ p > n$. Le raisonnement par l’absurde est souvent le bon outil pour démontrer qu’un objet ne peut pas exister.
---
