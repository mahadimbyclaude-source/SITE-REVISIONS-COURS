---
titre: Implique ou équivaut ?
type: application
notion: Réciproque et équivalence
difficulte: Facile
ordre: 3

enonce: |
  Compléter chaque ligne par le symbole le plus précis parmi $\Rightarrow$, $\Leftarrow$ et $\iff$. Ici, $x$ est un réel, $n$ un entier naturel et $ABCD$ un quadrilatère.

  1. $x^2 = x$ … $x = 1$
  2. $x(x - 2) = 0$ … $(x = 0 \text{ ou } x = 2)$
  3. $|x| = 3$ … $x = 3$
  4. $x < 2$ … $x < 5$
  5. $ABCD$ est un parallélogramme … $\overrightarrow{AB} = \overrightarrow{DC}$
  6. $n$ est divisible par $4$ … $n$ est pair
  7. $x^2 > 9$ … $x > 3$

indices:
  - |
    $A \Leftarrow B$ veut dire $B \Rightarrow A$. Pour chaque ligne, teste les deux sens, et cherche un contre-exemple quand un sens te paraît faux.
  - |
    Question 1 : $x^2 = x \iff x(x - 1) = 0$. Question 3 : $|x| = 3 \iff (x = 3 \text{ ou } x = -3)$.

correction: |
  > **1. Démarche.** On résout $x^2 = x$, puis on compare.

  **Étape 1 : résolution.** $x^2 = x \iff x(x - 1) = 0 \iff (x = 0 \text{ ou } x = 1)$.

  **Étape 2 : comparaison.**

  - De gauche à droite : faux, car $x = 0$ vérifie $x^2 = x$, mais $0 \neq 1$.
  - De droite à gauche : vrai, car $1^2 = 1$.

  **Conclusion.** $x^2 = x \Leftarrow x = 1$.

  > **2. Démarche.** On applique la règle du produit nul.

  Un produit est nul si et seulement si l’un de ses facteurs est nul : $x = 0$ ou $x - 2 = 0$. Les deux sens sont vrais.

  **Conclusion.** $x(x - 2) = 0 \iff (x = 0 \text{ ou } x = 2)$.

  > **3. Démarche.** On écrit les solutions de $|x| = 3$.

  **Étape 1 : résolution.** $|x| = 3 \iff (x = 3 \text{ ou } x = -3)$.

  **Étape 2 : comparaison.**

  - De gauche à droite : faux, car $|-3| = 3$, mais $-3 \neq 3$.
  - De droite à gauche : vrai, car $|3| = 3$.

  **Conclusion.** $|x| = 3 \Leftarrow x = 3$.

  > **4. Démarche.** On compare les deux intervalles.

  - De gauche à droite : vrai, car si $x < 2$, alors $x < 2 < 5$.
  - De droite à gauche : faux, car $3 < 5$, mais $3 > 2$.

  **Conclusion.** $x < 2 \Rightarrow x < 5$.

  > **5. Démarche.** On utilise la caractérisation vectorielle du parallélogramme.

  $ABCD$ est un parallélogramme (éventuellement aplati) si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$ : c’est la caractérisation du cours, et elle est vraie dans les deux sens.

  **Conclusion.** $ABCD$ est un parallélogramme $\iff \overrightarrow{AB} = \overrightarrow{DC}$.

  > **6. Démarche.** On teste les deux sens.

  - De gauche à droite : vrai, car si $n = 4k$, alors $n = 2 \times (2k)$ est pair.
  - De droite à gauche : faux, car $6$ est pair, mais il n’est pas divisible par $4$.

  **Conclusion.** $n$ est divisible par $4$ $\Rightarrow$ $n$ est pair.

  > **7. Démarche.** On résout $x^2 > 9$.

  **Étape 1 : résolution.** $x^2 > 9 \iff (x < -3 \text{ ou } x > 3)$.

  **Étape 2 : comparaison.**

  - De gauche à droite : faux, car $(-4)^2 = 16 > 9$, mais $-4 < 3$.
  - De droite à gauche : vrai, d’après l’étape 1.

  **Conclusion.** $x^2 > 9 \Leftarrow x > 3$.

  **À retenir.** Avant d’écrire $\iff$, on vérifie les deux sens ; un seul contre-exemple suffit à rejeter un sens.
---
