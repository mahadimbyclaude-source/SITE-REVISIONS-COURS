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

  Vraie : si $x = 3$, alors $x^2 = 9$. Réciproque « $x^2 = 9 \Rightarrow x = 3$ » : fausse, car $x = -3$ vérifie $x^2 = 9$ mais $x \neq 3$.

  > **2. Démarche.** On multiplie des inégalités entre nombres positifs.

  Vraie : si $x > 1$, alors $x > 0$, et $x^2 = x \times x > 1 \times 1 = 1$. Réciproque « $x^2 > 1 \Rightarrow x > 1$ » : fausse, avec $x = -2$ ($x^2 = 4 > 1$ mais $x < 1$).

  > **3. Démarche.** On résout $x^2 < 4$.

  Vraie : $x^2 < 4 \iff -2 < x < 2$, donc en particulier $x < 2$. Réciproque « $x < 2 \Rightarrow x^2 < 4$ » : fausse, avec $x = -3$ ($-3 < 2$ mais $9 > 4$).

  > **4. Démarche.** Un produit nul a deux possibilités.

  Fausse : $x = 0$ vérifie $x(x - 1) = 0$ mais pas $x = 1$. Réciproque « $x = 1 \Rightarrow x(x - 1) = 0$ » : vraie, car $1 \times 0 = 0$.

  > **5. Démarche.** On utilise $\sqrt{x^2} = |x|$.

  Vraie : si $x \geq 0$, alors $\sqrt{x^2} = |x| = x$. Réciproque « $\sqrt{x^2} = x \Rightarrow x \geq 0$ » : vraie aussi, car une racine carrée est positive, donc $x = \sqrt{x^2} \geq 0$. On a donc $x \geq 0 \iff \sqrt{x^2} = x$.

  **À retenir.** Une implication et sa réciproque n’ont rien à voir : chacune peut être vraie ou fausse. Quand les deux sont vraies, on a une équivalence.
---
