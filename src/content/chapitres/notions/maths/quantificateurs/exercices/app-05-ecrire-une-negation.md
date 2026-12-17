---
titre: Écrire une négation
type: application
notion: Négation
difficulte: Facile
ordre: 5

enonce: |
  Écrire la négation de chaque proposition. Ici, $f$ et $g$ sont des fonctions définies sur $\R$ et $(u_n)$ est une suite.

  1. $\forall x \in \R,\ f(x) > 0$
  2. $\exists x \in \interff{0}{1},\ f(x) = 2$
  3. $\forall n \in \N,\ u_n \leq 5$
  4. $\forall x \in \R,\ \big(f(x) \geq 0 \text{ et } g(x) \geq 0\big)$
  5. « Tous les élèves de la classe ont au moins $10$. »
  6. « Il existe un entier pair qui est premier. » Laquelle est vraie : cette phrase ou sa négation ?

indices:
  - |
    On échange $\forall$ et $\exists$ sans toucher aux ensembles, puis on nie la propriété : $>$ devient $\leq$, $=$ devient $\neq$, « et » devient « ou ».
  - |
    La négation de « tous ont au moins $10$ » n’est pas « aucun n’a $10$ ». Pour la question 6, pense au nombre $2$.

correction: |
  > **1. Démarche.** On échange le quantificateur et on nie $>$.

  $\exists x \in \R,\ f(x) \leq 0$ : $f$ prend au moins une valeur négative ou nulle.

  > **2. Démarche.** On échange le quantificateur et on nie $=$.

  $\forall x \in \interff{0}{1},\ f(x) \neq 2$ : $f$ ne prend jamais la valeur $2$ sur $\interff{0}{1}$.

  > **3. Démarche.** Même méthode.

  $\exists n \in \N,\ u_n > 5$ : au moins un terme dépasse $5$.

  > **4. Démarche.** La négation de « $A$ et $B$ » est « $\text{non}(A)$ ou $\text{non}(B)$ ».

  $\exists x \in \R,\ \big(f(x) < 0 \text{ ou } g(x) < 0\big)$ : en au moins un réel, l’une des deux fonctions est strictement négative.

  > **5. Démarche.** « Tous » devient « au moins un », et « au moins $10$ » devient « moins de $10$ ».

  « Au moins un élève de la classe a strictement moins de $10$. »

  > **6. Démarche.** On écrit la négation, puis on cherche un exemple.

  Négation : « Aucun entier pair n’est premier », c’est-à-dire « tout entier pair n’est pas premier ». La phrase de départ est vraie : $2$ est pair et premier. Sa négation est donc fausse.

  **À retenir.** Une proposition et sa négation ne sont jamais vraies en même temps : l’une des deux est vraie, l’autre fausse.
---
