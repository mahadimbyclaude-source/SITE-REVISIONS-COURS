---
titre: Les nombres heureux
type: olympiade
theme: Algorithmes
difficulte: Difficile
duree_estimee: 30
ordre: 1
enonce: |
  À partir d’un entier strictement positif, on calcule la **somme des carrés de ses chiffres**. On recommence avec le résultat, et ainsi de suite. Par exemple, $23$ donne $2^2 + 3^2 = 13$, puis $13$ donne $1^2 + 3^2 = 10$, puis $10$ donne $1$.

  Un nombre est **heureux** si l’on finit par arriver à $1$. Sinon, il est **malheureux**.

  1. Montrer que $19$ est heureux et que $4$ est malheureux.
  2. Trouver deux nombres heureux consécutifs.
  3. Montrer qu’il existe une infinité de nombres heureux et une infinité de nombres malheureux.
  4. Montrer que, si un entier a au moins $4$ chiffres, la somme des carrés de ses chiffres est strictement plus petite que lui.
  5. En déduire que, quel que soit le nombre de départ, les résultats finissent par se répéter.
indices:
  - |
    Piste générale : pour $4$, continue le calcul jusqu’à retomber sur un nombre déjà vu. Pour la question 3, demande-toi ce que change un chiffre $0$ ajouté à la fin d’un nombre.
  - |
    Plus précis : pour la question 4, un chiffre vaut au plus $9$, donc son carré vaut au plus $81$. Compare $81 \times 4$ et $1\,000$. Pour la question 5, combien de valeurs différentes peut-on obtenir quand les nombres ont au plus $3$ chiffres ?
correction: |
  > **1. Démarche.** On applique la règle jusqu’à trouver $1$, ou jusqu’à retomber sur un nombre déjà rencontré.

  **Étape 1 : le nombre $19$.**

  - $19$ donne $1 + 81 = 82$ ;
  - $82$ donne $64 + 4 = 68$ ;
  - $68$ donne $36 + 64 = 100$ ;
  - $100$ donne $1$.

  Donc $19$ est heureux.

  **Étape 2 : le nombre $4$.** On obtient successivement

  $$
  \begin{aligned}
  & 4 \to 16 \to 37 \to 58 \to 89 \\
  & \to 145 \to 42 \to 20 \to 4.
  \end{aligned}
  $$

  On est revenu à $4$ : la liste recommence sans fin, et $1$ n’y apparaît pas.

  **Conclusion.** $19$ est heureux et $4$ est malheureux.

  > **2. Démarche.** On teste les petits nombres en s’aidant de ceux que l’on connaît : $10$ et $13$ sont heureux.

  - $31$ donne $9 + 1 = 10$, puis $1$ : il est heureux.
  - $32$ donne $9 + 4 = 13$, puis $10$, puis $1$ : il est heureux.

  **Conclusion.** $31$ et $32$ sont deux nombres heureux consécutifs.

  > **3. Démarche.** Ajouter un $0$ à la fin d’un nombre ne change pas la somme des carrés des chiffres.

  **Étape 1 : les nombres heureux.** $10$, $100$, $1\,000$, $10\,000$, … donnent tous $1$ : il y en a une infinité.

  **Étape 2 : les nombres malheureux.** $40$, $400$, $4\,000$, … donnent tous $16$, qui fait partie de la boucle de la question 1. Ils sont tous malheureux.

  **Conclusion.** Il existe une infinité de nombres heureux et une infinité de nombres malheureux.

  > **4. Démarche.** On compare la plus grande somme possible avec le plus petit nombre possible, à nombre de chiffres égal.

  **Étape 1 : avec $4$ chiffres.** La somme vaut au plus $4 \times 81 = 324$, et le nombre vaut au moins $1\,000$. La somme est donc plus petite.

  **Étape 2 : avec plus de chiffres.** Chaque chiffre supplémentaire augmente la somme maximale de $81$, alors que le plus petit nombre possible est multiplié par $10$. L’écart ne fait que grandir : la somme reste plus petite que le nombre.

  **Conclusion.** Pour un entier d’au moins $4$ chiffres, la somme des carrés des chiffres est strictement plus petite que l’entier.

  > **5. Démarche.** On montre que l’on arrive à des nombres d’au plus $3$ chiffres. Il n’y en a qu’un nombre fini : on applique le principe des tiroirs.

  **Étape 1 : on descend.** Tant que le nombre a au moins $4$ chiffres, il diminue strictement. Cela ne peut pas durer toujours : on obtient un jour un nombre d’au plus $3$ chiffres.

  **Étape 2 : on reste en bas.** Un nombre d’au plus $3$ chiffres donne au plus $3 \times 81 = 243$. Tous les résultats suivants sont donc entre $1$ et $243$.

  **Étape 3 : les tiroirs.** Il y a au plus $243$ valeurs possibles, et une infinité de résultats. L’un d’eux apparaît donc deux fois. À partir de là, comme un nombre donne toujours le même résultat, tout se répète.

  **Conclusion.** Quel que soit le départ, on entre toujours dans une boucle.

  **À retenir.** Pour étudier un procédé qui se répète, on montre que les valeurs restent **bornées** : il n’y en a alors qu’un nombre fini, et la répétition est obligatoire.
---
