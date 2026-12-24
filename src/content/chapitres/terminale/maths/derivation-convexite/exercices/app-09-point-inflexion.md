---
titre: Chercher un point d’inflexion
type: application
notion: Point d’inflexion
difficulte: Moyen
ordre: 9

enonce: |
  1. Soit $f$ la fonction définie sur $\R$ par $f(x) = x\,\mathrm{e}^x$, et $\mathcal{C}$ sa courbe.
     1. Calculer $f'(x)$ et $f''(x)$.
     2. Étudier la convexité de $f$ et montrer que $\mathcal{C}$ a un unique point d’inflexion $A$, dont on donnera les coordonnées exactes.
     3. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ en $A$, et montrer que $T$ coupe l’axe des abscisses au point d’abscisse $-4$.
     4. Préciser la position de $\mathcal{C}$ par rapport à $T$.
  2. Soit $g$ la fonction définie sur $\R$ par $g(x) = x^4 - 4x^3 + 6x^2$.
     1. Montrer que $g''(x) = 12(x - 1)^2$.
     2. Un élève affirme : « $g''(1) = 0$, donc la courbe de $g$ a un point d’inflexion d’abscisse $1$. » A-t-il raison ?

indices:
  - |
    Question 1 : dérive le produit deux fois. Comme $\mathrm{e}^x > 0$, le signe de $f''(x)$ est celui d’un polynôme du premier degré.
  - |
    Question 2 : pour un point d’inflexion, il faut que $g''$ s’annule **en changeant de signe**. Un carré peut-il changer de signe ?

correction: |
  > **1.a. Démarche.** $f$ est un produit : on dérive avec $(uv)' = u'v + uv'$, on factorise par $\mathrm{e}^x$, puis on recommence.

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^x + x\,\mathrm{e}^x \\
  &= (x + 1)\,\mathrm{e}^x \\
  f''(x) &= 1 \times \mathrm{e}^x + (x + 1)\,\mathrm{e}^x \\
  &= (x + 2)\,\mathrm{e}^x
  \end{aligned}
  $$

  > **1.b. Démarche.** On étudie le signe de $f''(x)$, puis on cherche où il change.

  **Étape 1 : signe.** $\mathrm{e}^x > 0$, donc $f''(x)$ a le signe de $x + 2$ : négatif si $x < -2$, nul en $-2$, positif si $x > -2$.

  **Étape 2 : convexité.** $f$ est concave sur $\interof{-\infty}{-2}$ et convexe sur $\interfo{-2}{+\infty}$.

  **Étape 3 : point d’inflexion.** $f''$ change de signe une seule fois, en $-2$, et $f(-2) = -2\,\mathrm{e}^{-2}$.

  **Conclusion.** $\mathcal{C}$ a un unique point d’inflexion : $A\left(-2\,;\,-2\,\mathrm{e}^{-2}\right)$.

  > **1.c. Démarche.** On utilise $y = f'(-2)(x + 2) + f(-2)$, on factorise par $-\mathrm{e}^{-2}$, puis on résout $y = 0$.

  **Étape 1 : coefficient directeur.** $f'(-2) = (-2 + 1)\,\mathrm{e}^{-2} = -\mathrm{e}^{-2}$.

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  y &= -\mathrm{e}^{-2}(x + 2) - 2\,\mathrm{e}^{-2} \\
  &= -\mathrm{e}^{-2}(x + 2 + 2) \\
  &= -\mathrm{e}^{-2}(x + 4).
  \end{aligned}
  $$

  **Étape 3 : intersection avec l’axe des abscisses.** Comme $\mathrm{e}^{-2} \neq 0$, $y = 0 \iff x + 4 = 0 \iff x = -4$.

  **Conclusion.** $T$ a pour équation $y = -\mathrm{e}^{-2}(x + 4)$ et coupe l’axe des abscisses au point $(-4\,;\,0)$.

  > **1.d. Démarche.** On utilise la convexité : une courbe concave est en dessous de ses tangentes, une courbe convexe est au-dessus.

  - Sur $\interof{-\infty}{-2}$, $f$ est concave : $\mathcal{C}$ est en dessous de $T$.
  - Sur $\interfo{-2}{+\infty}$, $f$ est convexe : $\mathcal{C}$ est au-dessus de $T$.

  **Conclusion.** La courbe traverse sa tangente au point $A$.

  > **2.a. Démarche.** On dérive deux fois, on factorise par $12$ et on reconnaît une identité remarquable.

  $$
  \begin{aligned}
  g'(x) &= 4x^3 - 12x^2 + 12x \\
  g''(x) &= 12x^2 - 24x + 12 \\
  &= 12(x^2 - 2x + 1) \\
  &= 12(x - 1)^2
  \end{aligned}
  $$

  > **2.b. Démarche.** On vérifie si $g''$ **change de signe** en $1$ : c’est cela, et pas seulement $g''(1) = 0$, qui donne un point d’inflexion.

  Pour tout réel $x$, $(x - 1)^2 \geq 0$, donc $g''(x) \geq 0$. $g''$ s’annule en $1$, mais elle est positive avant et après.

  **Conclusion.** L’élève a tort. $g$ est convexe sur $\R$ : sa courbe reste au-dessus de toutes ses tangentes et n’a aucun point d’inflexion.

  **À retenir.** $f''(a) = 0$ est nécessaire mais **pas suffisant**. On vérifie toujours le changement de signe, par exemple avec un tableau.
---
