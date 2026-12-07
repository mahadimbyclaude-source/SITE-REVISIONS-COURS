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

  - Rouge : $10 - 3 = 7$ ;
  - vert : $2 - 3 = -1$ ;
  - blanc : $0 - 3 = -3$.

  $X$ prend les valeurs $-3$, $-1$ et $7$.

  > **2. Démarche.** On cherche les couleurs qui donnent les valeurs décrites, puis on le dit en mots.

  - $\{X = 7\}$ : « le joueur gagne $7$ € », c’est-à-dire « la roue s’arrête sur le rouge ».
  - $\{X > 0\}$ : « le joueur gagne de l’argent » ; ici, c’est le même événement que $\{X = 7\}$.
  - $\{X \leq -1\}$ : « le joueur perd au moins $1$ € », c’est-à-dire « la roue s’arrête sur un vert ou un blanc ».

  > **3. Démarche.** Perdre de l’argent, c’est avoir un gain négatif. Pour « au plus », on passe de la perte au gain, ce qui change le sens de l’inégalité.

  - « Le joueur perd de l’argent » : $\{X < 0\}$.
  - « Le joueur perd au plus $1$ € » : son gain vaut au moins $-1$, soit $\{X \geq -1\}$.

  > **4. Démarche.** Les secteurs sont identiques, donc équiprobables : on compte les secteurs favorables sur $8$.

  $$
  P(X = 7) = \frac{1}{8}, \qquad P(X \leq -1) = \frac{3 + 4}{8} = \frac{7}{8}, \qquad P(X \geq -1) = \frac{1 + 3}{8} = \frac{1}{2}.
  $$

  **À retenir.** Une perte est un gain négatif. « Au moins » se traduit par $\geq$ et « au plus » par $\leq$, mais attention au sens quand on parle de pertes : « perdre au plus $1$ € » s’écrit $X \geq -1$.
---
