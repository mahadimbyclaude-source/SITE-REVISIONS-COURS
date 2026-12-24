---
titre: Quantificateurs et suites
type: application
notion: Définitions
difficulte: Moyen
ordre: 9

enonce: |
  On considère la suite $(u_n)$ définie pour tout $n \in \N$ par $u_n = n^2 - 4n$.

  1. Calculer $u_0$, $u_1$, $u_2$, $u_3$, $u_4$ et $u_5$.
  2. Écrire avec des quantificateurs « $(u_n)$ est croissante » et sa négation. La suite $(u_n)$ est-elle croissante ?
  3. Montrer que $\forall n \geq 2,\ u_{n+1} \geq u_n$.
  4. Montrer que la suite $(u_n)$ est minorée.
  5. Montrer que $\exists N \in \N,\ \forall n \geq N,\ u_n > 100$, en donnant une valeur de $N$.

indices:
  - |
    Une suite est croissante si $\forall n \in \N,\ u_{n+1} \geq u_n$. Calcule $u_{n+1} - u_n$ en fonction de $n$.
  - |
    Question 4 : écris $n^2 - 4n$ sous forme canonique. Question 5 : calcule $u_{12}$ et $u_{13}$, puis utilise la question 3.

correction: |
  > **1. Démarche.** On remplace $n$ par chaque valeur.

  On remplace $n$ par chaque valeur dans $n^2 - 4n$. Par exemple, $u_3 = 9 - 12 = -3$.

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $u_n$ | $0$ | $-3$ | $-4$ | $-3$ | $0$ | $5$ |

  > **2. Démarche.** On écrit la définition, on la nie, puis on cherche un contre-exemple dans les valeurs calculées.

  **Étape 1 : définition.** « $(u_n)$ est croissante » : $\forall n \in \N,\ u_{n+1} \geq u_n$.

  **Étape 2 : négation.** $\exists n \in \N,\ u_{n+1} < u_n$.

  **Étape 3 : contre-exemple.** Pour $n = 0$, $u_1 = -3$ et $u_0 = 0$ : $u_1 < u_0$.

  **Conclusion.** La suite $(u_n)$ n’est pas croissante.

  > **3. Démarche.** On calcule la différence de deux termes consécutifs.

  **Étape 1 : différence.** Soit $n$ un entier naturel :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= (n + 1)^2 - 4(n + 1) - (n^2 - 4n) \\
  &= n^2 + 2n + 1 - 4n - 4 - n^2 + 4n \\
  &= 2n - 3.
  \end{aligned}
  $$

  **Étape 2 : signe.** Si $n \geq 2$, alors $2n \geq 4$ et $2n - 3 \geq 1 > 0$.

  **Conclusion.** $\forall n \geq 2,\ u_{n+1} \geq u_n$.

  > **4. Démarche.** La forme canonique donne un minorant qui ne dépend pas de $n$.

  **Étape 1 : forme canonique.** Soit $n$ un entier naturel :

  $$
  u_n = n^2 - 4n = (n - 2)^2 - 4.
  $$

  **Étape 2 : minorant.** $(n - 2)^2 \geq 0$, donc $u_n \geq -4$.

  **Conclusion.** $\forall n \in \N,\ u_n \geq -4$ : la suite est minorée par $-4$.

  *Remarque :* $u_2 = -4$, donc ce minorant est atteint.

  > **5. Démarche.** On cherche le premier terme qui dépasse $100$, puis on utilise la croissance à partir du rang $2$.

  **Étape 1 : recherche du rang.** $u_{12} = 144 - 48 = 96$ : ce n’est pas assez. $u_{13} = 169 - 52 = 117 > 100$.

  **Étape 2 : rangs suivants.** D’après la question 3, la suite est croissante à partir du rang $2$. Pour tout $n \geq 13$ :

  $$
  u_n \geq u_{13} = 117 > 100.
  $$

  **Conclusion.** $N = 13$ convient.

  **À retenir.** « Croissante » et « croissante à partir d’un certain rang » sont deux propriétés différentes ; la seconde s’écrit $\exists N \in \N,\ \forall n \geq N,\ u_{n+1} \geq u_n$.
---
