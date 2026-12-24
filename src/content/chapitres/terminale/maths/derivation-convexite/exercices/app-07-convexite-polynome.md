---
titre: Convexité et point d’inflexion d’un polynôme
type: application
notion: Convexité
difficulte: Facile
ordre: 7

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 6x^2 + 9x + 1$, et $\mathcal{C}$ sa courbe.

  1. Calculer $f'(x)$ et $f''(x)$.
  2. Étudier la convexité de $f$.
  3. Montrer que $\mathcal{C}$ admet un point d’inflexion $I$, dont on donnera les coordonnées.
  4. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ en $I$.
  5. Vérifier que $f(x) - (-3x + 9) = (x - 2)^3$ pour tout réel $x$. Retrouver ainsi la position de $\mathcal{C}$ par rapport à $T$.
  6. Même étude de la convexité et des points d’inflexion pour la fonction $g$ définie sur $\R$ par $g(x) = x^4 - 6x^2$.

indices:
  - |
    $f$ est convexe là où $f''(x) \geq 0$ et concave là où $f''(x) \leq 0$. Un point d’inflexion se trouve là où $f''$ s’annule **en changeant de signe**.
  - |
    Question 6 : $g''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$. Fais un tableau de signes.

correction: |
  > **1. Démarche.** On dérive deux fois le polynôme, puis on factorise $f''(x)$ pour lire son signe.

  $$
  \begin{aligned}
  f'(x) &= 3x^2 - 12x + 9 \\
  f''(x) &= 6x - 12 = 6(x - 2)
  \end{aligned}
  $$

  > **2. Démarche.** $f$ est convexe là où $f''(x) \geq 0$ et concave là où $f''(x) \leq 0$.

  $6(x - 2)$ a le signe de $x - 2$ : négatif si $x < 2$, nul en $2$, positif si $x > 2$.

  **Conclusion.** $f$ est **concave** sur $\interof{-\infty}{2}$ et **convexe** sur $\interfo{2}{+\infty}$.

  > **3. Démarche.** Un point d’inflexion correspond à une valeur où $f''$ s’annule **en changeant de signe**.

  **Étape 1 : abscisse.** D’après la question 2, $f''$ s’annule en changeant de signe en $2$.

  **Étape 2 : ordonnée.** $f(2) = 8 - 24 + 18 + 1 = 3$.

  **Conclusion.** $I(2\,;\,3)$ est un point d’inflexion de $\mathcal{C}$.

  > **4. Démarche.** On utilise $y = f'(2)(x - 2) + f(2)$.

  $f'(2) = 3 \times 4 - 12 \times 2 + 9 = 12 - 24 + 9 = -3$. Donc :

  $$
  \begin{aligned}
  y &= -3(x - 2) + 3 \\
  &= -3x + 6 + 3 \\
  &= -3x + 9.
  \end{aligned}
  $$

  **Conclusion.** $T$ a pour équation $y = -3x + 9$.

  > **5. Démarche.** On développe les deux membres séparément et on compare. Le signe de $(x - 2)^3$ donnera ensuite la position.

  **Étape 1 : membre de gauche.**

  $$
  \begin{aligned}
  f(x) - (-3x + 9) &= x^3 - 6x^2 + 9x + 1 + 3x - 9 \\
  &= x^3 - 6x^2 + 12x - 8.
  \end{aligned}
  $$

  **Étape 2 : membre de droite.**

  $$
  \begin{aligned}
  (x - 2)^3 &= (x - 2)(x^2 - 4x + 4) \\
  &= x^3 - 4x^2 + 4x - 2x^2 + 8x - 8 \\
  &= x^3 - 6x^2 + 12x - 8.
  \end{aligned}
  $$

  Les deux expressions sont égales.

  **Étape 3 : position.** $(x - 2)^3$ a le signe de $x - 2$.

  - Pour $x \leq 2$, la différence est négative : $\mathcal{C}$ est en dessous de $T$ (cohérent avec la concavité).
  - Pour $x \geq 2$, elle est positive : $\mathcal{C}$ est au-dessus de $T$ (cohérent avec la convexité).

  **Conclusion.** La courbe traverse sa tangente au point d’inflexion $I$.

  > **6. Démarche.** On suit le même plan pour $g$ : deux dérivations, signe de $g''$, puis points où ce signe change.

  **Étape 1 : dérivées.**

  $$
  \begin{aligned}
  g'(x) &= 4x^3 - 12x \\
  g''(x) &= 12x^2 - 12 \\
  &= 12(x - 1)(x + 1)
  \end{aligned}
  $$

  **Étape 2 : signe de $g''$.** C’est un trinôme de racines $-1$ et $1$, positif à l’extérieur des racines.

  | $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $g''(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

  **Étape 3 : points d’inflexion.** $g''$ change de signe en $-1$ et en $1$, et $g(-1) = g(1) = 1 - 6 = -5$.

  **Conclusion.** $g$ est convexe sur $\interof{-\infty}{-1}$ et sur $\interfo{1}{+\infty}$, concave sur $\interff{-1}{1}$. Sa courbe a deux points d’inflexion : $(-1\,;\,-5)$ et $(1\,;\,-5)$.

  **À retenir.** Convexe : la courbe est au-dessus de ses tangentes ; concave : elle est en dessous. Au point d’inflexion, elle traverse sa tangente.
---
