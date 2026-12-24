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

  **Étape 1 : équation.** La somme des quatre probabilités vaut $1$ :

  $$
  \begin{aligned}
  & 0{,}15 + a + 0{,}25 + 3a = 1 \\
  \iff\ & 4a + 0{,}4 = 1 \\
  \iff\ & 4a = 0{,}6 \\
  \iff\ & a = 0{,}15.
  \end{aligned}
  $$

  **Étape 2 : loi complète.** On remplace $a$ par $0{,}15$, et $3a$ par $3 \times 0{,}15 = 0{,}45$ :

  | $x_i$ | $-2$ | $0$ | $1$ | $3$ |
  | --- | --- | --- | --- | --- |
  | $P(X = x_i)$ | $0{,}15$ | $0{,}15$ | $0{,}25$ | $0{,}45$ |

  Toutes ces valeurs sont comprises entre $0$ et $1$ : la valeur trouvée est acceptable.

  **Conclusion.** $a = 0{,}15$.

  > **1.b. Démarche.** Pour chaque événement, on repère les valeurs de $X$ qui le réalisent, puis on additionne leurs probabilités.

  - $\{X \geq 0\}$ est réalisé par les valeurs $0$, $1$ et $3$ :

    $$
    \begin{aligned}
    P(X \geq 0) &= 0{,}15 + 0{,}25 + 0{,}45 \\
    &= 0{,}85.
    \end{aligned}
    $$

    *Autre méthode :* $P(X \geq 0) = 1 - P(X = -2) = 1 - 0{,}15 = 0{,}85$.

  - $\{X < 1\}$ est réalisé par les valeurs $-2$ et $0$ ; la valeur $1$ est exclue, car l’inégalité est stricte :

    $$
    P(X < 1) = 0{,}15 + 0{,}15 = 0{,}3.
    $$

  - $\{-2 < X \leq 1\}$ est réalisé par les valeurs $0$ et $1$ ; la valeur $-2$ est exclue et la valeur $1$ est acceptée :

    $$
    \begin{aligned}
    P(-2 < X \leq 1) &= 0{,}15 + 0{,}25 \\
    &= 0{,}4.
    \end{aligned}
    $$

  > **2. Démarche.** On vérifie les deux conditions d’une loi : chaque probabilité est entre $0$ et $1$, et leur somme vaut $1$.

  **Étape 1 : la somme.** $0{,}5 + 0{,}6 + (-0{,}1) = 1$ : cette condition est vérifiée.

  **Étape 2 : chaque valeur.** La troisième valeur est $-0{,}1$, qui est négative. Or une probabilité est toujours comprise entre $0$ et $1$ : cette condition n’est pas vérifiée.

  **Conclusion.** Ce tableau n’est pas celui d’une loi de probabilité, même si la somme vaut $1$ : les **deux** conditions sont nécessaires.

  **À retenir.** Une loi de probabilité est formée de nombres compris entre $0$ et $1$ dont la somme vaut $1$. Pour une inégalité stricte, la valeur frontière est exclue.
---
