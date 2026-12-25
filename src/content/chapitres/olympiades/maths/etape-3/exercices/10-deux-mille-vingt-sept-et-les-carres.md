---
titre: 2027 et les carrés
type: olympiade
theme: Arithmétique
difficulte: Difficile
duree_estimee: 30
ordre: 10
enonce: |
  Un entier est une **somme de deux carrés** s’il s’écrit $a^2 + b^2$, avec $a$ et $b$ entiers. Par exemple, $13 = 2^2 + 3^2$ et $9 = 3^2 + 0^2$.

  1. Écrire $25$, $34$ et $50$ comme des sommes de deux carrés. Peut-on écrire $7$ de cette façon ?
  2. Montrer que le reste de la division d’un carré par $4$ est toujours $0$ ou $1$.
  3. Quels sont les restes possibles, dans la division par $4$, d’une somme de deux carrés ? En déduire que $2\,027$ n’est pas une somme de deux carrés.
  4. Montrer que $2\,026$ est une somme de deux carrés.
  5. Un entier dont le reste dans la division par $4$ vaut $1$ est-il toujours une somme de deux carrés ?
indices:
  - |
    Piste générale : pour la question 2, sépare deux cas : l’entier est pair, ou il est impair. Écris-le $2k$ ou $2k + 1$, puis élève au carré.
  - |
    Plus précis : pour la question 4, cherche le plus grand carré inférieur à $2\,026$. Pour la question 5, teste les petits entiers $5$, $9$, $13$, $17$, $21$, …
correction: |
  > **1. Démarche.** On retire des carrés $0$, $1$, $4$, $9$, $16$, $25$, … et on regarde si le reste est un carré.

  - $25 = 5^2 + 0^2$ (ou $3^2 + 4^2$)
  - $34 = 3^2 + 5^2$
  - $50 = 5^2 + 5^2$ (ou $1^2 + 7^2$)

  Pour $7$, les carrés possibles sont $0$, $1$ et $4$. On trouve $7 - 0 = 7$, $7 - 1 = 6$ et $7 - 4 = 3$ : aucun n’est un carré.

  **Conclusion.** $7$ n’est pas une somme de deux carrés.

  > **2. Démarche.** On sépare les entiers pairs et les entiers impairs.

  **Étape 1 : si $n$ est pair.** $n = 2k$, donc $n^2 = 4k^2$ : le reste est $0$.

  **Étape 2 : si $n$ est impair.** $n = 2k + 1$, donc

  $$
  \begin{aligned}
  n^2 &= 4k^2 + 4k + 1 \\
  &= 4(k^2 + k) + 1.
  \end{aligned}
  $$

  Le reste est $1$.

  **Conclusion.** Le reste d’un carré dans la division par $4$ est toujours $0$ ou $1$.

  > **3. Démarche.** On additionne les restes possibles des deux carrés, puis on calcule le reste de $2\,027$.

  **Étape 1 : les restes d’une somme.** Les restes possibles sont $0 + 0 = 0$, $0 + 1 = 1$ et $1 + 1 = 2$. On n’obtient **jamais** $3$.

  **Étape 2 : le cas de $2\,027$.** $2\,027 = 4 \times 506 + 3$ : le reste est $3$.

  **Conclusion.** $2\,027$ n’est pas une somme de deux carrés.

  > **4. Démarche.** On cherche le plus grand carré inférieur à $2\,026$.

  $45^2 = 2\,025$, donc $2\,026 = 45^2 + 1^2$.

  **Conclusion.** $2\,026$ est une somme de deux carrés.

  > **5. Démarche.** On teste les entiers $5$, $9$, $13$, $17$, $21$, … jusqu’à trouver un contre-exemple.

  **Étape 1 : les premiers.** $5 = 1^2 + 2^2$, $9 = 3^2 + 0^2$, $13 = 2^2 + 3^2$ et $17 = 1^2 + 4^2$ conviennent.

  **Étape 2 : le cas de $21$.** $21 = 4 \times 5 + 1$ : son reste est $1$. On retire les carrés $0$, $1$, $4$, $9$ et $16$ : il reste $21$, $20$, $17$, $12$ et $5$. Aucun n’est un carré.

  **Conclusion.** Non : $21$ est un contre-exemple. La question 3 donne une condition **nécessaire**, mais pas suffisante.

  **À retenir.** Pour montrer qu’une équation n’a pas de solution entière, on compare les **restes** des deux membres dans la division par un petit entier. Avec des carrés, la division par $4$ est la première à essayer.
---
