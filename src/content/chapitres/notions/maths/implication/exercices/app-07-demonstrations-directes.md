---
titre: Démonstrations directes
type: application
notion: Raisonnements
difficulte: Moyen
ordre: 7

enonce: |
  Démontrer chaque résultat par un raisonnement direct.

  1. Pour tous réels $x$ et $y$, $x^2 + y^2 \geq 2xy$.
  2. Pour tout entier naturel $n$, si $n$ est impair, alors $n^2 - 1$ est divisible par $8$.
  3. Pour tous réels positifs $a$ et $b$, si $a \leq b$, alors $a^2 \leq b^2$. La réciproque est-elle vraie pour des réels positifs ? pour des réels quelconques ?

indices:
  - |
    Question 1 : étudie le signe de la différence $x^2 + y^2 - 2xy$. Question 2 : écris $n = 2k + 1$, puis factorise $n^2 - 1$.
  - |
    Question 2 : parmi $k$ et $k + 1$, l’un est pair. Question 3 : $b^2 - a^2 = (b - a)(b + a)$. Pour la réciproque, raisonne par contraposée.

correction: |
  > **1. Démarche.** On étudie le signe de la différence et on reconnaît une identité remarquable.

  Soient $x$ et $y$ deux réels : $x^2 + y^2 - 2xy = (x - y)^2 \geq 0$, donc $x^2 + y^2 \geq 2xy$.

  > **2. Démarche.** On suppose $n$ impair, on l’écrit $n = 2k + 1$, et on factorise.

  Supposons $n = 2k + 1$, avec $k$ entier naturel. Alors $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$. Parmi les deux entiers consécutifs $k$ et $k + 1$, l’un est pair : $k(k + 1) = 2m$ avec $m$ entier. Donc $n^2 - 1 = 8m$ est divisible par $8$.

  > **3. Démarche.** On factorise la différence des carrés ; pour la réciproque, on passe par la contraposée.

  Supposons $0 \leq a \leq b$. Alors $b^2 - a^2 = (b - a)(b + a)$, avec $b - a \geq 0$ et $b + a \geq 0$, donc $b^2 - a^2 \geq 0$.

  Réciproque, pour $a$ et $b$ positifs : « $a^2 \leq b^2 \Rightarrow a \leq b$ ». Sa contraposée est « $a > b \Rightarrow a^2 > b^2$ » : si $a > b \geq 0$, alors $a^2 - b^2 = (a - b)(a + b) > 0$ (car $a - b > 0$ et $a + b > 0$). La réciproque est donc vraie : sur les réels positifs, $a \leq b \iff a^2 \leq b^2$.

  Pour des réels quelconques, elle est fausse : $a = 1$ et $b = -2$ vérifient $a^2 = 1 \leq 4 = b^2$, mais $a > b$.

  **À retenir.** Pour comparer deux nombres, on étudie le signe de leur différence. Une hypothèse sur le signe (« réels positifs ») peut être indispensable pour qu’une équivalence soit vraie.
---
