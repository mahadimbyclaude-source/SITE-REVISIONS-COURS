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

  $\forall$ devient $\exists$, et la négation de « $f(x) > 0$ » est « $f(x) \leq 0$ ».

  **Conclusion.** $\exists x \in \R,\ f(x) \leq 0$.

  *En français :* $f$ prend au moins une valeur négative ou nulle.

  > **2. Démarche.** On échange le quantificateur et on nie $=$.

  $\exists$ devient $\forall$, et la négation de « $f(x) = 2$ » est « $f(x) \neq 2$ ». L’ensemble $\interff{0}{1}$ ne change pas.

  **Conclusion.** $\forall x \in \interff{0}{1},\ f(x) \neq 2$.

  *En français :* $f$ ne prend jamais la valeur $2$ sur $\interff{0}{1}$.

  > **3. Démarche.** Même méthode.

  $\forall$ devient $\exists$, et la négation de « $u_n \leq 5$ » est « $u_n > 5$ ».

  **Conclusion.** $\exists n \in \N,\ u_n > 5$.

  *En français :* au moins un terme de la suite dépasse $5$.

  > **4. Démarche.** La négation de « $A$ et $B$ » est « $\text{non}(A)$ ou $\text{non}(B)$ ».

  $\forall$ devient $\exists$, et « et » devient « ou ». Les négations de « $f(x) \geq 0$ » et « $g(x) \geq 0$ » sont « $f(x) < 0$ » et « $g(x) < 0$ ».

  **Conclusion.** $\exists x \in \R,\ \big(f(x) < 0 \text{ ou } g(x) < 0\big)$.

  *En français :* il y a au moins un réel où l’une des deux fonctions est strictement négative.

  > **5. Démarche.** « Tous » devient « au moins un », et « au moins $10$ » devient « moins de $10$ ».

  « Tous les élèves » devient « au moins un élève ». La négation de « avoir au moins $10$ » est « avoir strictement moins de $10$ ».

  **Conclusion.** « Au moins un élève de la classe a strictement moins de $10$. »

  *Attention :* « Aucun élève n’a au moins $10$ » n’est pas la négation : c’est une phrase beaucoup plus forte.

  > **6. Démarche.** On écrit la négation, puis on cherche un exemple.

  **Étape 1 : négation.** « Il existe » devient « pour tout » : « Aucun entier pair n’est premier. »

  **Étape 2 : valeur de vérité.** L’entier $2$ est pair, et il est premier. La phrase de départ est donc vraie.

  **Conclusion.** La phrase de départ est vraie, et sa négation est fausse.

  **À retenir.** Une proposition et sa négation ne sont jamais vraies en même temps : l’une des deux est vraie, l’autre fausse.
---
