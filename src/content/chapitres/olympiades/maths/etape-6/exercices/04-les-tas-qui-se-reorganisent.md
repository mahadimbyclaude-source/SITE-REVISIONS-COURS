---
titre: Les tas qui se réorganisent
type: olympiade
theme: Algorithmes
difficulte: Très difficile
duree_estimee: 60
ordre: 4
enonce: |
  On dispose de $N$ jetons, rangés en plusieurs tas. À chaque étape, on prend **un jeton dans chaque tas**, et on forme un nouveau tas avec les jetons pris. Les tas vides disparaissent. L’ordre des tas ne compte pas. Par exemple, les tas $(4\,;\,2)$ deviennent $(3\,;\,1\,;\,2)$.

  Une disposition est **stable** si l’étape suivante redonne exactement la même disposition.

  1. Jouer avec $6$ jetons en partant d’un seul tas, jusqu’à ce qu’il se passe quelque chose de remarquable. Faire de même avec $4$ jetons.
  2. On appelle **escalier** une disposition formée d’un tas de $1$ jeton, un tas de $2$ jetons, …, un tas de $p$ jetons. Montrer qu’un escalier est stable.
  3. On considère une disposition stable formée de $p$ tas. Pour tout entier $j \geq 1$, on note $c_j$ le nombre de tas de $j$ jetons. Montrer que $c_j = c_{j + 1}$ si $j \neq p$, et que $c_p = c_{p + 1} + 1$.
  4. En déduire que les escaliers sont les **seules** dispositions stables.
  5. Existe-t-il une disposition stable avec $2\,016$ jetons ? avec $2\,027$ jetons ?
  6. Montrer que, quel que soit le départ, le jeu finit par repasser sans fin par les mêmes dispositions. Que se passe-t-il avec $2\,027$ jetons ?
  7. Montrer que la disposition $(1\,;\,1\,;\,1\,;\,1)$ ne peut être obtenue à partir d’aucune disposition.
indices:
  - |
    Piste générale : pendant une étape, un tas de $j + 1$ jetons devient un tas de $j$ jetons. Le nouveau tas contient autant de jetons qu’il y avait de tas.
  - |
    Plus précis : pour la question 4, pars des très grands tas. Il n’y en a pas, donc $c_j = 0$ quand $j$ est grand : redescends ensuite de $j + 1$ à $j$. Pour la question 6, combien y a-t-il de dispositions possibles avec $N$ jetons ?
correction: |
  > **1. Démarche.** On applique la règle pas à pas, en rangeant les tas du plus grand au plus petit.

  **Étape 1 : avec $6$ jetons.** On obtient $(6)$, puis $(5\,;\,1)$, puis $(4\,;\,2)$, puis $(3\,;\,2\,;\,1)$. L’étape suivante donne $(2\,;\,1)$ et un nouveau tas de $3$ : on retrouve $(3\,;\,2\,;\,1)$. La disposition ne bouge plus.

  **Étape 2 : avec $4$ jetons.** On obtient $(4)$, puis $(3\,;\,1)$, puis $(2\,;\,2)$, puis $(2\,;\,1\,;\,1)$, puis à nouveau $(3\,;\,1)$.

  **Conclusion.** Avec $6$ jetons, on arrive à une disposition stable. Avec $4$ jetons, on tourne sans fin entre trois dispositions.

  > **2. Démarche.** On regarde ce que devient chaque marche de l’escalier.

  **Étape 1 : les anciens tas.** Les tas de $1$, $2$, …, $p$ jetons deviennent des tas de $0$, $1$, …, $p - 1$ jetons. Le premier disparaît.

  **Étape 2 : le nouveau tas.** Il y avait $p$ tas : le nouveau tas a $p$ jetons.

  **Conclusion.** On retrouve des tas de $1$, $2$, …, $p$ jetons : l’escalier est stable.

  > **3. Démarche.** On compte les tas de $j$ jetons après une étape, de deux façons.

  **Étape 1 : d’où viennent les tas de $j$ jetons ?** Après l’étape, ce sont :

  - les anciens tas de $j + 1$ jetons, qui ont perdu un jeton : il y en a $c_{j + 1}$ ;
  - le nouveau tas, si $j = p$, car il contient un jeton de chacun des $p$ tas.

  **Étape 2 : utiliser la stabilité.** La disposition n’a pas changé : le nombre de tas de $j$ jetons après l’étape est toujours $c_j$.

  **Conclusion.** Si $j \neq p$, on a $c_j = c_{j + 1}$. Si $j = p$, on a $c_p = c_{p + 1} + 1$.

  > **4. Démarche.** On part des très grands tas, qui n’existent pas, et on redescend.

  **Étape 1 : au-dessus de $p$.** Aucun tas n’a plus de $N$ jetons, donc $c_j = 0$ pour $j > N$. Or, pour $j > p$, la question 3 donne $c_j = c_{j + 1}$ : tous ces nombres sont égaux. Donc $c_{p + 1} = c_{p + 2} = \cdots = 0$.

  **Étape 2 : au niveau $p$.** $c_p = c_{p + 1} + 1 = 1$.

  **Étape 3 : en dessous de $p$.** Pour $j < p$, on a $c_j = c_{j + 1}$. En redescendant de $p$ à $1$, on obtient $c_{p - 1} = 1$, puis $c_{p - 2} = 1$, …, puis $c_1 = 1$.

  **Conclusion.** Il y a exactement un tas de chaque taille, de $1$ à $p$ : c’est un escalier. Avec la question 2, les dispositions stables sont exactement les escaliers.

  > **5. Démarche.** Un escalier de hauteur $p$ contient $1 + 2 + \cdots + p = \dfrac{p(p + 1)}{2}$ jetons. On cherche si $2\,016$ et $2\,027$ ont cette forme.

  - Pour $p = 63$ : $\dfrac{63 \times 64}{2} = 2\,016$.
  - Pour $p = 64$ : $\dfrac{64 \times 65}{2} = 2\,080$.

  Le nombre $2\,027$ est strictement compris entre deux valeurs consécutives : il n’a pas cette forme.

  **Conclusion.** Avec $2\,016$ jetons, l’escalier de hauteur $63$ est stable. Avec $2\,027$ jetons, il n’existe aucune disposition stable.

  > **6. Démarche.** On utilise le principe des tiroirs : le nombre de dispositions est fini, mais le jeu ne s’arrête jamais.

  **Étape 1 : un nombre fini de dispositions.** Avec $N$ jetons, il y a au plus $N$ tas, et chacun contient au plus $N$ jetons. Il n’y a donc qu’un nombre fini de dispositions possibles.

  **Étape 2 : une répétition.** Le nombre d’étapes est infini. Une même disposition apparaît donc au moins deux fois.

  **Étape 3 : une boucle.** La règle ne laisse aucun choix : la même disposition donne toujours la même suite. À partir de la répétition, le jeu refait sans fin le même parcours.

  **Étape 4 : avec $2\,027$ jetons.** Aucune disposition n’est stable, donc la boucle contient au moins deux dispositions différentes.

  **Conclusion.** Le jeu entre toujours dans une boucle. Avec $2\,027$ jetons, il ne se fige jamais.

  > **7. Démarche.** On suppose que cette disposition vient d’une autre, et on regarde quel tas est le nouveau.

  **Étape 1 : le nouveau tas.** Dans $(1\,;\,1\,;\,1\,;\,1)$, tous les tas ont $1$ jeton. Le nouveau tas a donc $1$ jeton : à l’étape précédente, il n’y avait qu’**un seul** tas.

  **Étape 2 : la contradiction.** Ce tas contenait les $4$ jetons. Or $(4)$ devient $(3\,;\,1)$, et non $(1\,;\,1\,;\,1\,;\,1)$.

  **Conclusion.** La disposition $(1\,;\,1\,;\,1\,;\,1)$ ne peut être qu’une disposition de départ.

  **À retenir.** Pour étudier un procédé répété, on cherche trois choses : ce qui est **stable**, ce qui **boucle** et ce qui est **inaccessible**. Le comptage « avant et après » de la question 3 est l’outil central.
---
