---
titre: Écrire et utiliser la contraposée
type: application
notion: Contraposée
difficulte: Moyen
ordre: 5

enonce: |
  1. Écrire la contraposée de chaque implication.
     - **a.** « S’il pleut, alors le sol est mouillé. »
     - **b.** Pour tout entier $n$ : « $n^2$ impair $\Rightarrow$ $n$ impair ».
     - **c.** Pour tout réel $x$ : « $x \neq 1 \Rightarrow x^2 \neq 1$ ».
  2. L’implication **c** est-elle vraie ? Utiliser sa contraposée.
  3. Démontrer l’implication **b** en démontrant sa contraposée.
  4. Soient $a$ et $b$ deux réels. Démontrer par contraposée que si $a + b > 2$, alors $a > 1$ ou $b > 1$.

indices:
  - |
    La contraposée de $P \Rightarrow Q$ est $\text{non}(Q) \Rightarrow \text{non}(P)$ : on nie les deux parties et on les échange. La négation de « $a > 1$ ou $b > 1$ » est « $a \leq 1$ et $b \leq 1$ ».
  - |
    Question 2 : la contraposée de **c** est « $x^2 = 1 \Rightarrow x = 1$ » ; pense à $x = -1$. Question 3 : écris un entier pair sous la forme $n = 2k$.

correction: |
  > **1. Démarche.** On nie chaque partie, puis on les échange.

  La contraposée de « $P \Rightarrow Q$ » est « $\text{non}(Q) \Rightarrow \text{non}(P)$ ».

  **1.a.** « Si le sol n’est pas mouillé, alors il ne pleut pas. »

  **1.b.** La négation de « impair » est « pair » : « $n$ pair $\Rightarrow$ $n^2$ pair ».

  **1.c.** La négation de « $\neq$ » est « $=$ » : « $x^2 = 1 \Rightarrow x = 1$ ».

  > **2. Démarche.** Une implication et sa contraposée sont vraies ou fausses en même temps.

  **Étape 1 : la contraposée.** « $x^2 = 1 \Rightarrow x = 1$ » est fausse : pour $x = -1$, $x^2 = 1$, mais $x \neq 1$.

  **Étape 2 : l’implication.** Une implication et sa contraposée ont la même valeur de vérité.

  **Conclusion.** L’implication **c** est fausse.

  *Vérification :* $x = -1$ vérifie $x \neq 1$, et pourtant $x^2 = 1$.

  > **3. Démarche.** On démontre « $n$ pair $\Rightarrow$ $n^2$ pair », plus facile car « pair » donne une écriture de $n$.

  **Étape 1 : la contraposée.** On démontre « $n$ pair $\Rightarrow$ $n^2$ pair ».

  **Étape 2 : démonstration.** On suppose que $n$ est pair : $n = 2k$, avec $k$ entier. Alors :

  $$
  \begin{aligned}
  n^2 &= (2k)^2 \\
  &= 4k^2 \\
  &= 2 \times (2k^2).
  \end{aligned}
  $$

  $2k^2$ est un entier, donc $n^2$ est pair.

  **Conclusion.** La contraposée est vraie, donc l’implication « $n^2$ impair $\Rightarrow$ $n$ impair » est vraie.

  > **4. Démarche.** La contraposée est « si $a \leq 1$ et $b \leq 1$, alors $a + b \leq 2$ ».

  **Étape 1 : la contraposée.** La négation de « $a > 1$ ou $b > 1$ » est « $a \leq 1$ et $b \leq 1$ ». La négation de « $a + b > 2$ » est « $a + b \leq 2$ ». La contraposée est donc : « si $a \leq 1$ et $b \leq 1$, alors $a + b \leq 2$ ».

  **Étape 2 : démonstration.** On suppose que $a \leq 1$ et $b \leq 1$. On additionne ces deux inégalités : $a + b \leq 2$.

  **Conclusion.** La contraposée est vraie, donc : si $a + b > 2$, alors $a > 1$ ou $b > 1$.

  **À retenir.** On passe par la contraposée quand la négation de la conclusion donne une information plus facile à utiliser que l’hypothèse.
---
