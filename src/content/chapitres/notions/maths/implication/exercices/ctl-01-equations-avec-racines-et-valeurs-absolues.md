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

  Si $\sqrt{A} = B$ : une racine carrée est positive, donc $B \geq 0$, et en élevant au carré, $A = B^2$.

  Réciproquement, si $B \geq 0$ et $A = B^2$ : $\sqrt{A} = \sqrt{B^2} = |B| = B$, car $B \geq 0$.

  > **2. Démarche.** Même méthode, avec $|A| = A$ ou $|A| = -A$ selon le signe de $A$.

  Si $|A| = B$ : une valeur absolue est positive, donc $B \geq 0$ ; et $|A|$ vaut $A$ ou $-A$, donc $A = B$ ou $A = -B$.

  Réciproquement, si $B \geq 0$ et $A = B$ : $|A| = |B| = B$. Si $B \geq 0$ et $A = -B$ : $|A| = |{-B}| = |B| = B$.

  > **3. Démarche.** On applique la question 1, ce qui garde des équivalences.

  Pour $x \geq -\dfrac{3}{2}$ :

  $$
  \sqrt{2x + 3} = x \iff \big(x \geq 0 \text{ et } 2x + 3 = x^2\big) \iff \big(x \geq 0 \text{ et } (x - 3)(x + 1) = 0\big) \iff x = 3.
  $$

  L’ensemble des solutions est $\{3\}$. Vérification : $\sqrt{9} = 3$.

  > **4.a. Démarche.** On refait le calcul de l’élève.

  En élevant au carré : $x + 5 = x^2 - 2x + 1$, soit $x^2 - 3x - 4 = 0$, soit $(x - 4)(x + 1) = 0$ : $x = 4$ ou $x = -1$. Il a utilisé l’implication « $\sqrt{x + 5} = x - 1 \Rightarrow x + 5 = (x - 1)^2$ », dont la réciproque est fausse.

  > **4.b. Démarche.** On vérifie chaque valeur dans l’équation de départ, puis on résout avec la question 1.

  Pour $x = 4$ : $\sqrt{9} = 3 = 4 - 1$, cela convient. Pour $x = -1$ : $\sqrt{4} = 2$, mais $x - 1 = -2$ : cela ne convient pas. Correctement :

  $$
  \sqrt{x + 5} = x - 1 \iff \big(x \geq 1 \text{ et } (x - 4)(x + 1) = 0\big) \iff x = 4.
  $$

  > **5. Démarche.** On applique la question 2, puis on garde les valeurs qui vérifient la condition de signe.

  $|x - 2| = 2x + 1 \iff \big(2x + 1 \geq 0 \text{ et } (x - 2 = 2x + 1 \text{ ou } x - 2 = -2x - 1)\big)$.

  $x - 2 = 2x + 1$ donne $x = -3$, mais alors $2x + 1 = -5 < 0$ : on l’élimine. $x - 2 = -2x - 1$ donne $3x = 1$, soit $x = \dfrac{1}{3}$, et $2x + 1 = \dfrac{5}{3} \geq 0$ : elle convient.

  L’ensemble des solutions est $\left\{\dfrac{1}{3}\right\}$. Vérification : $\left|\dfrac{1}{3} - 2\right| = \dfrac{5}{3}$ et $\dfrac{2}{3} + 1 = \dfrac{5}{3}$.

  **À retenir.** Les équivalences $\sqrt{A} = B \iff (B \geq 0 \text{ et } A = B^2)$ et $|A| = B \iff \big(B \geq 0 \text{ et } A = \pm B\big)$ évitent d’ajouter de fausses solutions : la condition $B \geq 0$ fait le tri.
---
