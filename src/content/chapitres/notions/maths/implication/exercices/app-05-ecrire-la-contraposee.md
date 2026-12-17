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

  - **a.** « Si le sol n’est pas mouillé, alors il ne pleut pas. »
  - **b.** « $n$ pair $\Rightarrow$ $n^2$ pair ».
  - **c.** « $x^2 = 1 \Rightarrow x = 1$ ».

  > **2. Démarche.** Une implication et sa contraposée sont vraies ou fausses en même temps.

  La contraposée « $x^2 = 1 \Rightarrow x = 1$ » est fausse : $x = -1$ vérifie $x^2 = 1$ mais $x \neq 1$. Donc **c** est fausse aussi. On le vérifie directement : $x = -1$ vérifie $x \neq 1$, mais $x^2 = 1$.

  > **3. Démarche.** On démontre « $n$ pair $\Rightarrow$ $n^2$ pair », plus facile car « pair » donne une écriture de $n$.

  Supposons $n$ pair : $n = 2k$ avec $k$ entier. Alors $n^2 = 4k^2 = 2(2k^2)$ est pair. La contraposée est vraie, donc **b** est vraie.

  > **4. Démarche.** La contraposée est « si $a \leq 1$ et $b \leq 1$, alors $a + b \leq 2$ ».

  Supposons $a \leq 1$ et $b \leq 1$. En additionnant ces inégalités, $a + b \leq 2$. La contraposée est démontrée, donc l’implication de départ est vraie.

  **À retenir.** On passe par la contraposée quand la négation de la conclusion donne une information plus facile à utiliser que l’hypothèse.
---
