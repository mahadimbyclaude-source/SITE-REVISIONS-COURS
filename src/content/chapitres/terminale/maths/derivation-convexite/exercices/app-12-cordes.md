---
titre: Encadrer une fonction convexe entre une tangente et une corde
type: application
notion: Inégalités de convexité
difficulte: Moyen
ordre: 12

enonce: |
  1. Soit $f$ la fonction carré et les points $A(-1\,;\,1)$ et $B(2\,;\,4)$ de sa courbe.
     1. Déterminer une équation de la droite $(AB)$.
     2. Montrer par le calcul que $x^2 \leq x + 2$ pour tout $x \in \interff{-1}{2}$. Quel résultat du cours retrouve-t-on ?
  2. On s’intéresse maintenant à la fonction exponentielle sur $\interff{0}{1}$.
     1. Déterminer une équation de la corde qui joint les points de sa courbe d’abscisses $0$ et $1$.
     2. En utilisant la convexité de l’exponentielle, montrer que, pour tout $x \in \interff{0}{1}$ : $1 + x \leq \mathrm{e}^x \leq 1 + (\mathrm{e} - 1)x$.
     3. En déduire un encadrement de $\sqrt{\mathrm{e}} = \mathrm{e}^{0,5}$, et vérifier avec la calculatrice.
  3. Utiliser l’inégalité du milieu avec $a = 0$ et $b = 2$ pour montrer que $\mathrm{e} \leq \dfrac{1 + \mathrm{e}^2}{2}$. Retrouver ce résultat directement.

indices:
  - |
    Une fonction convexe a une courbe en dessous de ses cordes et au-dessus de ses tangentes. La tangente à l’exponentielle en $0$ a pour équation $y = x + 1$.
  - |
    Question 3 : l’inégalité du milieu s’écrit $f\left(\dfrac{a + b}{2}\right) \leq \dfrac{f(a) + f(b)}{2}$ pour $f$ convexe. Pour la vérification directe, pense à une identité remarquable.

correction: |
  **1.a.** Le coefficient directeur de $(AB)$ est $\dfrac{4 - 1}{2 - (-1)} = 1$, donc $(AB)$ a pour équation $y = x + p$ avec $1 = -1 + p$, soit $p = 2$ : $y = x + 2$.

  **1.b.** $x^2 - (x + 2) = x^2 - x - 2 = (x + 1)(x - 2)$. Pour $x \in \interff{-1}{2}$, $x + 1 \geq 0$ et $x - 2 \leq 0$, donc le produit est négatif : $x^2 \leq x + 2$. On retrouve que la fonction carré, convexe, a une courbe **en dessous de ses cordes** entre leurs extrémités.

  **2.a.** La corde joint $(0\,;\,1)$ et $(1\,;\,\mathrm{e})$. Son coefficient directeur est $\dfrac{\mathrm{e} - 1}{1 - 0} = \mathrm{e} - 1$ et son ordonnée à l’origine est $1$ : elle a pour équation $y = 1 + (\mathrm{e} - 1)x$.

  **2.b.** La fonction exponentielle est convexe sur $\R$.

  - Sa courbe est au-dessus de sa tangente en $0$, d’équation $y = x + 1$ : $\mathrm{e}^x \geq 1 + x$.
  - Sur $\interff{0}{1}$, sa courbe est en dessous de la corde de la question 2.a : $\mathrm{e}^x \leq 1 + (\mathrm{e} - 1)x$.

  **2.c.** Avec $x = 0,5$ : $1,5 \leq \sqrt{\mathrm{e}} \leq 1 + \dfrac{\mathrm{e} - 1}{2} = \dfrac{1 + \mathrm{e}}{2} \approx 1,859$. La calculatrice donne $\sqrt{\mathrm{e}} \approx 1,649$, qui est bien dans l’encadrement.

  **3.** L’exponentielle est convexe, donc $\mathrm{e}^{\frac{0 + 2}{2}} \leq \dfrac{\mathrm{e}^0 + \mathrm{e}^2}{2}$, c’est-à-dire $\mathrm{e} \leq \dfrac{1 + \mathrm{e}^2}{2}$.

  Directement : $\dfrac{1 + \mathrm{e}^2}{2} - \mathrm{e} = \dfrac{\mathrm{e}^2 - 2\mathrm{e} + 1}{2} = \dfrac{(\mathrm{e} - 1)^2}{2} \geq 0$.
---
