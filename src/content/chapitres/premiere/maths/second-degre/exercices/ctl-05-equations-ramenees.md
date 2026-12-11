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

  Il faut $x - 2 \neq 0$ et $x + 1 \neq 0$ : les valeurs interdites sont $2$ et $-1$.

  > **2. Démarche.** Pour se débarrasser des quotients, on multiplie les deux membres par le produit des dénominateurs, $(x - 2)(x + 1)$, qui est non nul quand $x$ n’est pas une valeur interdite. On obtient une équation équivalente, qu’on développe.

  Pour $x \notin \{-1\,;\,2\}$, l’équation équivaut à $x(x + 1) + 3(x - 2) = 3(x - 2)(x + 1)$. Or :

  $$
  x(x + 1) + 3(x - 2) = x^2 + 4x - 6
  \qquad\text{et}\qquad
  3(x - 2)(x + 1) = 3(x^2 - x - 2) = 3x^2 - 3x - 6.
  $$

  L’équation équivaut donc à $x^2 + 4x - 6 = 3x^2 - 3x - 6$, c’est-à-dire à $2x^2 - 7x = 0$.

  > **3. Démarche.** Pas besoin de discriminant : comme $c = 0$, on factorise par $x$. On vérifie ensuite que les solutions ne sont pas des valeurs interdites.

  $2x^2 - 7x = 0 \iff x(2x - 7) = 0 \iff x = 0 \ \text{ ou } \ x = \dfrac{7}{2}$. Aucune de ces valeurs n’est interdite, donc $S = \left\{0\,;\,\dfrac{7}{2}\right\}$.

  Vérification pour $x = \dfrac{7}{2}$ : $\dfrac{7}{2} \times \dfrac{2}{3} + 3 \times \dfrac{2}{9} = \dfrac{7}{3} + \dfrac{2}{3} = 3$.

  **Partie B.**

  > **4. Démarche.** Le membre de gauche est une racine carrée, donc positif ou nul : le membre de droite doit l’être aussi.

  $\sqrt{x + 5} \geq 0$, donc une solution vérifie $x - 1 \geq 0$, c’est-à-dire $x \geq 1$. Dans ce cas $x + 5 > 0$ : la racine carrée existe bien.

  > **5. Démarche.** On élève les deux membres au carré. Attention : $A = B$ entraîne $A^2 = B^2$, mais la réciproque est fausse. On obtient seulement une condition **nécessaire**.

  Si $\sqrt{x + 5} = x - 1$, alors $x + 5 = (x - 1)^2 = x^2 - 2x + 1$, donc $x^2 - 3x - 4 = 0$.

  > **6. Démarche.** On résout le trinôme, puis on trie les valeurs obtenues : on ne garde que celles qui vérifient l’équation de départ.

  $\Delta = 9 + 16 = 25$, d’où $x_1 = \dfrac{3 - 5}{2} = -1$ et $x_2 = \dfrac{3 + 5}{2} = 4$.

  - $x = -1$ ne vérifie pas $x \geq 1$ : en effet $\sqrt{-1 + 5} = 2$, alors que $-1 - 1 = -2$. On la rejette.
  - $x = 4$ : $\sqrt{4 + 5} = 3$ et $4 - 1 = 3$. C’est une solution.

  Donc $S = \{4\}$.

  **Partie C.**

  > **7. Démarche.** L’expression $x^2 + x$ apparaît deux fois : en la remplaçant par $X$, on obtient une équation du second degré d’inconnue $X$.

  L’équation devient $X^2 - 8X + 12 = 0$. $\Delta = 64 - 48 = 16$, d’où $X = \dfrac{8 - 4}{2} = 2$ ou $X = \dfrac{8 + 4}{2} = 6$.

  > **8. Démarche.** On revient à l’inconnue $x$ : chaque valeur de $X$ donne une équation du second degré.

  - $x^2 + x = 2 \iff x^2 + x - 2 = 0$ : $\Delta = 1 + 8 = 9$, d’où $x = \dfrac{-1 - 3}{2} = -2$ ou $x = \dfrac{-1 + 3}{2} = 1$.
  - $x^2 + x = 6 \iff x^2 + x - 6 = 0$ : $\Delta = 1 + 24 = 25$, d’où $x = \dfrac{-1 - 5}{2} = -3$ ou $x = \dfrac{-1 + 5}{2} = 2$.

  L’équation de départ a quatre solutions : $S = \{-3\,;\,-2\,;\,1\,;\,2\}$.

  **À retenir.** Trois façons de se ramener au second degré : chasser les dénominateurs, après avoir écarté les valeurs interdites ; élever au carré, en vérifiant les solutions à la fin, car on peut en gagner de fausses ; poser une nouvelle inconnue pour une expression qui se répète.
---
