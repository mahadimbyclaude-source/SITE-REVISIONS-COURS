---
titre: Trois équations qui se ramènent au second degré
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - second-degre
  - Calcul littéral (Seconde)
ordre: 5
enonce: |
  Les trois équations suivantes ne sont pas du second degré, mais on peut s’y ramener.

  **Partie A — Une équation avec des quotients.** On veut résoudre dans $\R$ l’équation

  $$
  \frac{x}{x - 2} + \frac{3}{x + 1} = 3.
  $$

  1. Donner les valeurs interdites de cette équation.
  2. Montrer que, pour $x$ différent des valeurs interdites, l’équation équivaut à $2x^2 - 7x = 0$.
  3. Résoudre l’équation.

  **Partie B — Une équation avec une racine carrée.** On veut résoudre l’équation $\sqrt{x + 5} = x - 1$.

  4. Expliquer pourquoi une solution doit vérifier $x \geq 1$.
  5. Montrer que, si $x$ est solution, alors $x^2 - 3x - 4 = 0$.
  6. Résoudre $x^2 - 3x - 4 = 0$, puis conclure. On vérifiera chaque valeur trouvée dans l’équation de départ.

  **Partie C — Un changement d’inconnue.** On veut résoudre l’équation $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$.

  7. On pose $X = x^2 + x$. Écrire l’équation vérifiée par $X$, puis la résoudre.
  8. En déduire les solutions de l’équation de départ.
indices:
  - |
    Partie A : multiplie les deux membres par $(x - 2)(x + 1)$, qui est non nul. Partie B : une racine carrée est toujours positive ou nulle, et élever au carré ne donne qu’une condition nécessaire. Partie C : une fois $X$ trouvé, il reste des équations du second degré d’inconnue $x$.
  - |
    Question 3 : $2x^2 - 7x$ se factorise par $x$. Question 6 : la valeur $-1$ ne vérifie pas $x \geq 1$. Question 8 : $X = 2$ ou $X = 6$, puis résous $x^2 + x - 2 = 0$ et $x^2 + x - 6 = 0$.
correction: |
  **Partie A.**

  > **1. Démarche.** Un quotient n’existe que si son dénominateur est non nul.

  Les dénominateurs sont $x - 2$ et $x + 1$ :

  - $x - 2 = 0 \iff x = 2$ ;
  - $x + 1 = 0 \iff x = -1$.

  **Conclusion.** Les valeurs interdites sont $2$ et $-1$ : on résout l’équation pour $x \neq 2$ et $x \neq -1$.

  > **2. Démarche.** Pour se débarrasser des quotients, on multiplie les deux membres par le produit des dénominateurs, $(x - 2)(x + 1)$, qui est non nul quand $x$ n’est pas une valeur interdite. On obtient une équation équivalente, qu’on développe.

  **Étape 1 : chasser les dénominateurs.** Soit $x$ un réel différent de $-1$ et de $2$. On multiplie les deux membres par $(x - 2)(x + 1)$, qui est non nul. Dans chaque quotient, un facteur se simplifie :

  $$
  \begin{aligned}
  & \frac{x}{x - 2} + \frac{3}{x + 1} = 3 \\
  \iff\ & x(x + 1) + 3(x - 2) = 3(x - 2)(x + 1).
  \end{aligned}
  $$

  **Étape 2 : développer chaque membre.** À gauche :

  $$
  \begin{aligned}
  x(x + 1) + 3(x - 2) &= x^2 + x + 3x - 6 \\
  &= x^2 + 4x - 6.
  \end{aligned}
  $$

  À droite :

  $$
  \begin{aligned}
  3(x - 2)(x + 1) &= 3\left(x^2 + x - 2x - 2\right) \\
  &= 3\left(x^2 - x - 2\right) \\
  &= 3x^2 - 3x - 6.
  \end{aligned}
  $$

  **Étape 3 : tout passer du même côté.**

  $$
  \begin{aligned}
  & x^2 + 4x - 6 = 3x^2 - 3x - 6 \\
  \iff\ & 0 = 3x^2 - 3x - 6 - x^2 - 4x + 6 \\
  \iff\ & 0 = 2x^2 - 7x.
  \end{aligned}
  $$

  **Conclusion.** Pour $x$ différent des valeurs interdites, l’équation équivaut à $2x^2 - 7x = 0$.

  > **3. Démarche.** Pas besoin de discriminant : comme $c = 0$, on factorise par $x$. On vérifie ensuite que les solutions ne sont pas des valeurs interdites.

  **Étape 1 : factorisation.** Un produit est nul si et seulement si l’un de ses facteurs est nul :

  $$
  \begin{aligned}
  & 2x^2 - 7x = 0 \\
  \iff\ & x(2x - 7) = 0 \\
  \iff\ & x = 0 \ \text{ ou }\ 2x - 7 = 0 \\
  \iff\ & x = 0 \ \text{ ou }\ x = \frac{7}{2}.
  \end{aligned}
  $$

  **Étape 2 : valeurs interdites.** Ni $0$ ni $\dfrac{7}{2}$ n’est égal à $2$ ou à $-1$ : les deux valeurs conviennent.

  **Conclusion.** $S = \left\{0\,;\,\dfrac{7}{2}\right\}$.

  *Vérification pour $x = \dfrac{7}{2}$ :* $x - 2 = \dfrac{3}{2}$ et $x + 1 = \dfrac{9}{2}$, donc le membre de gauche vaut $\dfrac{7}{2} \times \dfrac{2}{3} + 3 \times \dfrac{2}{9} = \dfrac{7}{3} + \dfrac{2}{3} = 3$.

  **Partie B.**

  > **4. Démarche.** Le membre de gauche est une racine carrée, donc positif ou nul : le membre de droite doit l’être aussi.

  Une racine carrée est toujours positive ou nulle : si $x$ est solution, alors

  $$
  x - 1 = \sqrt{x + 5} \geq 0,
  $$

  donc $x \geq 1$. Dans ce cas $x + 5 \geq 6 > 0$ : la racine carrée existe bien.

  **Conclusion.** Une solution vérifie nécessairement $x \geq 1$.

  > **5. Démarche.** On élève les deux membres au carré. Attention : $A = B$ entraîne $A^2 = B^2$, mais la réciproque est fausse. On obtient seulement une condition **nécessaire**.

  On suppose que $x$ est solution, c’est-à-dire $\sqrt{x + 5} = x - 1$. On élève les deux membres au carré :

  $$
  \begin{aligned}
  \left(\sqrt{x + 5}\right)^2 &= (x - 1)^2 \\
  x + 5 &= x^2 - 2x + 1 \\
  0 &= x^2 - 2x + 1 - x - 5 \\
  0 &= x^2 - 3x - 4.
  \end{aligned}
  $$

  **Conclusion.** Si $x$ est solution, alors $x^2 - 3x - 4 = 0$. La réciproque peut être fausse : il faudra vérifier les valeurs trouvées.

  > **6. Démarche.** On résout le trinôme, puis on trie les valeurs obtenues : on ne garde que celles qui vérifient l’équation de départ.

  **Étape 1 : résolution du trinôme.** On a $a = 1$, $b = -3$ et $c = -4$ :

  $$
  \begin{aligned}
  \Delta &= (-3)^2 - 4 \times 1 \times (-4) \\
  &= 9 + 16 \\
  &= 25 \\
  &= 5^2,
  \end{aligned}
  $$

  $$
  x_1 = \frac{3 - 5}{2} = -1
  $$

  et

  $$
  x_2 = \frac{3 + 5}{2} = 4.
  $$

  **Étape 2 : vérification dans l’équation de départ.**

  - Pour $x = -1$ : $\sqrt{-1 + 5} = \sqrt{4} = 2$, mais $-1 - 1 = -2$. Les deux membres sont différents (et $-1$ ne vérifie pas $x \geq 1$) : on **rejette** cette valeur.
  - Pour $x = 4$ : $\sqrt{4 + 5} = \sqrt{9} = 3$ et $4 - 1 = 3$. Les deux membres sont égaux : $4$ est solution.

  **Conclusion.** $S = \{4\}$.

  **Partie C.**

  > **7. Démarche.** L’expression $x^2 + x$ apparaît deux fois : en la remplaçant par $X$, on obtient une équation du second degré d’inconnue $X$.

  **Étape 1 : équation en $X$.** On pose $X = x^2 + x$. L’équation devient

  $$
  X^2 - 8X + 12 = 0.
  $$

  **Étape 2 : résolution.**

  $$
  \begin{aligned}
  \Delta &= (-8)^2 - 4 \times 1 \times 12 \\
  &= 64 - 48 \\
  &= 16 \\
  &= 4^2,
  \end{aligned}
  $$

  $$
  X_1 = \frac{8 - 4}{2} = 2
  $$

  et

  $$
  X_2 = \frac{8 + 4}{2} = 6.
  $$

  **Conclusion.** $X = 2$ ou $X = 6$.

  > **8. Démarche.** On revient à l’inconnue $x$ : chaque valeur de $X$ donne une équation du second degré.

  On a $X = x^2 + x$, donc $x$ est solution de l’équation de départ si et seulement si $x^2 + x = 2$ ou $x^2 + x = 6$.

  **Étape 1 : $x^2 + x = 2$.** Cette équation équivaut à $x^2 + x - 2 = 0$ :

  $$
  \begin{aligned}
  \Delta &= 1^2 - 4 \times 1 \times (-2) \\
  &= 9 \\
  &= 3^2,
  \end{aligned}
  $$

  $$
  x = \frac{-1 - 3}{2} = -2
  $$

  ou

  $$
  x = \frac{-1 + 3}{2} = 1.
  $$

  **Étape 2 : $x^2 + x = 6$.** Cette équation équivaut à $x^2 + x - 6 = 0$ :

  $$
  \begin{aligned}
  \Delta &= 1^2 - 4 \times 1 \times (-6) \\
  &= 25 \\
  &= 5^2,
  \end{aligned}
  $$

  $$
  x = \frac{-1 - 5}{2} = -3
  $$

  ou

  $$
  x = \frac{-1 + 5}{2} = 2.
  $$

  **Conclusion.** L’équation de départ a quatre solutions : $S = \{-3\,;\,-2\,;\,1\,;\,2\}$.

  *Vérification pour $x = 2$ :* $x^2 + x = 6$ et $6^2 - 8 \times 6 + 12 = 36 - 48 + 12 = 0$.

  **À retenir.** Trois façons de se ramener au second degré : chasser les dénominateurs, après avoir écarté les valeurs interdites ; élever au carré, en vérifiant les solutions à la fin, car on peut en gagner de fausses ; poser une nouvelle inconnue pour une expression qui se répète.
---
