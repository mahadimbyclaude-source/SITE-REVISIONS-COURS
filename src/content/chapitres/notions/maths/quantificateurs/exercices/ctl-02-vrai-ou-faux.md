---
titre: Vrai ou faux ?
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - quantificateurs
  - Second degré (Première)
ordre: 2

enonce: |
  Pour chaque proposition, dire si elle est vraie ou fausse, puis le démontrer.

  1. $\forall x \in \R,\ x^2 + 4x + 5 > 0$
  2. $\exists x \in \R,\ x^2 + 3x + 3 = 0$
  3. $\forall n \in \N,\ n^3 - n$ est divisible par $3$
  4. $\forall n \in \N,\ 2^n \geq n^2$
  5. $\forall x \in \R,\ \exists y \in \R,\ y^2 > x$
  6. $\exists y \in \R,\ \forall x \in \R,\ y^2 > x$
  7. $\exists x \in \interoo{0}{1},\ x^2 > x$
  8. $\forall a \in \R,\ \exists x \in \R,\ x^2 - ax - 1 = 0$
  9. Pour chaque proposition fausse, écrire sa négation (qui est donc vraie).

indices:
  - |
    Un « pour tout » vrai se démontre sur un élément quelconque, un « pour tout » faux se réfute par un contre-exemple. Un « il existe » vrai se démontre par un exemple, un « il existe » faux en traitant tous les éléments.
  - |
    Question 3 : factorise $n^3 - n = (n - 1)n(n + 1)$. Question 5 : essaie $y = |x| + 1$. Question 6 : pour un $y$ donné, choisis $x = y^2$. Question 8 : calcule le discriminant.

correction: |
  > **1. Démarche.** On écrit la forme canonique.

  Soit $x$ un réel quelconque. On écrit la forme canonique :

  $$
  \begin{aligned}
  x^2 + 4x + 5 &= (x + 2)^2 - 4 + 5 \\
  &= (x + 2)^2 + 1.
  \end{aligned}
  $$

  Or $(x + 2)^2 \geq 0$, donc $x^2 + 4x + 5 \geq 1 > 0$.

  **Conclusion.** La proposition est vraie.

  > **2. Démarche.** On calcule le discriminant.

  $\Delta = 3^2 - 4 \times 1 \times 3 = 9 - 12 = -3 < 0$ : l’équation n’a aucune solution réelle.

  **Conclusion.** Aucun réel ne convient : la proposition est fausse.

  > **3. Démarche.** On factorise et on utilise trois entiers consécutifs.

  **Étape 1 : factorisation.** Soit $n$ un entier naturel quelconque :

  $$
  \begin{aligned}
  n^3 - n &= n(n^2 - 1) \\
  &= (n - 1)n(n + 1).
  \end{aligned}
  $$

  **Étape 2 : divisibilité.** $n - 1$, $n$ et $n + 1$ sont trois entiers consécutifs. L’un d’eux est un multiple de $3$, donc leur produit aussi.

  **Conclusion.** La proposition est vraie.

  > **4. Démarche.** On teste les petites valeurs de $n$.

  Pour $n = 3$, $2^3 = 8$ et $3^2 = 9$. Or $8 < 9$ : l’inégalité $2^n \geq n^2$ est fausse pour cet entier.

  **Conclusion.** Ce contre-exemple suffit : la proposition est fausse.

  > **5. Démarche.** On choisit $y$ en fonction de $x$.

  **Étape 1 : choix de $y$.** Soit $x$ un réel quelconque. On pose $y = |x| + 1$ : ce nombre dépend de $x$, ce qui est autorisé.

  **Étape 2 : vérification.** $y \geq 1$. On multiplie par $y > 0$ : $y^2 \geq y$. Donc :

  $$
  y^2 \geq |x| + 1 > |x| \geq x.
  $$

  **Conclusion.** Pour tout réel $x$, on a trouvé un $y$ qui convient : la proposition est vraie.

  > **6. Démarche.** On montre qu’aucun $y$ ne convient pour tous les $x$.

  Un même réel $y$ devrait convenir pour tous les réels $x$. Soit $y$ un réel quelconque. Pour $x = y^2$, l’inégalité $y^2 > x$ devient $y^2 > y^2$, ce qui est faux.

  **Conclusion.** Aucun $y$ ne convient pour tous les $x$ : la proposition est fausse.

  > **7. Démarche.** On étudie le signe de $x^2 - x$ sur l’intervalle.

  Soit $x$ un réel quelconque de $\interoo{0}{1}$ :

  $$
  x^2 - x = x(x - 1).
  $$

  Or $x > 0$ et $x - 1 < 0$, donc $x^2 - x < 0$, c’est-à-dire $x^2 < x$.

  **Conclusion.** Aucun réel de $\interoo{0}{1}$ ne vérifie $x^2 > x$ : la proposition est fausse.

  > **8. Démarche.** Pour un $a$ quelconque, le discriminant garantit l’existence de $x$.

  Soit $a$ un réel quelconque. On calcule le discriminant de $x^2 - ax - 1$ :

  $$
  \Delta = (-a)^2 - 4 \times 1 \times (-1) = a^2 + 4.
  $$

  Or $a^2 \geq 0$, donc $\Delta \geq 4 > 0$ : l’équation a deux solutions réelles.

  **Conclusion.** Pour tout réel $a$, il existe un réel $x$ qui convient : la proposition est vraie.

  > **9. Démarche.** On échange les quantificateurs et on nie la propriété finale.

  Les propositions fausses sont les propositions 2, 4, 6 et 7. On échange $\forall$ et $\exists$, puis on nie la propriété finale :

  | Proposition fausse | Négation (vraie) |
  | --- | --- |
  | 2 | $\forall x \in \R,\ x^2 + 3x + 3 \neq 0$ |
  | 4 | $\exists n \in \N,\ 2^n < n^2$ |
  | 6 | $\forall y \in \R,\ \exists x \in \R,\ y^2 \leq x$ |
  | 7 | $\forall x \in \interoo{0}{1},\ x^2 \leq x$ |

  **À retenir.** Les propositions 5 et 6 ne diffèrent que par l’ordre des quantificateurs, et elles n’ont pas la même valeur de vérité.
---
