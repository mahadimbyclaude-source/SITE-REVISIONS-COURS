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
  **1.a.** $f'(x) = \mathrm{e}^x + x\,\mathrm{e}^x = (x + 1)\,\mathrm{e}^x$, puis $f''(x) = \mathrm{e}^x + (x + 1)\,\mathrm{e}^x = (x + 2)\,\mathrm{e}^x$.

  **1.b.** Comme $\mathrm{e}^x > 0$, $f''(x)$ a le signe de $x + 2$. Donc $f$ est concave sur $\interof{-\infty}{-2}$ et convexe sur $\interfo{-2}{+\infty}$.

  $f''$ s’annule en changeant de signe uniquement en $-2$, et $f(-2) = -2\,\mathrm{e}^{-2}$. Le point $A\left(-2\,;\,-2\,\mathrm{e}^{-2}\right)$ est l’unique point d’inflexion de $\mathcal{C}$.

  **1.c.** $f'(-2) = (-2 + 1)\,\mathrm{e}^{-2} = -\mathrm{e}^{-2}$. La tangente $T$ a pour équation :

  $$
  y = -\mathrm{e}^{-2}(x + 2) - 2\,\mathrm{e}^{-2} = -\mathrm{e}^{-2}(x + 4).
  $$

  Pour $y = 0$, comme $\mathrm{e}^{-2} \neq 0$, on obtient $x + 4 = 0$, soit $x = -4$ : $T$ coupe l’axe des abscisses au point $(-4\,;\,0)$.

  **1.d.** Sur $\interof{-\infty}{-2}$, $f$ est concave : $\mathcal{C}$ est en dessous de $T$. Sur $\interfo{-2}{+\infty}$, $f$ est convexe : $\mathcal{C}$ est au-dessus de $T$. La courbe traverse sa tangente en $A$.

  **2.a.** $g'(x) = 4x^3 - 12x^2 + 12x$ et $g''(x) = 12x^2 - 24x + 12 = 12(x^2 - 2x + 1) = 12(x - 1)^2$.

  **2.b.** Non. On a bien $g''(1) = 0$, mais $g''(x) = 12(x - 1)^2 \geq 0$ pour tout réel $x$ : $g''$ **ne change pas de signe** en $1$. La fonction $g$ est convexe sur $\R$, et sa courbe reste au-dessus de toutes ses tangentes, y compris en $1$ : il n’y a pas de point d’inflexion.
---
