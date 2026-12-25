---
titre: Le plus grand produit
type: olympiade
theme: Arithmétique
difficulte: Difficile
duree_estimee: 45
ordre: 4
enonce: |
  On écrit un entier $n \geq 2$ comme une somme d’entiers strictement positifs, puis on calcule le **produit** de ces entiers. Par exemple, $10 = 2 + 3 + 5$ donne le produit $30$. On cherche le plus grand produit possible, noté $P(n)$. On a le droit de prendre un seul terme.

  1. Trouver $P(4)$, $P(5)$, $P(6)$ et $P(10)$ en faisant des essais.
  2. Montrer qu’une somme qui contient un terme supérieur ou égal à $5$ ne donne jamais le plus grand produit.
  3. Montrer qu’une somme qui contient un terme égal à $1$ ne donne jamais le plus grand produit.
  4. Montrer qu’on peut remplacer chaque $4$ par $2 + 2$ sans changer le produit, et qu’une somme qui contient au moins trois $2$ ne donne jamais le plus grand produit.
  5. En déduire $P(2\,027)$, puis $P(2\,026)$ et $P(2\,028)$.
indices:
  - |
    Piste générale : pour montrer qu’une somme n’est pas la meilleure, il suffit de la modifier un peu et de montrer que le produit augmente. Pour un grand terme $k$, essaie de le couper en deux.
  - |
    Plus précis : remplace $k$ par $2 + (k - 2)$ et compare $2(k - 2)$ et $k$. Pour la question 4, compare $2 + 2 + 2$ et $3 + 3$. Il ne reste alors que des $3$ et très peu de $2$.
correction: |
  > **1. Démarche.** On teste les sommes possibles et on garde le plus grand produit.

  - $4$ : le produit vaut $4$ avec $4$ seul ou $2 + 2$. Donc $P(4) = 4$.
  - $5 = 2 + 3$ donne $6$. Donc $P(5) = 6$.
  - $6 = 3 + 3$ donne $9$. Donc $P(6) = 9$.
  - $10 = 3 + 3 + 4$ donne $36$. Donc $P(10) = 36$.

  Les raisonnements qui suivent prouveront que l’on ne peut pas faire mieux.

  > **2. Démarche.** On coupe un terme $k \geq 5$ en deux morceaux, $2$ et $k - 2$, et on montre que le produit augmente.

  **Étape 1 : la somme ne change pas.** $2 + (k - 2) = k$.

  **Étape 2 : le produit augmente.** On compare $2(k - 2)$ et $k$ :

  $$
  \begin{aligned}
  2(k - 2) - k &= k - 4 \\
  &> 0
  \end{aligned}
  $$

  car $k \geq 5$. Le facteur $k$ est remplacé par quelque chose de strictement plus grand.

  **Conclusion.** La somme de départ n’était pas la meilleure.

  > **3. Démarche.** On colle le terme $1$ à un autre terme.

  Comme $n \geq 2$, il y a un autre terme, noté $k$ (la somme ne peut pas être réduite à $1$). On remplace $1$ et $k$ par $k + 1$. La somme ne change pas, et le produit $1 \times k = k$ devient $k + 1$, qui est plus grand.

  **Conclusion.** Une somme qui contient un $1$ ne donne jamais le plus grand produit.

  > **4. Démarche.** On compare des sommes égales : $4$ et $2 + 2$, puis $2 + 2 + 2$ et $3 + 3$.

  - $4 = 2 + 2$ et $4 = 2 \times 2$ : ni la somme, ni le produit ne changent.
  - $2 + 2 + 2 = 6 = 3 + 3$, mais $2 \times 2 \times 2 = 8$ et $3 \times 3 = 9$. Remplacer trois $2$ par deux $3$ augmente le produit.

  **Conclusion.** Avec trois $2$ ou plus, on peut toujours faire mieux.

  > **5. Démarche.** On rassemble tout : il existe une meilleure somme qui ne contient que des $3$ et au plus deux $2$. Le reste de $n$ dans la division par $3$ donne alors le nombre de $2$.

  **Étape 1 : pourquoi il existe une meilleure somme.** Il n’y a qu’un nombre fini de façons d’écrire $n$ comme une somme : l’une d’elles donne donc le plus grand produit. D’après les questions 2 et 3, ses termes valent $2$, $3$ ou $4$. On remplace les $4$ par $2 + 2$, et il y a au plus deux $2$.

  **Étape 2 : le rôle du reste.**

  - sans $2$ : $n$ est un multiple de $3$ ;
  - avec un seul $2$ : le reste de $n$ dans la division par $3$ est $2$ ;
  - avec deux $2$ : on a $n = 3q + 4$, donc le reste est $1$.

  Le reste de $n$ impose donc la composition de la somme.

  **Étape 3 : les trois calculs.**

  - $2\,027 = 3 \times 675 + 2$ : il y a $675$ fois le nombre $3$ et un $2$.
  - $2\,026 = 3 \times 674 + 4$ : il y a $674$ fois le nombre $3$ et deux $2$.
  - $2\,028 = 3 \times 676$ : il y a $676$ fois le nombre $3$.

  **Conclusion.** $P(2\,027) = 2 \times 3^{675}$, $P(2\,026) = 4 \times 3^{674}$ et $P(2\,028) = 3^{676}$.

  **À retenir.** Pour trouver un maximum parmi un nombre **fini** de possibilités, on élimine toutes celles que l’on peut améliorer. S’il n’en reste qu’une, c’est elle. Il faut bien dire que le maximum existe avant de conclure.
---
