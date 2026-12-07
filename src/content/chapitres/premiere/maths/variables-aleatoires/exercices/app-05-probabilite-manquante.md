---
titre: Une probabilité manquante
type: application
notion: Loi de probabilité
difficulte: Facile
ordre: 5

enonce: |
  1. Une variable aléatoire $X$ a la loi suivante, où $a$ est un réel :

     | $x_i$ | $-2$ | $0$ | $1$ | $3$ |
     | --- | --- | --- | --- | --- |
     | $P(X = x_i)$ | $0,15$ | $a$ | $0,25$ | $3a$ |

     1. Déterminer $a$.
     2. Calculer $P(X \geq 0)$, $P(X < 1)$ et $P(-2 < X \leq 1)$.
  2. Le tableau suivant peut-il être celui de la loi d’une variable aléatoire ? Justifier.

     | $y_i$ | $1$ | $2$ | $3$ |
     | --- | --- | --- | --- |
     | $P(Y = y_i)$ | $0,5$ | $0,6$ | $-0,1$ |

indices:
  - |
    La somme des probabilités d’une loi vaut $1$ : écris une équation d’inconnue $a$.
  - |
    Pour les inégalités, liste les valeurs de $X$ qui conviennent (attention aux inégalités strictes). Une probabilité est toujours comprise entre $0$ et $1$.

correction: |
  > **1.a. Démarche.** La somme des probabilités d’une loi vaut $1$ : cela donne une équation du premier degré en $a$.

  $$
  0,15 + a + 0,25 + 3a = 1 \iff 4a + 0,4 = 1 \iff 4a = 0,6 \iff a = 0,15.
  $$

  La loi est donc : $P(X = -2) = 0,15$, $P(X = 0) = 0,15$, $P(X = 1) = 0,25$ et $P(X = 3) = 0,45$. Toutes ces valeurs sont bien entre $0$ et $1$.

  > **1.b. Démarche.** Pour chaque événement, on repère les valeurs de $X$ qui le réalisent, puis on additionne leurs probabilités.

  - $\{X \geq 0\}$ : valeurs $0$, $1$ et $3$, donc $P(X \geq 0) = 0,15 + 0,25 + 0,45 = 0,85$ (ou $1 - P(X = -2)$).
  - $\{X < 1\}$ : valeurs $-2$ et $0$ ($1$ est exclu), donc $P(X < 1) = 0,15 + 0,15 = 0,3$.
  - $\{-2 < X \leq 1\}$ : valeurs $0$ et $1$ ($-2$ est exclu), donc $P(-2 < X \leq 1) = 0,15 + 0,25 = 0,4$.

  > **2. Démarche.** On vérifie les deux conditions d’une loi : chaque probabilité est entre $0$ et $1$, et leur somme vaut $1$.

  La somme vaut bien $0,5 + 0,6 - 0,1 = 1$, mais $-0,1$ n’est pas une probabilité (elle est négative). Ce tableau n’est pas celui d’une loi de probabilité.

  **À retenir.** Une loi de probabilité est formée de nombres compris entre $0$ et $1$ dont la somme vaut $1$. Pour une inégalité stricte, la valeur frontière est exclue.
---
