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
  > **1.a. Démarche.** On calcule le coefficient directeur avec les deux points, puis l’ordonnée à l’origine avec l’un d’eux.

  **Étape 1 : coefficient directeur.** $m = \dfrac{y_B - y_A}{x_B - x_A} = \dfrac{4 - 1}{2 - (-1)} = \dfrac{3}{3} = 1$.

  **Étape 2 : ordonnée à l’origine.** $(AB)$ a une équation de la forme $y = x + p$. Avec $A(-1\,;\,1)$ : $1 = -1 + p$, donc $p = 2$.

  **Conclusion.** $(AB)$ a pour équation $y = x + 2$.

  > **1.b. Démarche.** On étudie le signe de la différence $x^2 - (x + 2)$, en la factorisant.

  **Étape 1 : factorisation.** $x^2 - x - 2 = (x + 1)(x - 2)$ : ses racines sont les abscisses de $A$ et de $B$.

  **Étape 2 : signe.** Pour $x \in \interff{-1}{2}$, $x + 1 \geq 0$ et $x - 2 \leq 0$, donc le produit est négatif ou nul.

  **Conclusion.** Pour tout $x \in \interff{-1}{2}$, $x^2 \leq x + 2$. On retrouve le résultat du cours : la courbe d’une fonction convexe est **en dessous de ses cordes**.

  > **2.a. Démarche.** On fait le même calcul avec les points de la courbe de l’exponentielle d’abscisses $0$ et $1$.

  **Étape 1 : points.** $\mathrm{e}^0 = 1$ et $\mathrm{e}^1 = \mathrm{e}$ : la corde joint $(0\,;\,1)$ et $(1\,;\,\mathrm{e})$.

  **Étape 2 : équation.** Le coefficient directeur est $\dfrac{\mathrm{e} - 1}{1 - 0} = \mathrm{e} - 1$, et l’ordonnée à l’origine est $1$.

  **Conclusion.** La corde a pour équation $y = 1 + (\mathrm{e} - 1)x$.

  > **2.b. Démarche.** L’exponentielle est convexe : sa courbe est au-dessus de ses tangentes et en dessous de ses cordes. On utilise les deux propriétés.

  **Étape 1 : minoration.** La tangente en $0$ a pour équation $y = \mathrm{e}^0(x - 0) + \mathrm{e}^0 = x + 1$. La courbe est au-dessus : $\mathrm{e}^x \geq 1 + x$.

  **Étape 2 : majoration.** Sur $\interff{0}{1}$, la courbe est en dessous de la corde : $\mathrm{e}^x \leq 1 + (\mathrm{e} - 1)x$.

  **Conclusion.** Pour tout $x \in \interff{0}{1}$, $1 + x \leq \mathrm{e}^x \leq 1 + (\mathrm{e} - 1)x$.

  > **2.c. Démarche.** On remplace $x$ par $0{,}5$, qui appartient bien à $\interff{0}{1}$.

  $$
  \begin{aligned}
  1 + 0{,}5 &\leq \mathrm{e}^{0{,}5} \\
  &\leq 1 + \frac{\mathrm{e} - 1}{2} \\
  &= \frac{1 + \mathrm{e}}{2} \approx 1{,}859.
  \end{aligned}
  $$

  **Conclusion.** $1{,}5 \leq \sqrt{\mathrm{e}} \leq \dfrac{1 + \mathrm{e}}{2}$. La calculatrice donne $\sqrt{\mathrm{e}} \approx 1{,}649$, qui est bien dans l’encadrement.

  > **3. Démarche.** L’inégalité du milieu dit que, pour une fonction convexe, $f\left(\dfrac{a + b}{2}\right) \leq \dfrac{f(a) + f(b)}{2}$. On l’applique à l’exponentielle.

  **Étape 1 : avec la convexité.** Pour $a = 0$ et $b = 2$, le milieu est $1$ :

  $$
  \mathrm{e}^1 \leq \frac{\mathrm{e}^0 + \mathrm{e}^2}{2} = \frac{1 + \mathrm{e}^2}{2}.
  $$

  **Étape 2 : directement.** On étudie le signe de la différence :

  $$
  \begin{aligned}
  \frac{1 + \mathrm{e}^2}{2} - \mathrm{e} &= \frac{\mathrm{e}^2 - 2\mathrm{e} + 1}{2} \\
  &= \frac{(\mathrm{e} - 1)^2}{2} \geq 0.
  \end{aligned}
  $$

  **Conclusion.** Les deux méthodes donnent $\mathrm{e} \leq \dfrac{1 + \mathrm{e}^2}{2}$.

  **À retenir.** Pour une fonction convexe : tangentes en dessous, cordes au-dessus. On obtient un encadrement avec une tangente (minorant) et une corde (majorant).
---
