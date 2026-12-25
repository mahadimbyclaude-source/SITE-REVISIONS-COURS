---
titre: Le tableau qui se vide
type: olympiade
theme: Logique
difficulte: Moyen
duree_estimee: 25
ordre: 3
enonce: |
  Les entiers de $1$ à $10$ sont écrits au tableau. On répète l’opération suivante : on choisit deux nombres, on les efface, et on écrit à la place leur différence (le plus grand moins le plus petit). On s’arrête quand il ne reste qu’un seul nombre.

  1. Combien d’opérations fait-on en tout ?
  2. Faire un essai complet. Puis un deuxième, en choisissant d’autres nombres. Comparer les résultats obtenus.
  3. Montrer que la parité de la somme des nombres écrits au tableau ne change jamais. En déduire que le dernier nombre est toujours impair.
  4. Le dernier nombre peut-il être égal à $1$ ? Peut-il dépasser $10$ ?
  5. On recommence avec les entiers de $1$ à $2\,027$. Le dernier nombre est-il pair ou impair ?
indices:
  - |
    Piste générale : quand on remplace $a$ et $b$ (avec $a \geq b$) par $a - b$, comment change la somme de tous les nombres du tableau ?
  - |
    Plus précis : la somme diminue de $(a + b) - (a - b)$. Calcule cette différence : elle est toujours paire. Pour la question 4, commence par regrouper $1$ et $2$, puis $3$ et $4$, et ainsi de suite.
correction: |
  > **1. Démarche.** On regarde combien de nombres disparaissent à chaque opération.

  À chaque opération, on efface deux nombres et on en écrit un : il y a un nombre de moins. Pour passer de $10$ nombres à $1$ seul, il faut $9$ opérations.

  **Conclusion.** On fait toujours $9$ opérations.

  > **2. Démarche.** On fait deux essais très différents, pour voir ce qui change et ce qui ne change pas.

  Par exemple, on part de $10$ et on retire les autres nombres un par un, du plus grand au plus petit : $10 - 9 = 1$, puis $8 - 1 = 7$, $7 - 7 = 0$, $6 - 0 = 6$, $6 - 5 = 1$, $4 - 1 = 3$, $3 - 3 = 0$, $2 - 0 = 2$ et $2 - 1 = 1$. Le dernier nombre est $1$.

  Dans un autre ordre, du plus petit au plus grand : $2 - 1 = 1$, $3 - 1 = 2$, $4 - 2 = 2$, $5 - 2 = 3$, $6 - 3 = 3$, $7 - 3 = 4$, $8 - 4 = 4$, $9 - 4 = 5$ et $10 - 5 = 5$. Le dernier nombre est $5$.

  **Conclusion.** Le résultat dépend des choix, mais on trouve à chaque fois un nombre **impair**.

  > **3. Démarche.** On calcule de combien la somme diminue à chaque opération.

  **Étape 1 : l’effet d’une opération.** On remplace $a$ et $b$, avec $a \geq b$, par $a - b$. La somme diminue de

  $$
  (a + b) - (a - b) = 2b.
  $$

  C’est un nombre pair : la somme garde donc la même parité.

  **Étape 2 : la somme de départ.** $1 + 2 + \cdots + 10 = 55$ : elle est impaire. Elle restera impaire jusqu’au bout.

  **Étape 3 : la fin.** Quand il ne reste qu’un nombre, la somme est égale à ce nombre.

  **Conclusion.** Le dernier nombre est toujours impair.

  > **4. Démarche.** Pour $1$, l’essai de la question 2 suffit. Pour dépasser $10$, on cherche si les nombres du tableau peuvent grandir.

  **Étape 1 : obtenir $1$.** Le premier essai donne $1$. On peut aussi regrouper $1$ et $2$, $3$ et $4$, …, $9$ et $10$ : on obtient cinq fois le nombre $1$. Ensuite $1 - 1 = 0$, deux fois, puis on termine avec $1$.

  **Étape 2 : dépasser $10$.** Une différence $a - b$ avec $b \geq 0$ est inférieure ou égale à $a$. Aucune opération ne peut donc créer un nombre plus grand que ceux du tableau.

  **Conclusion.** Le dernier nombre peut valoir $1$, mais il ne peut pas dépasser $10$. Comme il est impair, il vaut au plus $9$.

  > **5. Démarche.** Le raisonnement de la question 3 marche toujours : il suffit de connaître la parité de la somme de départ.

  $$
  \begin{aligned}
  1 + 2 + \cdots + 2\,027 &= \frac{2\,027 \times 2\,028}{2} \\
  &= 2\,027 \times 1\,014
  \end{aligned}
  $$

  Ce produit est pair, car $1\,014$ est pair.

  **Conclusion.** Avec les entiers de $1$ à $2\,027$, le dernier nombre est toujours **pair**.

  **À retenir.** Quand un jeu laisse beaucoup de choix, cherche ce qui ne change **jamais** : c’est l’invariant. La parité d’une somme est le premier à tester.
---
