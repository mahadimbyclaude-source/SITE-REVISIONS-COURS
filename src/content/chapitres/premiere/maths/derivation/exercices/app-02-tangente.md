---
titre: Écrire l’équation d’une tangente
type: application
notion: Équation d’une tangente
difficulte: Facile
ordre: 2
enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 2x$, et $\mathcal{C}_f$ sa courbe représentative.

  1. Déterminer une équation de la tangente à $\mathcal{C}_f$ au point d’abscisse $1$.
  2. Même question au point d’abscisse $0$.
indices:
  - |
    Il te faut deux nombres : l’ordonnée du point, $f(a)$, et le coefficient directeur de la tangente, $f'(a)$.
  - |
    $f'(x) = 3x^2 - 2$. Remplace ensuite dans $y = f'(a)(x - a) + f(a)$.
correction: |
  > **1. Démarche.** La tangente à $\mathcal{C}_f$ au point d’abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$. Il faut donc trois choses : la fonction dérivée $f'$, le nombre $f(a)$ (l’ordonnée du point) et le nombre $f'(a)$ (le coefficient directeur de la tangente). Ici, $a = 1$.

  **Étape 1 : calcul de la dérivée.** $f$ est une fonction polynôme, donc elle est dérivable sur $\R$. La dérivée de $x^3$ est $3x^2$ et celle de $2x$ est $2$, donc, pour tout réel $x$ :

  $$
  f'(x) = 3x^2 - 2.
  $$

  **Étape 2 : calcul de $f(1)$ et de $f'(1)$.**

  $$
  \begin{aligned}
  f(1) &= 1^3 - 2 \times 1 = 1 - 2 = -1 \\
  f'(1) &= 3 \times 1^2 - 2 = 3 - 2 = 1.
  \end{aligned}
  $$

  **Étape 3 : équation de la tangente.** On remplace dans la formule $y = f'(1)(x - 1) + f(1)$ :

  $$
  \begin{aligned}
  y &= 1 \times (x - 1) + (-1) \\
  &= x - 1 - 1 \\
  &= x - 2.
  \end{aligned}
  $$

  **Conclusion.** La tangente à $\mathcal{C}_f$ au point d’abscisse $1$ a pour équation $y = x - 2$.

  *Vérification :* pour $x = 1$, on trouve $y = 1 - 2 = -1 = f(1)$. La droite passe bien par le point de la courbe d’abscisse $1$.

  > **2. Démarche.** La méthode est la même avec $a = 0$. La dérivée est déjà calculée : il reste à calculer $f(0)$ et $f'(0)$.

  $$
  \begin{aligned}
  f(0) &= 0^3 - 2 \times 0 = 0 \\
  f'(0) &= 3 \times 0^2 - 2 = -2.
  \end{aligned}
  $$

  On remplace dans la formule $y = f'(0)(x - 0) + f(0)$ :

  $$
  y = -2 \times (x - 0) + 0 = -2x.
  $$

  **Conclusion.** La tangente à $\mathcal{C}_f$ au point d’abscisse $0$ a pour équation $y = -2x$. Elle passe par l’origine du repère.

  **À retenir.** Ne pas confondre $f(a)$ et $f'(a)$ : $f(a)$ donne la **hauteur** du point de la courbe, $f'(a)$ donne la **pente** de la tangente. Pour contrôler une équation de tangente, on vérifie que la droite passe par le point $(a\,;\,f(a))$.
---
