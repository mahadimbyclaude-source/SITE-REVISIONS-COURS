---
titre: Des entiers consécutifs qui s’additionnent
type: olympiade
theme: Arithmétique
difficulte: Difficile
duree_estimee: 40
ordre: 3
enonce: |
  Un entier est **décomposable** s’il est la somme d’au moins deux entiers strictement positifs consécutifs. Par exemple, $12 = 3 + 4 + 5$ est décomposable.

  1. Montrer que $9$ et $15$ sont décomposables de plusieurs façons. L’entier $8$ est-il décomposable ?
  2. Montrer que tout entier impair supérieur ou égal à $3$ est décomposable. Le vérifier avec $2\,027$.
  3. On additionne $k$ entiers consécutifs, dont le plus petit est $m$. On note $N$ leur somme. Montrer que $2N = k(2m + k - 1)$.
  4. Montrer que les facteurs $k$ et $2m + k - 1$ n’ont pas la même parité. En déduire qu’une puissance de $2$ n’est jamais décomposable.
  5. Trouver une décomposition de $2\,026$.
indices:
  - |
    Piste générale : pour la question 3, utilise la somme $1 + 2 + \cdots + n$, ou écris la somme à l’endroit et à l’envers. Pour la question 4, étudie la différence des deux facteurs.
  - |
    Plus précis : la différence vaut $2m - 1$, qui est impair. L’un des facteurs est donc impair : une puissance de $2$ a-t-elle des diviseurs impairs ? Pour la question 5, écris $4\,052$ comme un produit d’un entier pair et d’un entier impair.
correction: |
  > **1. Démarche.** On teste des sommes de $2$, $3$, $4$, … entiers consécutifs.

  - $9 = 4 + 5 = 2 + 3 + 4$
  - $15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5$

  Pour $8$, on fait la liste des sommes possibles :

  - deux termes : $3 + 4 = 7$, puis $4 + 5 = 9$ ;
  - trois termes : $1 + 2 + 3 = 6$, puis $2 + 3 + 4 = 9$ ;
  - quatre termes ou plus : au moins $1 + 2 + 3 + 4 = 10$.

  **Conclusion.** $9$ et $15$ sont décomposables de plusieurs façons, et $8$ n’est pas décomposable.

  > **2. Démarche.** Un entier impair s’écrit $2p + 1$. On le coupe en deux parties presque égales.

  $2p + 1 = p + (p + 1)$. Si l’entier est au moins $3$, alors $p \geq 1$ : les deux termes sont strictement positifs.

  **Conclusion.** Tout entier impair supérieur ou égal à $3$ est décomposable. Par exemple, $2\,027 = 1\,013 + 1\,014$.

  > **3. Démarche.** On écrit la somme à l’endroit, puis à l’envers, et on additionne terme à terme.

  Les termes vont de $m$ à $m + k - 1$. En associant le premier et le dernier, on trouve

  $$
  m + (m + k - 1) = 2m + k - 1.
  $$

  Le deuxième et l’avant-dernier donnent la même somme, et ainsi de suite. En additionnant les deux écritures de $N$, on obtient $k$ fois cette somme.

  **Conclusion.** $2N = k(2m + k - 1)$.

  *Vérification :* pour $3 + 4 + 5$, on a $m = 3$ et $k = 3$, donc $3 \times 8 = 24 = 2 \times 12$.

  > **4. Démarche.** On calcule la différence des deux facteurs : si elle est impaire, ils n’ont pas la même parité.

  **Étape 1 : la différence.** $(2m + k - 1) - k = 2m - 1$ : c’est un nombre impair. Donc l’un des facteurs est pair et l’autre est impair.

  **Étape 2 : le facteur impair dépasse $1$.** On a $k \geq 2$. De plus, $m \geq 1$, donc $2m + k - 1 \geq k + 1 \geq 3$. Le facteur impair, quel qu’il soit, est donc au moins $3$.

  **Étape 3 : les puissances de $2$.** Si $N = 2^p$ était décomposable, $2N = 2^{p + 1}$ aurait un diviseur impair au moins égal à $3$. Or les seuls diviseurs de $2^{p + 1}$ sont $1$, $2$, $4$, …, $2^{p + 1}$ : à part $1$, ils sont tous pairs. C’est une contradiction.

  **Conclusion.** Une puissance de $2$ n’est jamais décomposable.

  > **5. Démarche.** On écrit $2N = 4\,052$ comme un produit de deux facteurs de parités différentes. Le plus petit sera $k$.

  **Étape 1 : factoriser.** $4\,052 = 4 \times 1\,013$ : un facteur pair et un facteur impair.

  **Étape 2 : trouver $m$.** On prend $k = 4$ et $2m + k - 1 = 1\,013$ :

  $$
  \begin{aligned}
  & 2m + 3 = 1\,013 \\
  \iff\ & m = 505
  \end{aligned}
  $$

  **Conclusion.** $2\,026 = 505 + 506 + 507 + 508$.

  **À retenir.** Transformer une somme en **produit** ouvre la porte à l’arithmétique : on peut alors étudier les diviseurs et la parité des facteurs. On peut montrer que tous les entiers qui ne sont pas des puissances de $2$ sont décomposables : la méthode de la question 5 marche toujours.
---
