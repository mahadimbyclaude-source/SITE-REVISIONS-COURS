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

  $u_0 = 0$, $u_1 = -3$, $u_2 = -4$, $u_3 = -3$, $u_4 = 0$ et $u_5 = 5$.

  > **2. Démarche.** On écrit la définition, on la nie, puis on cherche un contre-exemple dans les valeurs calculées.

  « $(u_n)$ est croissante » s’écrit $\forall n \in \N,\ u_{n+1} \geq u_n$. Sa négation est $\exists n \in \N,\ u_{n+1} < u_n$. Pour $n = 0$ : $u_1 = -3 < 0 = u_0$. La suite n’est donc pas croissante.

  > **3. Démarche.** On calcule la différence de deux termes consécutifs.

  Soit $n \in \N$ : $u_{n+1} - u_n = (n + 1)^2 - 4(n + 1) - n^2 + 4n = 2n - 3$. Si $n \geq 2$, alors $2n - 3 \geq 1 > 0$, donc $u_{n+1} \geq u_n$.

  > **4. Démarche.** La forme canonique donne un minorant qui ne dépend pas de $n$.

  Soit $n \in \N$ : $u_n = (n - 2)^2 - 4 \geq -4$. Donc $\forall n \in \N,\ u_n \geq -4$ : la suite est minorée par $-4$ (et ce minorant est atteint pour $n = 2$).

  > **5. Démarche.** On cherche le premier terme qui dépasse $100$, puis on utilise la croissance à partir du rang $2$.

  $u_{12} = 144 - 48 = 96$ et $u_{13} = 169 - 52 = 117$. D’après la question 3, la suite est croissante à partir du rang $2$, donc pour tout $n \geq 13$, $u_n \geq u_{13} = 117 > 100$. On peut prendre $N = 13$.

  **À retenir.** « Croissante » et « croissante à partir d’un certain rang » sont deux propriétés différentes ; la seconde s’écrit $\exists N \in \N,\ \forall n \geq N,\ u_{n+1} \geq u_n$.
---
