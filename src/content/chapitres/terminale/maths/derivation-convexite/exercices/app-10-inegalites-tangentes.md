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
  > **1. Démarche.** On écrit l’équation de la tangente, puis on utilise la convexité de l’exponentielle : sa courbe est au-dessus de toutes ses tangentes.

  **Étape 1 : tangente en $1$.** $\exp(1) = \mathrm{e}$ et $\exp'(1) = \mathrm{e}$, donc :

  $$
  \begin{aligned}
  y &= \mathrm{e}(x - 1) + \mathrm{e} \\
  &= \mathrm{e}\,x - \mathrm{e} + \mathrm{e} \\
  &= \mathrm{e}\,x.
  \end{aligned}
  $$

  **Étape 2 : convexité.** La dérivée seconde de l’exponentielle est $\mathrm{e}^x > 0$ : la fonction est convexe sur $\R$.

  **Conclusion.** La courbe est au-dessus de la tangente : pour tout réel $x$, $\mathrm{e}^x \geq \mathrm{e}\,x$.

  > **2. Démarche.** On divise l’inégalité par $\mathrm{e} > 0$, puis on choisit la valeur de $x$ qui donne l’exposant $0{,}1$.

  **Étape 1 : division.** $\dfrac{\mathrm{e}^x}{\mathrm{e}} = \mathrm{e}^{x - 1}$, donc $\mathrm{e}^{x - 1} \geq x$ pour tout réel $x$.

  **Étape 2 : choix de $x$.** On veut $x - 1 = 0{,}1$, donc $x = 1{,}1$.

  **Conclusion.** $\mathrm{e}^{0{,}1} \geq 1{,}1$ (la calculatrice donne $\mathrm{e}^{0{,}1} \approx 1{,}105$).

  > **3.a. Démarche.** On dérive d’abord $\sqrt{u}$, puis l’inverse d’une fonction, avec $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$.

  **Étape 1 : dérivée première.** Pour $x > -1$, $1 + x > 0$ et $f'(x) = \dfrac{1}{2\sqrt{1 + x}}$.

  **Étape 2 : dérivée seconde.** On pose $v(x) = 2\sqrt{1 + x}$. Alors $v'(x) = \dfrac{1}{\sqrt{1 + x}}$ et $v(x)^2 = 4(1 + x)$ :

  $$
  \begin{aligned}
  f''(x) &= -\frac{v'(x)}{v(x)^2} \\
  &= -\frac{1}{\sqrt{1 + x}} \times \frac{1}{4(1 + x)} \\
  &= -\frac{1}{4(1 + x)\sqrt{1 + x}}.
  \end{aligned}
  $$

  **Étape 3 : signe.** Pour $x > -1$, le dénominateur est strictement positif, donc $f''(x) < 0$.

  **Conclusion.** $f$ est concave sur $\interoo{-1}{+\infty}$.

  > **3.b. Démarche.** On calcule $f(0)$ et $f'(0)$, puis on écrit l’équation de la tangente.

  $f(0) = \sqrt{1} = 1$ et $f'(0) = \dfrac{1}{2\sqrt{1}} = \dfrac{1}{2}$.

  **Conclusion.** La tangente a pour équation $y = \dfrac{1}{2}x + 1$, c’est-à-dire $y = 1 + \dfrac{x}{2}$.

  > **3.c. Démarche.** Une courbe concave est **en dessous** de ses tangentes. On traite à part la borne $-1$, où $f$ n’est pas dérivable.

  **Étape 1 : pour $x > -1$.** $f$ est concave, donc $\sqrt{1 + x} \leq 1 + \dfrac{x}{2}$.

  **Étape 2 : pour $x = -1$.** $\sqrt{0} = 0$ et $1 - \dfrac{1}{2} = \dfrac{1}{2}$ : on a bien $0 \leq \dfrac{1}{2}$.

  **Conclusion.** Pour tout $x \geq -1$, $\sqrt{1 + x} \leq 1 + \dfrac{x}{2}$.

  > **3.d. Démarche.** On choisit $x$ tel que $1 + x = 1{,}02$.

  Avec $x = 0{,}02$ :

  $$
  \sqrt{1{,}02} \leq 1 + \frac{0{,}02}{2} = 1{,}01.
  $$

  *Remarque :* en réalité, $\sqrt{1{,}02} \approx 1{,}00995$. Près de $0$, la tangente est une très bonne approximation de la courbe.

  **À retenir.** Pour démontrer une inégalité, on peut l’interpréter comme « courbe au-dessus (ou en dessous) d’une tangente » : la convexité fait alors tout le travail.
---
