---
titre: Équations avec racines carrées et valeurs absolues
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - implication
  - Second degré (Première)
ordre: 1

enonce: |
  **Partie A. Deux équivalences**

  1. Soient $A \geq 0$ et $B$ deux réels. Montrer que $\sqrt{A} = B \iff (B \geq 0 \text{ et } A = B^2)$, en démontrant les deux implications.
  2. Soient $A$ et $B$ deux réels. Montrer que $|A| = B \iff \big(B \geq 0 \text{ et } (A = B \text{ ou } A = -B)\big)$.

  **Partie B. Des équations**

  3. Résoudre l’équation $\sqrt{2x + 3} = x$ par une chaîne d’équivalences.
  4. Un élève résout $\sqrt{x + 5} = x - 1$ en élevant au carré et trouve deux solutions, $4$ et $-1$.
     - **a.** Retrouver son calcul. Quelle implication a-t-il utilisée ?
     - **b.** Ses deux valeurs sont-elles solutions ? Résoudre correctement l’équation.
  5. Résoudre l’équation $|x - 2| = 2x + 1$.

indices:
  - |
    Question 1 : pour le sens direct, une racine carrée est positive ; pour la réciproque, $\sqrt{B^2} = |B|$. Question 3 : l’équation n’a de sens que si $2x + 3 \geq 0$, et la question 1 s’applique avec $A = 2x + 3$ et $B = x$.
  - |
    Question 4 : le carré de $x - 1$ est $x^2 - 2x + 1$. Question 5 : applique la question 2 avec $A = x - 2$ et $B = 2x + 1$ ; n’oublie pas la condition $2x + 1 \geq 0$.

correction: |
  > **1. Démarche.** On démontre le sens direct, puis la réciproque.

  **Sens direct.** On suppose que $\sqrt{A} = B$. Une racine carrée est positive, donc $B \geq 0$. En élevant au carré, $\left(\sqrt{A}\right)^2 = B^2$, c’est-à-dire $A = B^2$.

  **Réciproque.** On suppose que $B \geq 0$ et $A = B^2$. Alors :

  $$
  \begin{aligned}
  \sqrt{A} &= \sqrt{B^2} \\
  &= |B| \\
  &= B,
  \end{aligned}
  $$

  car $B \geq 0$.

  **Conclusion.** Les deux implications sont vraies : $\sqrt{A} = B \iff (B \geq 0 \text{ et } A = B^2)$.

  > **2. Démarche.** Même méthode, avec $|A| = A$ ou $|A| = -A$ selon le signe de $A$.

  **Sens direct.** On suppose que $|A| = B$. Une valeur absolue est positive, donc $B \geq 0$. De plus, $|A|$ est égal à $A$ ou à $-A$ :

  - si $|A| = A$, alors $A = B$ ;
  - si $|A| = -A$, alors $-A = B$, donc $A = -B$.

  **Réciproque.** On suppose que $B \geq 0$, et que $A = B$ ou $A = -B$. Deux nombres opposés ont la même valeur absolue, donc dans les deux cas $|A| = |B| = B$, car $B \geq 0$.

  **Conclusion.** $|A| = B \iff \big(B \geq 0 \text{ et } (A = B \text{ ou } A = -B)\big)$.

  > **3. Démarche.** On applique la question 1, ce qui garde des équivalences.

  **Étape 1 : existence.** La racine existe si $2x + 3 \geq 0$, c’est-à-dire $x \geq -\dfrac{3}{2}$.

  **Étape 2 : résolution.** On applique la question 1, avec $A = 2x + 3$ et $B = x$ :

  $$
  \begin{aligned}
  &\ \sqrt{2x + 3} = x \\
  \iff&\ x \geq 0 \text{ et } 2x + 3 = x^2 \\
  \iff&\ x \geq 0 \text{ et } x^2 - 2x - 3 = 0 \\
  \iff&\ x \geq 0 \text{ et } (x - 3)(x + 1) = 0 \\
  \iff&\ x \geq 0 \text{ et } (x = 3 \text{ ou } x = -1) \\
  \iff&\ x = 3.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{3\}$.

  *Vérification :* $\sqrt{2 \times 3 + 3} = \sqrt{9} = 3$.

  > **4.a. Démarche.** On refait le calcul de l’élève.

  **Étape 1 : son calcul.** Il élève les deux membres au carré :

  $$
  \begin{aligned}
  x + 5 &= (x - 1)^2 \\
  x + 5 &= x^2 - 2x + 1 \\
  0 &= x^2 - 3x - 4 \\
  0 &= (x - 4)(x + 1)
  \end{aligned}
  $$

  Il trouve $x = 4$ ou $x = -1$.

  **Étape 2 : l’implication utilisée.** « $\sqrt{x + 5} = x - 1 \Rightarrow x + 5 = (x - 1)^2$ ». Elle est vraie, mais sa réciproque est fausse.

  **Conclusion.** Les deux valeurs trouvées sont les seules solutions **possibles** : il reste à les vérifier.

  > **4.b. Démarche.** On vérifie chaque valeur dans l’équation de départ, puis on résout avec la question 1.

  **Étape 1 : vérification des deux valeurs.**

  - Pour $x = 4$ : $\sqrt{9} = 3$ et $4 - 1 = 3$. Cette valeur convient.
  - Pour $x = -1$ : $\sqrt{4} = 2$ et $-1 - 1 = -2$. Cette valeur ne convient pas.

  **Étape 2 : résolution correcte.** On applique la question 1, avec $B = x - 1$. La condition $x - 1 \geq 0$ équivaut à $x \geq 1$ :

  $$
  \begin{aligned}
  &\ \sqrt{x + 5} = x - 1 \\
  \iff&\ x \geq 1 \text{ et } x + 5 = (x - 1)^2 \\
  \iff&\ x \geq 1 \text{ et } (x = 4 \text{ ou } x = -1) \\
  \iff&\ x = 4.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{4\}$.

  > **5. Démarche.** On applique la question 2, puis on garde les valeurs qui vérifient la condition de signe.

  **Étape 1 : équivalence.** On applique la question 2, avec $A = x - 2$ et $B = 2x + 1$. L’équation équivaut à $2x + 1 \geq 0$, et $x - 2 = 2x + 1$ ou $x - 2 = -(2x + 1)$.

  **Étape 2 : condition de signe.** $2x + 1 \geq 0 \iff x \geq -\dfrac{1}{2}$.

  **Étape 3 : les deux équations.**

  - $x - 2 = 2x + 1 \iff x = -3$. Or $-3 < -\dfrac{1}{2}$ : on élimine cette valeur.
  - $x - 2 = -2x - 1 \iff 3x = 1 \iff x = \dfrac{1}{3}$. Or $\dfrac{1}{3} \geq -\dfrac{1}{2}$ : cette valeur convient.

  **Conclusion.** L’ensemble des solutions est $\left\{\dfrac{1}{3}\right\}$.

  *Vérification :* $\left|\dfrac{1}{3} - 2\right| = \dfrac{5}{3}$ et $2 \times \dfrac{1}{3} + 1 = \dfrac{5}{3}$.

  **À retenir.** Les équivalences $\sqrt{A} = B \iff (B \geq 0 \text{ et } A = B^2)$ et $|A| = B \iff \big(B \geq 0 \text{ et } A = \pm B\big)$ évitent d’ajouter de fausses solutions : la condition $B \geq 0$ fait le tri.
---
