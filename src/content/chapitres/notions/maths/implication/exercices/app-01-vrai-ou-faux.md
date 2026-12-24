---
titre: Une implication et sa réciproque
type: application
notion: Implication
difficulte: Facile
ordre: 1

enonce: |
  Pour chaque implication, où $x$ désigne un réel quelconque, dire si elle est vraie ou fausse. Écrire ensuite sa réciproque, et dire si elle est vraie ou fausse.

  1. $x = 3 \Rightarrow x^2 = 9$
  2. $x > 1 \Rightarrow x^2 > 1$
  3. $x^2 < 4 \Rightarrow x < 2$
  4. $x(x - 1) = 0 \Rightarrow x = 1$
  5. $x \geq 0 \Rightarrow \sqrt{x^2} = x$

indices:
  - |
    Une implication « pour tout $x$ » est fausse s’il existe un $x$ qui vérifie la première partie mais pas la seconde. La réciproque de $P \Rightarrow Q$ est $Q \Rightarrow P$.
  - |
    Pense aux nombres négatifs : $x = -3$, $x = -2$. Pour la question 5, $\sqrt{x^2}$ est toujours positif.

correction: |
  > **1. Démarche.** On suppose la première partie vraie, et on regarde si la seconde suit.

  **Implication.** Si $x = 3$, alors $x^2 = 3^2 = 9$ : elle est vraie.

  **Réciproque.** « $x^2 = 9 \Rightarrow x = 3$ ». Pour $x = -3$, $x^2 = 9$, mais $x \neq 3$. Elle est fausse.

  > **2. Démarche.** On multiplie des inégalités entre nombres positifs.

  **Implication.** Si $x > 1$, on multiplie par $x$, qui est strictement positif : $x^2 > x$. Or $x > 1$, donc $x^2 > 1$. Elle est vraie.

  **Réciproque.** « $x^2 > 1 \Rightarrow x > 1$ ». Pour $x = -2$, $x^2 = 4 > 1$, mais $-2 < 1$. Elle est fausse.

  > **3. Démarche.** On résout $x^2 < 4$.

  **Implication.** $x^2 < 4 \iff -2 < x < 2$. Si $x^2 < 4$, on a donc en particulier $x < 2$. Elle est vraie.

  **Réciproque.** « $x < 2 \Rightarrow x^2 < 4$ ». Pour $x = -3$, $-3 < 2$, mais $x^2 = 9 > 4$. Elle est fausse.

  > **4. Démarche.** Un produit nul a deux possibilités.

  **Implication.** $x(x - 1) = 0 \iff (x = 0 \text{ ou } x = 1)$. Pour $x = 0$, le produit est nul, mais $x \neq 1$. Elle est fausse.

  **Réciproque.** « $x = 1 \Rightarrow x(x - 1) = 0$ ». Si $x = 1$, le produit est $1 \times 0 = 0$. Elle est vraie.

  > **5. Démarche.** On utilise $\sqrt{x^2} = |x|$.

  **Implication.** Pour tout réel $x$, $\sqrt{x^2} = |x|$. Si $x \geq 0$, alors $|x| = x$, donc $\sqrt{x^2} = x$. Elle est vraie.

  **Réciproque.** « $\sqrt{x^2} = x \Rightarrow x \geq 0$ ». Une racine carrée est toujours positive. Si $x = \sqrt{x^2}$, alors $x \geq 0$. Elle est vraie.

  **Conclusion.** Les deux implications sont vraies : $x \geq 0 \iff \sqrt{x^2} = x$.

  **À retenir.** Une implication et sa réciproque n’ont rien à voir : chacune peut être vraie ou fausse. Quand les deux sont vraies, on a une équivalence.
---
