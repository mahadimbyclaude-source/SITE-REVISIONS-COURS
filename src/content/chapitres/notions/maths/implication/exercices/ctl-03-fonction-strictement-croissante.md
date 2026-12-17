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

  La contraposée de « $f(a) < f(b) \Rightarrow a < b$ » est « $a \geq b \Rightarrow f(a) \geq f(b)$ ». Supposons $a \geq b$. Si $a = b$, alors $f(a) = f(b)$. Si $a > b$, c’est-à-dire $b < a$, alors $f(b) < f(a)$ par stricte croissance. Dans les deux cas, $f(a) \geq f(b)$.

  Le sens « $a < b \Rightarrow f(a) < f(b)$ » est la définition : on a donc $a < b \iff f(a) < f(b)$.

  > **2. Démarche.** Le sens direct est immédiat ; la réciproque se démontre par contraposée.

  Si $a = b$, alors $f(a) = f(b)$. Réciproquement, montrons « $a \neq b \Rightarrow f(a) \neq f(b)$ ». Si $a \neq b$, alors $a < b$ ou $b < a$, donc $f(a) < f(b)$ ou $f(b) < f(a)$ : dans les deux cas, $f(a) \neq f(b)$.

  > **3. Démarche.** « Inférieur ou égal » veut dire « strictement inférieur ou égal » : on combine les questions 1 et 2.

  $a \leq b \iff (a < b \text{ ou } a = b) \iff \big(f(a) < f(b) \text{ ou } f(a) = f(b)\big) \iff f(a) \leq f(b)$.

  > **4. Démarche.** Une fonction dont la dérivée est strictement positive sur un intervalle est strictement croissante sur cet intervalle.

  $f'(x) = 3x^2 + 1 \geq 1 > 0$ pour tout réel $x$ : $f$ est strictement croissante sur $\R$.

  > **5. Démarche.** On écrit $10$ comme une image, puis on applique les questions 2 et 3.

  $f(2) = 8 + 2 = 10$. Donc $x^3 + x = 10 \iff f(x) = f(2) \iff x = 2$ : l’unique solution est $2$. De même, $x^3 + x \leq 10 \iff f(x) \leq f(2) \iff x \leq 2$ : l’ensemble des solutions est $\interof{-\infty}{2}$.

  > **6. Démarche.** On reconnaît $f(x) < f(2x - 1)$, puis on applique la question 1.

  $x^3 + x < (2x - 1)^3 + (2x - 1) \iff f(x) < f(2x - 1) \iff x < 2x - 1 \iff x > 1$. L’ensemble des solutions est $\interoo{1}{+\infty}$.

  > **7. Démarche.** On cherche un contre-exemple parmi les fonctions croissantes non strictement croissantes.

  Non : la fonction constante $g(x) = 0$ est croissante, et $g(0) = g(1)$, alors que $0 \neq 1$.

  **À retenir.** Une fonction strictement croissante « transporte » les inégalités dans les deux sens : $a < b \iff f(a) < f(b)$. C’est ce qui permet de résoudre $f(x) = k$ ou $f(x) \leq k$ quand on connaît un antécédent de $k$.
---
