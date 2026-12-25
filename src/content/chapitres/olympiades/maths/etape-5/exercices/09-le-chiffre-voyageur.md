---
titre: Le chiffre voyageur
type: olympiade
theme: Arithmétique
difficulte: Très difficile
duree_estimee: 55
ordre: 9
enonce: |
  On prend un entier d’au moins deux chiffres et on déplace son **premier** chiffre à la fin. Par exemple, $5\,238$ devient $2\,385$.

  On cherche les entiers $N$ qui sont multipliés par $3$ par cette opération. On note $a$ le premier chiffre de $N$, et $R$ le nombre formé par les $k$ autres chiffres, avec $k \geq 1$. Ainsi, $N = a \times 10^k + R$.

  1. Écrire le nouveau nombre en fonction de $a$ et $R$. Montrer que $7R = a(3 \times 10^k - 1)$.
  2. Montrer que $a = 1$ ou $a = 2$.
  3. Trouver le plus petit entier $k$ pour lequel $3 \times 10^k - 1$ est un multiple de $7$.
  4. En déduire le plus petit entier $N$ solution, puis une deuxième solution qui a le même nombre de chiffres.
  5. Montrer qu’il existe une infinité de solutions.
  6. Existe-t-il un entier d’au moins deux chiffres qui est multiplié par $5$ par cette opération ?
indices:
  - |
    Piste générale : le nouveau nombre s’écrit $10R + a$. Écris qu’il vaut $3N$, puis isole $R$. Pour la question 2, utilise le fait que $R$ a au plus $k$ chiffres, donc $R < 10^k$.
  - |
    Plus précis : comme $7$ est premier et ne divise ni $1$ ni $2$, il doit diviser $3 \times 10^k - 1$. Teste $29$, $299$, $2\,999$, … Pour la question 5, écris plusieurs fois de suite les chiffres de la solution trouvée.
correction: |
  > **1. Démarche.** On écrit les deux nombres avec $a$ et $R$, puis on traduit la condition par une équation.

  **Étape 1 : le nouveau nombre.** Le chiffre $a$ devient le chiffre des unités, et $R$ est décalé d’un rang vers la gauche : le nouveau nombre est $10R + a$.

  **Étape 2 : l’équation.**

  $$
  \begin{aligned}
  & 10R + a = 3(a \times 10^k + R) \\
  \iff\ & 10R - 3R = 3a \times 10^k - a \\
  \iff\ & 7R = a(3 \times 10^k - 1)
  \end{aligned}
  $$

  **Conclusion.** $N$ est solution si et seulement si $7R = a(3 \times 10^k - 1)$.

  > **2. Démarche.** $R$ a au plus $k$ chiffres, donc $R \leq 10^k - 1$. On en déduit une majoration de $a$.

  **Étape 1 : majorer $7R$.** On a $7R \leq 7 \times 10^k - 7$, donc

  $$
  a(3 \times 10^k - 1) \leq 7 \times 10^k - 7.
  $$

  **Étape 2 : tester $a = 3$.** Pour $a \geq 3$, le membre de gauche vaut au moins $9 \times 10^k - 3$. Ce nombre est plus grand que $7 \times 10^k - 7$ : c’est impossible.

  **Conclusion.** Le premier chiffre n’est pas nul, donc $a = 1$ ou $a = 2$.

  > **3. Démarche.** On teste $k = 1$, $2$, $3$, … et on calcule le reste de $3 \times 10^k - 1$ dans la division par $7$.

  - $29 = 7 \times 4 + 1$
  - $299 = 7 \times 42 + 5$
  - $2\,999 = 7 \times 428 + 3$
  - $29\,999 = 7 \times 4\,285 + 4$
  - $299\,999 = 7 \times 42\,857$

  **Conclusion.** Le plus petit entier qui convient est $k = 5$.

  > **4. Démarche.** On montre que $k$ vaut au moins $5$, puis on calcule $R$ pour $a = 1$ et pour $a = 2$.

  **Étape 1 : une condition sur $k$.** Le nombre $7$ divise $a(3 \times 10^k - 1)$. Comme $7$ est premier et ne divise ni $1$ ni $2$, il divise $3 \times 10^k - 1$. D’après la question 3, $k \geq 5$ : une solution a au moins $6$ chiffres.

  **Étape 2 : $a = 1$ et $k = 5$.** $R = \dfrac{299\,999}{7} = 42\,857$, donc $N = 142\,857$.

  **Étape 3 : $a = 2$ et $k = 5$.** $R = 2 \times 42\,857 = 85\,714$, donc $N = 285\,714$.

  **Étape 4 : vérifier.** $3 \times 142\,857 = 428\,571$ et $3 \times 285\,714 = 857\,142$.

  **Conclusion.** La plus petite solution est $142\,857$. La seule autre solution à $6$ chiffres est $285\,714$.

  > **5. Démarche.** On écrit plusieurs fois de suite les chiffres de $142\,857$ et on vérifie que le résultat convient encore.

  **Étape 1 : un exemple.** Prenons $N = 142\,857\,142\,857$. En déplaçant le premier $1$ à la fin, on obtient $428\,571\,428\,571$.

  **Étape 2 : la multiplication.** Chaque bloc de six chiffres est multiplié par $3$ : $3 \times 142\,857 = 428\,571$. Ce résultat a encore six chiffres, donc il n’y a pas de retenue d’un bloc à l’autre. On trouve bien $3N = 428\,571\,428\,571$.

  **Étape 3 : le cas général.** Le même raisonnement marche avec $3$, $4$, $5$, … blocs.

  **Conclusion.** Il existe une infinité de solutions.

  > **6. Démarche.** On refait l’équation de la question 1 avec $5$ à la place de $3$, et on cherche une contradiction.

  **Étape 1 : l’équation.**

  $$
  \begin{aligned}
  & 10R + a = 5(a \times 10^k + R) \\
  \iff\ & 5R = a(5 \times 10^k - 1)
  \end{aligned}
  $$

  **Étape 2 : trouver $a$.** Le nombre $5$ divise $a(5 \times 10^k - 1)$. Or $5 \times 10^k - 1$ se termine par $9$ : il n’est pas un multiple de $5$. Comme $5$ est premier, il divise $a$. Donc $a = 5$.

  **Étape 3 : la contradiction.** On obtient $R = 5 \times 10^k - 1$. Ce nombre est plus grand que $10^k$ : il a trop de chiffres.

  **Conclusion.** Aucun entier d’au moins deux chiffres n’est multiplié par $5$ par cette opération.

  **À retenir.** Pour un problème sur les chiffres, on **coupe** le nombre en deux morceaux : ici, le premier chiffre et le reste. Ensuite, on utilise deux outils : la divisibilité, et la taille des nombres.
---
