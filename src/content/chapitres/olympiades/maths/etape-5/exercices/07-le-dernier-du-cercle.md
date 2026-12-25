---
titre: Le dernier du cercle
type: olympiade
theme: Algorithmes
difficulte: Très difficile
duree_estimee: 55
ordre: 7
enonce: |
  Des élèves numérotés de $1$ à $n$ sont assis en cercle, dans l’ordre des numéros. On élimine un élève sur deux : l’élève $1$ reste, l’élève $2$ sort, l’élève $3$ reste, l’élève $4$ sort, et ainsi de suite. On continue à tourner, sans jamais s’arrêter, jusqu’à ce qu’il ne reste qu’un seul élève. On note $J(n)$ son numéro. Par exemple, $J(1) = 1$ et $J(5) = 3$.

  1. Vérifier que $J(5) = 3$, puis calculer $J(n)$ pour $n$ allant de $2$ à $8$.
  2. On suppose que $n$ est pair, $n = 2p$. Que se passe-t-il pendant le premier tour ? Montrer que $J(2p) = 2J(p) - 1$.
  3. En déduire que, si $n$ est une puissance de $2$, c’est l’élève $1$ qui reste.
  4. On écrit $n = 2^m + k$, avec $0 \leq k < 2^m$. En observant la situation après $k$ éliminations, montrer que $J(n) = 2k + 1$.
  5. Calculer $J(2\,027)$.
  6. Pour quelles valeurs de $n$ le dernier élève est-il celui qui porte le numéro $n$ ?
indices:
  - |
    Piste générale : après un tour complet avec $2p$ élèves, il en reste $p$, et c’est à nouveau l’élève $1$ qui « commence ». Les numéros restants sont $1$, $3$, $5$, … : comment retrouver l’ancien numéro à partir de la nouvelle place ?
  - |
    Plus précis : pour la question 4, après $k$ éliminations, il reste $2^m$ élèves. Les élèves sortis portent les numéros $2$, $4$, …, $2k$. Quel est l’élève qui se retrouve en première position ?
correction: |
  > **1. Démarche.** On suit le jeu en notant les élèves qui sortent.

  **Étape 1 : $n = 5$.** Sortent $2$, puis $4$. On saute $5$, donc $1$ sort. On saute $3$, donc $5$ sort. Il reste $3$.

  **Étape 2 : les autres valeurs.** On procède de la même façon :

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $J(n)$ | $1$ | $1$ | $3$ | $1$ | $3$ | $5$ | $7$ | $1$ |

  On remarque que $J(n)$ augmente de $2$ en $2$, et revient à $1$ pour $n = 2$, $4$ et $8$.

  > **2. Démarche.** On regarde qui reste après le premier tour, puis on renumérote les élèves restants.

  **Étape 1 : le premier tour.** Les élèves $2$, $4$, …, $2p$ sortent. Le dernier élève du tour, $2p$, est sorti : c’est donc à nouveau l’élève $1$ qui est épargné en premier.

  **Étape 2 : renuméroter.** Il reste les $p$ élèves $1$, $3$, $5$, …, $2p - 1$. On leur donne les nouveaux numéros $1$, $2$, $3$, …, $p$. L’élève de nouveau numéro $i$ avait l’ancien numéro $2i - 1$.

  **Étape 3 : conclure.** C’est exactement le même jeu avec $p$ élèves. Le gagnant a le nouveau numéro $J(p)$, donc l’ancien numéro $2J(p) - 1$.

  **Conclusion.** $J(2p) = 2J(p) - 1$.

  > **3. Démarche.** On applique la question 2 de proche en proche, à partir de $J(1) = 1$.

  Si $J(p) = 1$, alors $J(2p) = 2 \times 1 - 1 = 1$. Comme $J(1) = 1$, on a $J(2) = 1$, puis $J(4) = 1$, puis $J(8) = 1$, et ainsi de suite.

  **Conclusion.** Si $n$ est une puissance de $2$, l’élève $1$ reste le dernier.

  > **4. Démarche.** On élimine $k$ élèves pour arriver à une puissance de $2$. L’élève qui est alors « en première position » est le gagnant, d’après la question 3.

  **Étape 1 : après $k$ éliminations.** Les élèves sortis sont $2$, $4$, …, $2k$. C’est bien pendant le premier tour, car $2k < n$ : en effet, $k < 2^m$ donne $2k < 2^m + k = n$.

  **Étape 2 : la nouvelle situation.** Il reste $n - k = 2^m$ élèves. Le prochain élève épargné est celui qui suit $2k$ : c’est l’élève $2k + 1$. Il joue maintenant le rôle de l’élève $1$.

  **Étape 3 : conclure.** Avec $2^m$ élèves, celui qui est en première position gagne.

  **Conclusion.** $J(2^m + k) = 2k + 1$. On vérifie : $7 = 4 + 3$ donne $J(7) = 7$.

  > **5. Démarche.** On cherche la plus grande puissance de $2$ inférieure ou égale à $2\,027$.

  $2^{10} = 1\,024$ et $2^{11} = 2\,048$. Donc $2\,027 = 1\,024 + 1\,003$, avec $k = 1\,003$ :

  $$
  2 \times 1\,003 + 1 = 2\,007
  $$

  **Conclusion.** $J(2\,027) = 2\,007$.

  > **6. Démarche.** On résout $J(n) = n$ avec la formule de la question 4.

  $$
  \begin{aligned}
  & 2k + 1 = 2^m + k \\
  \iff\ & k = 2^m - 1
  \end{aligned}
  $$

  Cette valeur vérifie bien $0 \leq k < 2^m$. On obtient $n = 2^m + 2^m - 1 = 2^{m + 1} - 1$.

  **Conclusion.** Ce sont les nombres qui précèdent une puissance de $2$ : $1$, $3$, $7$, $15$, $31$, …

  **À retenir.** Résous d’abord le problème pour des nombres **agréables** (ici les puissances de $2$), puis ramène les autres cas à celui-là. C’est l’une des stratégies les plus efficaces aux olympiades.
---
