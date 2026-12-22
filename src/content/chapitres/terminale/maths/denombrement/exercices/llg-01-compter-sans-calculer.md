---
titre: Compter sans calculer
type: llg
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - denombrement
  - sommes-variables-aleatoires
ordre: 1
enonce: |
  Soit $n \geq 1$ un entier et $E$ un ensemble à $n$ éléments. On attend dans chaque question une justification, et si possible un raisonnement plutôt qu’un calcul.

  1. Combien y a-t-il de couples $(A\,;\,B)$ de parties de $E$ telles que $A \subset B$ ? En déduire, sans la formule du binôme, la valeur de $\displaystyle\sum_{k=0}^{n} \binom{n}{k}2^k$.
  2. Combien y a-t-il de triplets $(A\,;\,B\,;\,C)$ de parties de $E$ telles que $A \cup B \cup C = E$ ?
  3. On choisit au hasard, indépendamment, deux parties $A$ et $B$ de $E$ (toutes les parties sont équiprobables). Quel est, en moyenne, le nombre d’éléments de $A \cap B$ ?
  4. Un professeur répartit $n$ exercices différents entre trois élèves. Combien y a-t-il de répartitions où chaque élève reçoit au moins un exercice ?
  5. Montrer que $E$ a autant de parties ayant un nombre pair d’éléments que de parties ayant un nombre impair d’éléments.
indices:
  - |
    Piste générale : au lieu de choisir les parties l’une après l’autre, passe en revue les éléments de $E$ un par un. Pour chaque élément, combien y a-t-il de situations possibles ?
  - |
    Plus précis : pour 1, un élément est dans $A$ et $B$, ou seulement dans $B$, ou dans aucun des deux. Pour 3, écris le nombre d’éléments de $A \cap B$ comme une somme de variables qui valent $0$ ou $1$. Pour 5, fixe un élément $x$ de $E$ et associe à chaque partie celle que l’on obtient en ajoutant ou en retirant $x$.
correction: |
  > **1. Démarche.** Choisir $(A\,;\,B)$ revient à décider, pour chaque élément de $E$, où il se trouve. Ces choix sont indépendants : on les multiplie. Un second comptage, selon la taille de $B$, donne la somme.

  La condition $A \subset B$ interdit à un élément d’être dans $A$ sans être dans $B$. Pour chaque élément, il reste $3$ possibilités : dans $A$ et dans $B$, dans $B$ seulement, ou dans aucune des deux. Pour les $n$ éléments, d’après le principe multiplicatif, il y a $3^n$ couples.

  **Autre comptage.** On choisit d’abord $B$. Il y a $\dbinom{n}{k}$ parties $B$ à $k$ éléments, et chacune contient $2^k$ parties $A$. En ajoutant pour toutes les valeurs de $k$, on trouve $\displaystyle\sum_{k=0}^{n} \binom{n}{k}2^k$ couples. Les deux comptages portent sur le même ensemble, donc

  $$
  \sum_{k=0}^{n} \binom{n}{k}2^k = 3^n.
  $$

  > **2. Démarche.** On raisonne encore élément par élément : la condition $A \cup B \cup C = E$ signifie que chaque élément est dans au moins une des trois parties.

  Pour chacune des trois parties, un élément est dedans ou dehors, soit $2 \times 2 \times 2 = 8$ situations. Une seule est interdite : être dans aucune des trois. Il reste $7$ possibilités par élément, donc $7^n$ triplets.

  > **3. Démarche.** Le nombre d’éléments de $A \cap B$ est une somme de variables qui valent $0$ ou $1$, une par élément de $E$. L’espérance d’une somme est la somme des espérances.

  On note $x_1$, …, $x_n$ les éléments de $E$. Pour chaque $i$, soit $X_i$ la variable aléatoire qui vaut $1$ si $x_i \in A \cap B$ et $0$ sinon. Alors $\mathrm{Card}(A \cap B) = X_1 + \cdots + X_n$.

  Parmi les $2^n$ parties de $E$, celles qui contiennent $x_i$ sont au nombre de $2^{n-1}$ (on choisit librement les autres éléments) : la probabilité que $x_i \in A$ est $\dfrac{1}{2}$. De même pour $B$. Les choix étant indépendants, $P(X_i = 1) = \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$, donc $E(X_i) = \dfrac{1}{4}$. Par linéarité de l’espérance :

  $$
  E(X_1 + \cdots + X_n) = \frac{n}{4}.
  $$

  En moyenne, $A \cap B$ contient $\dfrac{n}{4}$ éléments.

  > **4. Démarche.** On compte toutes les répartitions, puis on enlève celles où un élève n’a rien. Attention à ne pas enlever deux fois les mêmes.

  Chaque exercice est donné à l’un des trois élèves : il y a $3^n$ répartitions au total.

  - Un élève donné ne reçoit rien dans $2^n$ répartitions (les exercices vont aux deux autres). Pour les trois élèves, cela fait $3 \times 2^n$.
  - Mais une répartition où **deux** élèves ne reçoivent rien, c’est-à-dire où tout va à un seul élève, a été comptée deux fois. Il y en a $3$.
  - Il est impossible que les trois élèves n’aient rien, car $n \geq 1$.

  Il y a donc $3 \times 2^n - 3$ répartitions où au moins un élève n’a rien, et le nombre cherché est

  $$
  3^n - (3 \times 2^n - 3) = 3^n - 3 \times 2^n + 3.
  $$

  Vérification : pour $n = 2$, $9 - 12 + 3 = 0$, ce qui est normal (deux exercices pour trois élèves). Pour $n = 3$, $27 - 24 + 3 = 6 = 3!$ : chacun reçoit exactement un exercice.

  > **5. Démarche.** On associe les parties deux par deux, une paire et une impaire, avec une opération qui change la parité et que l’on peut défaire.

  Comme $n \geq 1$, on peut fixer un élément $x$ de $E$. À chaque partie $A$ de $E$, on associe la partie $A'$ obtenue

  - en ajoutant $x$ si $x \notin A$,
  - en retirant $x$ si $x \in A$.

  Le nombre d’éléments change de $1$, donc $A$ et $A'$ n’ont pas la même parité. De plus, en appliquant la même opération à $A'$, on retrouve $A$. Les parties de $E$ sont ainsi réparties en couples formés d’une partie de cardinal pair et d’une partie de cardinal impair. Il y en a donc autant de chaque sorte, c’est-à-dire $\dfrac{2^n}{2} = 2^{n-1}$.

  En regroupant les parties par nombre d’éléments, cela se traduit par

  $$
  \binom{n}{0} - \binom{n}{1} + \binom{n}{2} - \cdots + (-1)^n\binom{n}{n} = 0.
  $$

  **À retenir.** Trois façons de compter sans calcul : passer en revue les éléments plutôt que les parties, compter le même ensemble de deux façons, et associer les objets deux par deux. Pour une moyenne, écrire la quantité comme une somme de variables qui valent $0$ ou $1$ évite presque toujours de déterminer la loi.
---
