---
titre: Les sept verres
type: olympiade
theme: Logique
difficulte: Moyen
duree_estimee: 15
ordre: 1
enonce: |
  Sept verres sont posés à l’envers sur une table. On veut les mettre tous à l’endroit. Un « coup » consiste à retourner plusieurs verres en même temps : un verre à l’envers passe à l’endroit, et un verre à l’endroit passe à l’envers.

  1. À chaque coup, on doit retourner exactement **deux** verres. Peut-on réussir ?
  2. À chaque coup, on doit retourner exactement **trois** verres. Montrer que l’on peut réussir en $3$ coups.
  3. Dans la question 2, peut-on réussir en $2$ coups ? en $4$ coups ?
indices:
  - |
    Piste générale : ne regarde pas quels verres sont retournés, mais **combien** de verres sont à l’envers. Comment ce nombre change-t-il à chaque coup de la question 1 ?
  - |
    Plus précis : étudie la parité (pair ou impair). Pour la question 3, compte combien de fois chaque verre est retourné : pour finir à l’endroit, il doit être retourné un nombre impair de fois.
correction: |
  > **1. Démarche.** On suit le nombre de verres à l’envers. On cherche une propriété qu’un coup ne change pas.

  **Étape 1 : l’effet d’un coup.** On retourne deux verres. Il y a trois cas :

  - deux verres à l’envers : le nombre de verres à l’envers baisse de $2$ ;
  - deux verres à l’endroit : ce nombre augmente de $2$ ;
  - un de chaque : ce nombre ne change pas.

  **Étape 2 : la parité.** Dans tous les cas, le nombre de verres à l’envers garde la même parité. Au départ, il vaut $7$ : il est impair. Il restera donc toujours impair.

  **Conclusion.** Pour réussir, il faudrait $0$ verre à l’envers, or $0$ est pair. C’est **impossible**.

  > **2. Démarche.** On numérote les verres de $1$ à $7$. Trois coups font $9$ retournements pour $7$ verres : un verre doit être retourné $3$ fois, les autres une seule fois.

  - Premier coup : on retourne $1$, $2$ et $3$.
  - Deuxième coup : on retourne $1$, $4$ et $5$.
  - Troisième coup : on retourne $1$, $6$ et $7$.

  Les verres $2$ à $7$ sont retournés une fois : ils sont à l’endroit. Le verre $1$ est retourné trois fois : il passe à l’endroit, à l’envers, puis à l’endroit.

  **Conclusion.** On réussit en $3$ coups.

  > **3. Démarche.** On compte le nombre total de retournements. Chaque verre doit être retourné un nombre impair de fois.

  **Étape 1 : en $2$ coups.** Il y a $2 \times 3 = 6$ retournements. Avec $7$ verres, au moins un verre n’est jamais retourné : il reste à l’envers. C’est impossible.

  **Étape 2 : en $4$ coups.** Il y a $4 \times 3 = 12$ retournements. Pour réussir, chacun des $7$ verres doit être retourné un nombre impair de fois. Or la somme de $7$ nombres impairs est impaire, et $12$ est pair. C’est impossible.

  **Conclusion.** On ne peut réussir ni en $2$ coups, ni en $4$ coups.

  **À retenir.** La parité est souvent l’invariant le plus simple. Retiens aussi : la somme d’un nombre **impair** de nombres impairs est impaire, et la somme d’un nombre **pair** de nombres impairs est paire.
---
