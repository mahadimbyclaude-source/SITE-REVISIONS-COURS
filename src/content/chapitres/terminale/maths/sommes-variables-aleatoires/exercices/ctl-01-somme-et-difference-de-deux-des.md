---
titre: Somme et différence de deux dés
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - sommes-variables-aleatoires
  - loi-binomiale
ordre: 1

enonce: |
  On lance un dé rouge et un dé vert, équilibrés. On note $X$ le résultat du dé rouge, $Y$ celui du dé vert, $S = X + Y$ et $D = X - Y$. On rappelle que $E(X) = 3,5$ et $V(X) = \dfrac{35}{12}$.

  1. Calculer $E(S)$, $V(S)$, $E(D)$ et $V(D)$, en justifiant.
  2. Déterminer la loi de $D$, puis vérifier le résultat de $E(D)$ obtenu à la question 1.
  3. On s’intéresse à l’événement $A$ : « la somme est inférieure ou égale à $3$, ou supérieure ou égale à $11$ ».
     1. Montrer que $A = \big\{|S - 7| \geq 4\big\}$.
     2. Majorer $P(A)$ avec l’inégalité de Bienaymé-Tchebychev.
     3. Calculer la valeur exacte de $P(A)$ et comparer.
  4. On répète $n$ fois le lancer des deux dés, de façon indépendante, et l’on note $M_n$ la moyenne des $n$ sommes obtenues.
     1. Donner $E(M_n)$ et $V(M_n)$.
     2. Déterminer une valeur de $n$ à partir de laquelle $P\big(|M_n - 7| \geq 0,5\big) \leq 0,01$.

indices:
  - |
    Les deux dés sont indépendants : les variances s’additionnent, aussi bien pour $X + Y$ que pour $X - Y$. Pour la loi de $D$, utilise le tableau à double entrée des $36$ couples.
  - |
    $|S - 7| \geq 4$ signifie $S \leq 3$ ou $S \geq 11$. $P(S \leq 3) = \dfrac{3}{36}$. Pour la question 4, $V(M_n) = \dfrac{V(S)}{n}$.

correction: |
  > **1. Démarche.** Linéarité pour les espérances, additivité des variances grâce à l’indépendance des deux dés (avec $V(-Y) = V(Y)$).

  **Étape 1 : espérances.** Par linéarité :

  $$
  \begin{aligned}
  E(S) &= E(X) + E(Y) \\
  &= 3{,}5 + 3{,}5 \\
  &= 7 \\
  E(D) &= E(X) - E(Y) \\
  &= 3{,}5 - 3{,}5 \\
  &= 0
  \end{aligned}
  $$

  **Étape 2 : variances.** Les deux dés sont indépendants, donc les variances s’ajoutent. Pour la différence, $V(-Y) = (-1)^2\,V(Y) = V(Y)$ :

  $$
  \begin{aligned}
  V(S) &= V(D) \\
  &= \frac{35}{12} + \frac{35}{12} \\
  &= \frac{35}{6}.
  \end{aligned}
  $$

  > **2. Démarche.** On compte, parmi les $36$ couples équiprobables, ceux qui donnent chaque valeur de $x - y$.

  **Étape 1 : compter les couples.** Parmi les $36$ couples équiprobables, la différence $x - y = 4$ est obtenue par exemple avec $(5\,;\,1)$ et $(6\,;\,2)$ : deux couples.

  **Étape 2 : loi de $D$.**

  | $d$ | $-5$ | $-4$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $36 \times P(D = d)$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |

  **Conclusion.** La loi est symétrique par rapport à $0$ : dans le calcul de l’espérance, les termes $d$ et $-d$ se compensent. On retrouve $E(D) = 0$.

  > **3. Démarche.** On traduit l’événement par un écart à l’espérance $7$, puis on compare la majoration à la valeur exacte.

  **3.a.** On retranche $7$ à chaque membre :

  $$
  \begin{aligned}
  S \leq 3 &\iff S - 7 \leq -4 \\
  S \geq 11 &\iff S - 7 \geq 4
  \end{aligned}
  $$

  L’un ou l’autre se produit exactement quand $|S - 7| \geq 4$. Donc $A = \big\{|S - 7| \geq 4\big\}$.

  **3.b.** Avec $\mu = 7$, $V(S) = \dfrac{35}{6}$ et $\delta = 4$ :

  $$
  P(A) \leq \frac{\frac{35}{6}}{4^2} = \frac{35}{96} \approx 0{,}365.
  $$

  **3.c.** Les sommes $2$ et $3$ sont obtenues avec $1 + 2 = 3$ couples, et les sommes $11$ et $12$ avec $2 + 1 = 3$ couples :

  $$
  P(A) = \frac{3 + 3}{36} = \frac{1}{6} \approx 0{,}167.
  $$

  La majoration est vraie, mais plus de deux fois trop grande.

  > **4. Démarche.** Les $n$ sommes forment un échantillon de la loi de $S$ ; inégalité de concentration avec $\delta = 0{,}5$.

  **4.a.** $M_n$ est la moyenne d’un échantillon de taille $n$ de la loi de $S$ : $E(M_n) = E(S) = 7$ et $V(M_n) = \dfrac{V(S)}{n} = \dfrac{35}{6n}$.

  **4.b.** Avec $\delta = 0{,}5$ et $\delta^2 = 0{,}25$ :

  $$
  P\big(|M_n - 7| \geq 0{,}5\big) \leq \frac{35}{6n \times 0{,}25} = \frac{70}{3n}.
  $$

  Il suffit que ce majorant ne dépasse pas $0{,}01$ :

  $$
  \frac{70}{3n} \leq 0{,}01 \iff n \geq \frac{7\,000}{3}.
  $$

  Or $\dfrac{7\,000}{3} \approx 2\,333{,}3$ : l’inégalité est garantie à partir de $n = 2\,334$ répétitions.

  **À retenir.** Pour des variables indépendantes, $V(X + Y) = V(X - Y) = V(X) + V(Y)$. L’inégalité de Bienaymé-Tchebychev s’applique à un événement de la forme « s’écarter d’au moins $\delta$ de l’espérance » : il faut parfois réécrire l’événement pour le mettre sous cette forme.
---
