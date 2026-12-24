---
titre: Combien de solutions ?
type: application
notion: 'Nombre de solutions de $f(x) = k$'
difficulte: Moyen
ordre: 8

enonce: |
  Soit $f(x) = x^3 - 3x + 1$ définie sur $\R$.

  1. Dresser le tableau de variations de $f$.
  2. Combien de solutions l’équation $f(x) = 0$ possède-t-elle ?
  3. Combien de solutions l’équation $f(x) = 3$ possède-t-elle ?
  4. Discuter, selon la valeur du réel $k$, le nombre de solutions de $f(x) = k$.

indices:
  - |
    Piste générale : $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$.
  - |
    Plus précis : les valeurs clés sont $f(-1) = 3$ et $f(1) = -1$. Pour la discussion, regarde à quel niveau se trouve la droite horizontale $y = k$ par rapport à $-1$ et $3$.

correction: |
  > **1. Démarche.** On dérive, on factorise, on étudie le signe, puis on calcule les valeurs aux extremums.

  **Étape 1 : dérivée.** $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 3x^2 - 3 \\
  &= 3(x^2 - 1) \\
  &= 3(x - 1)(x + 1).
  \end{aligned}
  $$

  **Étape 2 : signe.** C’est un trinôme de racines $-1$ et $1$, avec $3 > 0$ : il est positif à l’extérieur des racines et négatif entre elles.

  **Étape 3 : valeurs.** $f(-1) = -1 + 3 + 1 = 3$ et $f(1) = 1 - 3 + 1 = -1$.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 3 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -1 & & \\
  \hline
  \end{array}
  $$

  Pour les questions suivantes, on utilise aussi le fait que $f(x)$ prend des valeurs aussi grandes que l’on veut à droite, et aussi petites que l’on veut à gauche : par exemple $f(10) = 971$ et $f(-10) = -969$.

  > **2. Démarche.** On regarde, sur chaque flèche, si $f$ passe par la valeur $0$.

  - Sur $\interof{-\infty}{-1}$, $f$ monte jusqu’à $3$ en partant de valeurs très négatives : elle passe une fois par $0$.
  - Sur $\interff{-1}{1}$, $f$ descend de $3$ à $-1$ : elle passe une fois par $0$.
  - Sur $\interfo{1}{+\infty}$, $f$ monte à partir de $-1$ et dépasse $0$ : elle passe une fois par $0$.

  **Conclusion.** L’équation $f(x) = 0$ possède **trois solutions**.

  > **3. Démarche.** $3$ est exactement la valeur du maximum local : on fait attention à ne pas compter deux fois la même solution.

  - Sur $\interof{-\infty}{-1}$ et sur $\interff{-1}{1}$, la valeur $3$ n’est atteinte qu’en $x = -1$.
  - Sur $\interfo{1}{+\infty}$, $f$ monte de $-1$ à des valeurs supérieures à $3$ : elle passe une fois par $3$.

  **Conclusion.** L’équation $f(x) = 3$ possède **deux solutions** : $x = -1$ et une autre, supérieure à $1$. On vérifie que c’est $2$ : $f(2) = 8 - 6 + 1 = 3$.

  > **4. Démarche.** On fait glisser la droite horizontale $y = k$ de bas en haut. Le nombre de solutions change aux valeurs $-1$ et $3$ des extremums.

  - Si $k < -1$ : **une** solution (sur la première flèche).
  - Si $k = -1$ : **deux** solutions (une sur la première flèche, et $x = 1$).
  - Si $-1 < k < 3$ : **trois** solutions (une par flèche).
  - Si $k = 3$ : **deux** solutions ($x = -1$ et $x = 2$).
  - Si $k > 3$ : **une** solution (sur la dernière flèche).

  **À retenir.** Dans une discussion selon $k$, les cas à séparer sont donnés par les valeurs des extremums. On n’oublie pas de traiter à part les deux cas d’égalité.
---
