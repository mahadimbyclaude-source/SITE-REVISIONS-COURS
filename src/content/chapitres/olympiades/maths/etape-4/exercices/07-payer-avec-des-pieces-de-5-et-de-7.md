---
titre: Payer avec des pièces de 5 et de 7
type: olympiade
theme: Arithmétique
difficulte: Difficile
duree_estimee: 40
ordre: 7
enonce: |
  Dans un pays imaginaire, il n’existe que des pièces de $5$ florins et de $7$ florins. Un montant est **payable** si l’on peut le payer exactement, sans rendre la monnaie. Le montant $0$ est payable (on ne donne rien).

  1. Montrer que $24$, $25$, $26$, $27$ et $28$ sont payables, et que $23$ ne l’est pas.
  2. En déduire que tous les montants supérieurs ou égaux à $24$ sont payables.
  3. Faire la liste des montants non payables. Combien y en a-t-il ?
  4. Montrer que tout entier $n$ s’écrit d’une seule façon sous la forme $n = 5x + 7y$, avec $x$ entier (positif ou négatif) et $y \in \{0\,;\,1\,;\,2\,;\,3\,;\,4\}$.
  5. En déduire que, si $n$ est compris entre $0$ et $23$, alors exactement un des deux montants $n$ et $23 - n$ est payable. Retrouver ainsi le nombre trouvé à la question 3.
indices:
  - |
    Piste générale : pour la question 2, si un montant est payable, celui qui a $5$ florins de plus l’est aussi. Pour la question 4, regarde les restes de $0$, $7$, $14$, $21$ et $28$ dans la division par $5$.
  - |
    Plus précis : avec l’écriture de la question 4, $n$ est payable exactement quand $x \geq 0$. Pour la question 5, remarque que $23 = 5 \times (-1) + 7 \times 4$ et soustrais l’écriture de $n$.
correction: |
  > **1. Démarche.** On cherche une écriture pour les cinq premiers montants. Pour $23$, on étudie toutes les possibilités.

  **Étape 1 : les montants payables.**

  - $24 = 2 \times 5 + 2 \times 7$
  - $25 = 5 \times 5$
  - $26 = 1 \times 5 + 3 \times 7$
  - $27 = 4 \times 5 + 1 \times 7$
  - $28 = 4 \times 7$

  **Étape 2 : le montant $23$.** On peut utiliser $0$, $1$, $2$ ou $3$ pièces de $7$. Il reste alors à payer $23$, $16$, $9$ ou $2$ avec des pièces de $5$. Aucun de ces nombres n’est un multiple de $5$.

  **Conclusion.** Les montants de $24$ à $28$ sont payables, et $23$ ne l’est pas.

  > **2. Démarche.** On avance de $5$ en $5$ à partir des cinq montants de la question 1.

  En ajoutant une pièce de $5$ aux montants de $24$ à $28$, on paie tous les montants de $29$ à $33$. En ajoutant encore une pièce de $5$, on paie ceux de $34$ à $38$, et ainsi de suite. Aucun entier n’est oublié.

  **Conclusion.** Tous les montants supérieurs ou égaux à $24$ sont payables.

  > **3. Démarche.** On fait la liste des montants payables inférieurs à $24$. Les autres ne le sont pas.

  **Étape 1 : les montants payables.** Avec $0$, $1$, $2$ ou $3$ pièces de $7$ et des pièces de $5$ :

  - sans pièce de $7$ : $0$, $5$, $10$, $15$, $20$ ;
  - avec une : $7$, $12$, $17$, $22$ ;
  - avec deux : $14$, $19$ ;
  - avec trois : $21$.

  **Étape 2 : les autres.** Il reste $1$, $2$, $3$, $4$, $6$, $8$, $9$, $11$, $13$, $16$, $18$ et $23$.

  **Conclusion.** Il y a $12$ montants non payables.

  > **4. Démarche.** On utilise les restes dans la division par $5$ : le bon $y$ est celui qui donne le même reste que $n$.

  **Étape 1 : les restes.** Dans la division par $5$, les nombres $0$, $7$, $14$, $21$ et $28$ ont pour restes $0$, $2$, $4$, $1$ et $3$. Chaque reste possible apparaît exactement une fois.

  **Étape 2 : l’existence et l’unicité.** Pour un entier $n$ donné, il y a donc une seule valeur de $y$ entre $0$ et $4$ telle que $7y$ ait le même reste que $n$. Dans ce cas, et dans ce cas seulement, $n - 7y$ est un multiple de $5$, qui s’écrit $5x$ pour un seul entier $x$.

  **Conclusion.** L’écriture $n = 5x + 7y$ avec $0 \leq y \leq 4$ existe et elle est unique.

  > **5. Démarche.** On montre que $n$ est payable exactement quand $x \geq 0$. On cherche ensuite l’écriture de $23 - n$.

  **Étape 1 : reconnaître un montant payable.** Si $x \geq 0$, on paie avec $x$ pièces de $5$ et $y$ pièces de $7$. Inversement, si $n$ est payable, on peut échanger cinq pièces de $7$ contre sept pièces de $5$ (les deux font $35$) tant qu’il y a au moins cinq pièces de $7$. On arrive à l’écriture de la question 4, avec $x \geq 0$.

  **Étape 2 : l’écriture de $23 - n$.** Comme $23 = 5 \times (-1) + 7 \times 4$ :

  $$
  23 - n = 5(-1 - x) + 7(4 - y)
  $$

  Le nombre $4 - y$ est bien compris entre $0$ et $4$ : c’est l’écriture de la question 4 pour $23 - n$.

  **Étape 3 : comparer.** Le montant $23 - n$ est payable exactement quand $-1 - x \geq 0$, c’est-à-dire $x \leq -1$. Et $n$ est payable exactement quand $x \geq 0$. Une seule des deux conditions est vraie.

  **Étape 4 : compter.** Les $24$ entiers de $0$ à $23$ se rangent en $12$ paires $\{n\,;\,23 - n\}$. Chaque paire contient exactement un montant non payable.

  **Conclusion.** Il y a $12$ montants non payables, comme à la question 3.

  **À retenir.** Une liste donne le résultat, mais une **symétrie** l’explique. Avec des pièces de $a$ et $b$ sans diviseur commun, le plus grand montant non payable est toujours $ab - a - b$ : ici, $35 - 5 - 7 = 23$.
---
