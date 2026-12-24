---
titre: Des équations dont l’inconnue est une fonction
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - quantificateurs
  - systemes-equations
ordre: 3

enonce: |
  Dans cet exercice, on cherche des fonctions $f$ définies sur $\R$ qui vérifient une égalité **pour tout** réel. On pourra appliquer cette égalité à n’importe quelle valeur bien choisie.

  **Partie A**

  On cherche les fonctions $f$ telles que $\forall x \in \R,\ f(x) + 2f(1 - x) = x^2$.

  1. Soit $f$ une telle fonction et $x$ un réel. En appliquant l’égalité au réel $1 - x$, écrire un système de deux équations d’inconnues $f(x)$ et $f(1 - x)$. En déduire que $f(x) = \dfrac{x^2 - 4x + 2}{3}$.
  2. Vérifier que cette fonction convient. Pourquoi cette vérification est-elle nécessaire ?

  **Partie B**

  3. Montrer qu’il n’existe aucune fonction $f$ telle que $\forall x \in \R,\ f(x) + f(-x) = x$.
  4. Montrer que la fonction définie par $f(x) = \dfrac{x^2}{2}$ vérifie $\forall x \in \R,\ f(x) + f(-x) = x^2$.
  5. Soit $f$ une fonction définie sur $\R$, et $g$ la fonction définie par $g(x) = f(x) - \dfrac{x^2}{2}$. Montrer que $f$ vérifie $\forall x \in \R,\ f(x) + f(-x) = x^2$ si et seulement si $g$ est impaire. En déduire qu’il y a une infinité de telles fonctions $f$.

  **Partie C**

  On cherche les fonctions $f$ telles que $\forall x \in \R,\ \forall y \in \R,\ f(x)f(y) - f(xy) = x + y$.

  6. Soit $f$ une telle fonction. Avec $x = y = 0$, montrer que $f(0) = 0$ ou $f(0) = 1$.
  7. Montrer que $f(0) = 0$ est impossible.
  8. En déduire que $f(x) = x + 1$ pour tout réel $x$, puis conclure.

indices:
  - |
    Question 1 : on obtient $f(1 - x) + 2f(x) = (1 - x)^2$ ; avec l’égalité de départ, c’est un système de deux équations linéaires. Question 3 : applique l’égalité à $x = 1$ et à $x = -1$.
  - |
    Question 5 : calcule $g(x) + g(-x)$ en fonction de $f(x) + f(-x)$. Questions 7 et 8 : prends $y = 0$ et $x$ quelconque.

correction: |
  > **1. Démarche.** Une égalité vraie pour tout $x$ est vraie en particulier pour $1 - x$ : on obtient une seconde équation, puis on résout le système.

  Soit $x \in \R$. En notant $A = f(x)$ et $B = f(1 - x)$, l’égalité appliquée à $x$, puis à $1 - x$ (en remarquant que $1 - (1 - x) = x$), donne

  On remplace la seconde ligne par $2L_2 - L_1$, car $2(1 - x)^2 - x^2 = x^2 - 4x + 2$ :

  $$
  \begin{aligned}
  & \begin{cases} A + 2B = x^2 \\ 2A + B = (1 - x)^2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} A + 2B = x^2 \\ 3A = x^2 - 4x + 2 \end{cases}
  \end{aligned}
  $$

  Donc $f(x) = \dfrac{x^2 - 4x + 2}{3}$.

  > **2. Démarche.** La question 1 montre seulement que si $f$ est solution, elle a cette forme : il faut encore vérifier qu’elle est solution.

  Pour cette fonction, $f(1 - x) = \dfrac{(1 - x)^2 - 4(1 - x) + 2}{3} = \dfrac{x^2 + 2x - 1}{3}$, donc

  $$
  \begin{aligned}
  f(x) + 2f(1 - x) &= \frac{x^2 - 4x + 2 + 2x^2 + 4x - 2}{3} \\
  &= \frac{3x^2}{3} \\
  &= x^2.
  \end{aligned}
  $$

  Elle convient : c’est l’unique solution. La vérification est nécessaire, car la question 1 a seulement établi une condition nécessaire : sans elle, il pourrait n’y avoir aucune solution (comme à la question 3).

  > **3. Démarche.** On applique l’égalité à deux valeurs opposées.

  Si une telle fonction existait, l’égalité en $x = 1$ donnerait $f(1) + f(-1) = 1$, et en $x = -1$ elle donnerait $f(-1) + f(1) = -1$. Donc $1 = -1$ : c’est absurde. Il n’existe aucune telle fonction.

  > **4. Démarche.** On calcule.

  Soit $x \in \R$ : $\dfrac{x^2}{2} + \dfrac{(-x)^2}{2} = x^2$.

  > **5. Démarche.** On relie $g(x) + g(-x)$ à $f(x) + f(-x)$, pour un réel quelconque.

  Soit $x \in \R$ : $g(x) + g(-x) = f(x) + f(-x) - \dfrac{x^2}{2} - \dfrac{x^2}{2} = f(x) + f(-x) - x^2$. Donc $f(x) + f(-x) = x^2$ si et seulement si $g(-x) = -g(x)$. Cela étant vrai pour chaque $x$, $f$ vérifie l’égalité pour tout $x$ si et seulement si $g$ est impaire.

  Il y a une infinité de fonctions impaires (par exemple $x \mapsto kx$ pour tout réel $k$), donc une infinité de solutions, comme $f(x) = \dfrac{x^2}{2} + kx$.

  > **6. Démarche.** On applique l’égalité à $x = y = 0$.

  On obtient $f(0)^2 - f(0) = 0$, soit $f(0)\big(f(0) - 1\big) = 0$ : $f(0) = 0$ ou $f(0) = 1$.

  > **7. Démarche.** Avec $y = 0$, l’égalité devient une égalité en $x$ seul.

  Avec $y = 0$ : $\forall x \in \R,\ f(x)f(0) - f(0) = x$. Si $f(0) = 0$, cela donne $0 = x$ pour tout réel $x$, ce qui est faux pour $x = 1$. Donc $f(0) \neq 0$.

  > **8. Démarche.** On reprend la même égalité avec $f(0) = 1$, puis on vérifie que la fonction trouvée convient.

  Donc $f(0) = 1$, et l’égalité de la question 7 devient $f(x) - 1 = x$, soit $f(x) = x + 1$ pour tout réel $x$.

  Réciproquement, pour $f(x) = x + 1$ : $(x + 1)(y + 1) - (xy + 1) = xy + x + y + 1 - xy - 1 = x + y$. L’unique solution est la fonction $x \mapsto x + 1$.

  **À retenir.** Pour résoudre une équation dont l’inconnue est une fonction, on raisonne en deux temps : l’**analyse** (si $f$ est solution, alors…) donne une condition nécessaire, et la **synthèse** (on vérifie que la fonction trouvée convient) montre qu’elle est suffisante.
---
