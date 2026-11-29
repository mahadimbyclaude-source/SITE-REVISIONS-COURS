---
titre: Des inégalités grâce aux tangentes
type: application
notion: Inégalités de convexité
difficulte: Moyen
ordre: 10

enonce: |
  1. Déterminer une équation de la tangente à la courbe de la fonction exponentielle au point d’abscisse $1$. En déduire que, pour tout réel $x$, $\mathrm{e}^x \geq \mathrm{e}\,x$.
  2. En déduire que, pour tout réel $x$, $\mathrm{e}^{x - 1} \geq x$, puis que $\mathrm{e}^{0,1} \geq 1,1$.
  3. Soit $f$ la fonction définie sur $\interfo{-1}{+\infty}$ par $f(x) = \sqrt{1 + x}$.
     1. Calculer $f'(x)$ et $f''(x)$ pour $x > -1$, et en déduire que $f$ est concave sur $\interoo{-1}{+\infty}$.
     2. Déterminer une équation de la tangente à la courbe de $f$ au point d’abscisse $0$.
     3. En déduire que, pour tout $x \geq -1$, $\sqrt{1 + x} \leq 1 + \dfrac{x}{2}$.
     4. Application : montrer que $\sqrt{1,02} \leq 1,01$.

indices:
  - |
    La fonction exponentielle est convexe sur $\R$ : sa courbe est au-dessus de toutes ses tangentes. La tangente au point d’abscisse $a$ a pour équation $y = \mathrm{e}^a(x - a) + \mathrm{e}^a$.
  - |
    Question 3.a : $f'(x) = \dfrac{1}{2\sqrt{1 + x}}$. Pour $f''$, utilise $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$ avec $u(x) = 2\sqrt{1 + x}$. Pour $x = -1$, vérifie l’inégalité à part.

correction: |
  **1.** La tangente au point d’abscisse $1$ a pour équation $y = \mathrm{e}^1(x - 1) + \mathrm{e}^1$, soit $y = \mathrm{e}\,x$. La fonction exponentielle est convexe sur $\R$ (sa dérivée seconde $\mathrm{e}^x$ est positive), donc sa courbe est au-dessus de cette tangente : $\mathrm{e}^x \geq \mathrm{e}\,x$ pour tout réel $x$.

  **2.** En divisant par $\mathrm{e} > 0$ : $\dfrac{\mathrm{e}^x}{\mathrm{e}} = \mathrm{e}^{x - 1} \geq x$ pour tout réel $x$. Avec $x = 1,1$, on obtient $\mathrm{e}^{0,1} \geq 1,1$.

  **3.a.** Pour $x > -1$, $f'(x) = \dfrac{1}{2\sqrt{1 + x}}$. Avec $u(x) = 2\sqrt{1 + x}$ et $u'(x) = \dfrac{2}{2\sqrt{1 + x}} = \dfrac{1}{\sqrt{1 + x}}$ :

  $$
  f''(x) = -\frac{u'(x)}{u(x)^2} = -\frac{\frac{1}{\sqrt{1 + x}}}{4(1 + x)} = -\frac{1}{4(1 + x)\sqrt{1 + x}}.
  $$

  Pour $x > -1$, $1 + x > 0$, donc $f''(x) < 0$ : $f$ est concave sur $\interoo{-1}{+\infty}$.

  **3.b.** $f(0) = 1$ et $f'(0) = \dfrac{1}{2}$. La tangente a pour équation $y = \dfrac{1}{2}(x - 0) + 1$, soit $y = 1 + \dfrac{x}{2}$.

  **3.c.** Comme $f$ est concave sur $\interoo{-1}{+\infty}$, sa courbe est en dessous de cette tangente : $\sqrt{1 + x} \leq 1 + \dfrac{x}{2}$ pour tout $x > -1$. Pour $x = -1$, on a $\sqrt{0} = 0 \leq \dfrac{1}{2}$ : l’inégalité est vraie pour tout $x \geq -1$.

  **3.d.** Avec $x = 0,02$ : $\sqrt{1,02} \leq 1 + 0,01 = 1,01$. En réalité $\sqrt{1,02} \approx 1,00995$ : l’approximation par la tangente est très bonne près de $0$.
---
