---
titre: La roue de loterie
type: application
notion: Variable aléatoire et notations
difficulte: Facile
ordre: 1

enonce: |
  Une roue de loterie est partagée en $8$ secteurs identiques : $1$ rouge, $3$ verts et $4$ blancs. Le joueur paie $3$ € pour faire tourner la roue. Il reçoit $10$ € si la roue s’arrête sur le rouge, $2$ € sur un vert, et rien sur un blanc. On note $X$ le gain algébrique du joueur (somme reçue moins mise).

  1. Quelles valeurs la variable aléatoire $X$ peut-elle prendre ?
  2. Traduire par une phrase les événements $\{X = 7\}$, $\{X > 0\}$ et $\{X \leq -1\}$.
  3. Écrire à l’aide de $X$ les événements « le joueur perd de l’argent » et « le joueur perd au plus $1$ € ».
  4. Calculer $P(X = 7)$, $P(X \leq -1)$ et $P(X \geq -1)$.

indices:
  - |
    Pour chaque couleur, gain = somme reçue $-\,3$. Une perte de $1$ € correspond à $X = -1$.
  - |
    « Perdre au plus $1$ € », c’est perdre $0$ € ou $1$ €, ou même gagner : le gain est supérieur ou égal à $-1$. Les probabilités se calculent en comptant les secteurs sur $8$.

correction: |
  > **1. Démarche.** On calcule le gain pour chaque couleur : somme reçue moins mise.

  Le joueur paie toujours $3$ €, donc $X = (\text{somme reçue}) - 3$. On calcule cette différence pour chaque couleur :

  - si la roue s’arrête sur le rouge, il reçoit $10$ € : $X = 10 - 3 = 7$ ;
  - si elle s’arrête sur un vert, il reçoit $2$ € : $X = 2 - 3 = -1$ ;
  - si elle s’arrête sur un blanc, il ne reçoit rien : $X = 0 - 3 = -3$.

  **Conclusion.** La variable aléatoire $X$ prend les valeurs $-3$, $-1$ et $7$.

  > **2. Démarche.** On cherche les couleurs qui donnent les valeurs décrites, puis on le dit en mots.

  - $\{X = 7\}$ : la valeur $7$ n’est obtenue qu’avec le rouge. L’événement se traduit par « le joueur gagne $7$ € », c’est-à-dire « la roue s’arrête sur le rouge ».
  - $\{X > 0\}$ : la seule valeur strictement positive de $X$ est $7$. L’événement se traduit par « le joueur gagne de l’argent » ; ici, c’est le même événement que $\{X = 7\}$.
  - $\{X \leq -1\}$ : les valeurs inférieures ou égales à $-1$ sont $-1$ et $-3$. L’événement se traduit par « le joueur perd au moins $1$ € », c’est-à-dire « la roue s’arrête sur un vert ou sur un blanc ».

  > **3. Démarche.** Perdre de l’argent, c’est avoir un gain négatif. Pour « au plus », on passe de la perte au gain, ce qui change le sens de l’inégalité.

  - « Le joueur perd de l’argent » signifie que son gain est strictement négatif : c’est l’événement $\{X < 0\}$.
  - « Le joueur perd au plus $1$ € » signifie que son gain ne descend pas en dessous de $-1$ : c’est l’événement $\{X \geq -1\}$. Il contient aussi le cas où le joueur gagne de l’argent, car alors il ne perd rien.

  > **4. Démarche.** Les secteurs sont identiques, donc équiprobables : on compte les secteurs favorables sur $8$.

  Il y a $8$ secteurs identiques : $1$ rouge, $3$ verts et $4$ blancs. La probabilité d’un événement est le nombre de secteurs favorables divisé par $8$.

  **Étape 1 : $P(X = 7)$.** Un seul secteur convient, le rouge :

  $$
  P(X = 7) = \frac{1}{8}.
  $$

  **Étape 2 : $P(X \leq -1)$.** Les $3$ secteurs verts et les $4$ secteurs blancs conviennent :

  $$
  P(X \leq -1) = \frac{3 + 4}{8} = \frac{7}{8}.
  $$

  **Étape 3 : $P(X \geq -1)$.** Le secteur rouge et les $3$ secteurs verts conviennent :

  $$
  \begin{aligned}
  P(X \geq -1) &= \frac{1 + 3}{8} \\
  &= \frac{4}{8} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  *Vérification :* $\{X \leq -1\}$ est le contraire de $\{X = 7\}$, et on a bien $\dfrac{7}{8} + \dfrac{1}{8} = 1$.

  **Conclusion.** $P(X = 7) = \dfrac{1}{8}$, $P(X \leq -1) = \dfrac{7}{8}$ et $P(X \geq -1) = \dfrac{1}{2}$.

  **À retenir.** Une perte est un gain négatif. « Au moins » se traduit par $\geq$ et « au plus » par $\leq$, mais attention au sens quand on parle de pertes : « perdre au plus $1$ € » s’écrit $X \geq -1$.
---
