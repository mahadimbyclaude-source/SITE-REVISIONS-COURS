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

  Soient $x$ et $y$ deux réels quelconques. On étudie le signe de la différence :

  $$
  \begin{aligned}
  x^2 + y^2 - 2xy &= (x - y)^2 \\
  &\geq 0.
  \end{aligned}
  $$

  **Conclusion.** $x^2 + y^2 \geq 2xy$ pour tous réels $x$ et $y$.

  > **2. Démarche.** On suppose $n$ impair, on l’écrit $n = 2k + 1$, et on factorise.

  **Étape 1 : hypothèse.** On suppose que $n$ est impair : $n = 2k + 1$, avec $k$ entier naturel.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  n^2 - 1 &= (2k + 1)^2 - 1 \\
  &= 4k^2 + 4k \\
  &= 4k(k + 1).
  \end{aligned}
  $$

  **Étape 3 : parité de $k(k + 1)$.** $k$ et $k + 1$ sont deux entiers consécutifs : l’un des deux est pair, donc $k(k + 1) = 2m$, avec $m$ entier. Ainsi $n^2 - 1 = 4 \times 2m = 8m$.

  **Conclusion.** Si $n$ est impair, alors $n^2 - 1$ est divisible par $8$.

  > **3. Démarche.** On factorise la différence des carrés ; pour la réciproque, on passe par la contraposée.

  **Étape 1 : l’implication.** On suppose que $0 \leq a \leq b$. On factorise :

  $$
  b^2 - a^2 = (b - a)(b + a).
  $$

  Or $b - a \geq 0$ et $b + a \geq 0$, donc $b^2 - a^2 \geq 0$, c’est-à-dire $a^2 \leq b^2$.

  **Étape 2 : la réciproque pour des réels positifs.** C’est « $a^2 \leq b^2 \Rightarrow a \leq b$ ». On démontre sa contraposée, « $a > b \Rightarrow a^2 > b^2$ ». On suppose que $a > b \geq 0$. Alors $a - b > 0$ et $a + b > 0$ :

  $$
  a^2 - b^2 = (a - b)(a + b) > 0.
  $$

  La contraposée est vraie, donc la réciproque est vraie.

  **Étape 3 : la réciproque pour des réels quelconques.** Pour $a = 1$ et $b = -2$, $a^2 = 1 \leq 4 = b^2$, mais $a > b$. Elle est fausse.

  **Conclusion.** Pour des réels positifs, $a \leq b \iff a^2 \leq b^2$. Pour des réels quelconques, la réciproque est fausse.

  **À retenir.** Pour comparer deux nombres, on étudie le signe de leur différence. Une hypothèse sur le signe (« réels positifs ») peut être indispensable pour qu’une équivalence soit vraie.
---
