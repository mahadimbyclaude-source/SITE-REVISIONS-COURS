---
titre: Fonctions strictement croissantes et équivalences
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - implication
  - quantificateurs
  - Dérivation (Première)
ordre: 3

enonce: |
  Une fonction $f$ est **strictement croissante** sur un intervalle $I$ si
  $$
  \forall a \in I,\ \forall b \in I,\ a < b \Rightarrow f(a) < f(b).
  $$

  **Partie A. Ce que permet une fonction strictement croissante**

  Soit $f$ une fonction strictement croissante sur $I$, et $a$, $b$ deux réels de $I$.

  1. Montrer que $f(a) < f(b) \Rightarrow a < b$, en démontrant la contraposée. En déduire que $a < b \iff f(a) < f(b)$.
  2. Montrer que $a = b \iff f(a) = f(b)$.
  3. Montrer de même que $a \leq b \iff f(a) \leq f(b)$.

  **Partie B. Application**

  On considère la fonction $f$ définie sur $\R$ par $f(x) = x^3 + x$.

  4. Montrer que $f$ est strictement croissante sur $\R$.
  5. Calculer $f(2)$. Résoudre l’équation $x^3 + x = 10$, puis l’inéquation $x^3 + x \leq 10$.
  6. Résoudre l’inéquation $x^3 + x < (2x - 1)^3 + (2x - 1)$, sans développer.

  **Partie C. Avec une fonction seulement croissante**

  Une fonction $g$ est **croissante** sur $I$ si $\forall a \in I,\ \forall b \in I,\ a \leq b \Rightarrow g(a) \leq g(b)$.

  7. Pour une fonction croissante, l’implication « $g(a) = g(b) \Rightarrow a = b$ » est-elle toujours vraie ?

indices:
  - |
    Question 1 : la contraposée est « $a \geq b \Rightarrow f(a) \geq f(b)$ » ; distingue $a = b$ et $a > b$. Question 2 : pour le sens « $\Leftarrow$ », raisonne par contraposée : si $a \neq b$, alors $a < b$ ou $b < a$.
  - |
    Question 4 : calcule la dérivée. Question 5 : $10 = f(2)$, donc l’équation s’écrit $f(x) = f(2)$. Question 6 : l’inéquation s’écrit $f(x) < f(2x - 1)$. Question 7 : pense à une fonction constante.

correction: |
  > **1. Démarche.** On démontre la contraposée en séparant deux cas.

  **Étape 1 : la contraposée.** C’est « $a \geq b \Rightarrow f(a) \geq f(b)$ ».

  **Étape 2 : démonstration.** On suppose que $a \geq b$ :

  - si $a = b$, alors $f(a) = f(b)$ ;
  - si $a > b$, c’est-à-dire $b < a$, alors $f(b) < f(a)$, car $f$ est strictement croissante.

  Dans les deux cas, $f(a) \geq f(b)$. La contraposée est vraie, donc $f(a) < f(b) \Rightarrow a < b$.

  **Étape 3 : l’autre sens.** « $a < b \Rightarrow f(a) < f(b)$ » est la définition d’une fonction strictement croissante.

  **Conclusion.** $a < b \iff f(a) < f(b)$.

  > **2. Démarche.** Le sens direct est immédiat ; la réciproque se démontre par contraposée.

  **Sens direct.** Si $a = b$, alors $f(a) = f(b)$.

  **Réciproque.** On démontre sa contraposée, « $a \neq b \Rightarrow f(a) \neq f(b)$ ». Si $a \neq b$, il y a deux cas :

  - si $a < b$, alors $f(a) < f(b)$ ;
  - si $b < a$, alors $f(b) < f(a)$.

  Dans les deux cas, $f(a) \neq f(b)$. La contraposée est vraie, donc la réciproque aussi.

  **Conclusion.** $a = b \iff f(a) = f(b)$.

  > **3. Démarche.** « Inférieur ou égal » veut dire « strictement inférieur ou égal » : on combine les questions 1 et 2.

  « $a \leq b$ » signifie « $a < b$ ou $a = b$ ». On utilise les questions 1 et 2 :

  $$
  \begin{aligned}
  &\ a \leq b \\
  \iff&\ a < b \text{ ou } a = b \\
  \iff&\ f(a) < f(b) \text{ ou } f(a) = f(b) \\
  \iff&\ f(a) \leq f(b).
  \end{aligned}
  $$

  > **4. Démarche.** Une fonction dont la dérivée est strictement positive sur un intervalle est strictement croissante sur cet intervalle.

  **Étape 1 : dérivée.** $f$ est une fonction polynôme, donc elle est dérivable sur $\R$ : $f'(x) = 3x^2 + 1$.

  **Étape 2 : signe.** Pour tout réel $x$, $3x^2 \geq 0$, donc $f'(x) \geq 1 > 0$.

  **Conclusion.** $f$ est strictement croissante sur $\R$.

  > **5. Démarche.** On écrit $10$ comme une image, puis on applique les questions 2 et 3.

  **Étape 1 : image de $2$.** $f(2) = 2^3 + 2 = 10$.

  **Étape 2 : équation.** On remplace $10$ par $f(2)$, puis on utilise la question 2 :

  $$
  \begin{aligned}
  x^3 + x = 10 &\iff f(x) = f(2) \\
  &\iff x = 2.
  \end{aligned}
  $$

  **Étape 3 : inéquation.** On utilise la question 3 :

  $$
  \begin{aligned}
  x^3 + x \leq 10 &\iff f(x) \leq f(2) \\
  &\iff x \leq 2.
  \end{aligned}
  $$

  **Conclusion.** L’équation a une unique solution, $2$. L’ensemble des solutions de l’inéquation est $\interof{-\infty}{2}$.

  > **6. Démarche.** On reconnaît $f(x) < f(2x - 1)$, puis on applique la question 1.

  **Étape 1 : reconnaître $f$.** Le membre de gauche est $f(x)$. Le membre de droite est $f(2x - 1)$.

  **Étape 2 : résolution.** On utilise la question 1 :

  $$
  \begin{aligned}
  f(x) < f(2x - 1) &\iff x < 2x - 1 \\
  &\iff -x < -1 \\
  &\iff x > 1.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\interoo{1}{+\infty}$.

  > **7. Démarche.** On cherche un contre-exemple parmi les fonctions croissantes non strictement croissantes.

  On cherche un contre-exemple. La fonction constante définie par $g(x) = 0$ est croissante, car $a \leq b$ entraîne bien $0 \leq 0$. Or $g(0) = g(1)$, alors que $0 \neq 1$.

  **Conclusion.** Non, l’implication n’est pas toujours vraie pour une fonction croissante. Il faut que la fonction soit **strictement** croissante.

  **À retenir.** Une fonction strictement croissante « transporte » les inégalités dans les deux sens : $a < b \iff f(a) < f(b)$. C’est ce qui permet de résoudre $f(x) = k$ ou $f(x) \leq k$ quand on connaît un antécédent de $k$.
---
