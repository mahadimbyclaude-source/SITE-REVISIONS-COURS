---
titre: Encadrer le cosinus par un polynôme
type: application
notion: Inégalités et convexité
difficulte: Moyen
ordre: 9

enonce: |
  On rappelle que, pour tout réel $x \geq 0$, $\sin x \leq x$.

  1. Soit $g$ la fonction définie sur $\interfo{0}{+\infty}$ par $g(x) = \cos x - 1 + \dfrac{x^2}{2}$. Étudier les variations de $g$ et en déduire que, pour tout $x \geq 0$, $\cos x \geq 1 - \dfrac{x^2}{2}$.
  2. Justifier que cette inégalité est vraie pour tout réel $x$.
  3. En déduire un encadrement de $\cos(0,1)$, et le comparer à la valeur donnée par la calculatrice.
  4. Montrer que, pour tout $x > 0$, $0 \leq \dfrac{1 - \cos x}{x} \leq \dfrac{x}{2}$. En déduire la limite de $\dfrac{1 - \cos x}{x}$ quand $x$ tend vers $0^+$.

indices:
  - |
    $g'(x) = -\sin x + x$ : utilise l’inégalité rappelée pour trouver son signe. Pour la question 2, regarde la parité des deux membres.
  - |
    Pour la question 4, combine $\cos x \leq 1$ et l’inégalité de la question 1, puis divise par $x > 0$. Conclus avec le théorème des gendarmes.

correction: |
  > **1. Démarche.** Pour démontrer une inégalité entre deux fonctions, on étudie leur différence $g$. Ici, le signe de $g'$ découle directement de l’inégalité $\sin x \leq x$ rappelée dans l’énoncé.

  Pour tout $x \geq 0$, $g'(x) = -\sin x + x = x - \sin x \geq 0$. La fonction $g$ est donc croissante sur $\interfo{0}{+\infty}$, et $g(x) \geq g(0) = 1 - 1 + 0 = 0$.

  Ainsi, pour tout $x \geq 0$, $\cos x - 1 + \dfrac{x^2}{2} \geq 0$, c’est-à-dire $\cos x \geq 1 - \dfrac{x^2}{2}$.

  > **2. Démarche.** Les deux membres sont des fonctions paires de $x$ : si l’inégalité est vraie pour $-x \geq 0$, elle l’est aussi pour $x$.

  Soit $x < 0$. Alors $-x > 0$, donc d’après la question 1, $\cos(-x) \geq 1 - \dfrac{(-x)^2}{2}$. Comme $\cos(-x) = \cos x$ et $(-x)^2 = x^2$, on obtient $\cos x \geq 1 - \dfrac{x^2}{2}$. L’inégalité est vraie pour tout réel $x$.

  > **3. Démarche.** On a une minoration (question 1) et une majoration évidente ($\cos x \leq 1$) : on les applique avec $x = 0,1$.

  $1 - \dfrac{0,1^2}{2} \leq \cos(0,1) \leq 1$, soit $0,995 \leq \cos(0,1) \leq 1$. La calculatrice donne $\cos(0,1) \approx 0,995\,004$ : la minoration est excellente.

  > **4. Démarche.** On encadre $1 - \cos x$ entre $0$ et $\dfrac{x^2}{2}$, puis on divise par $x > 0$. Les deux bornes tendent vers $0$ : le théorème des gendarmes conclut.

  Pour tout $x > 0$ : $\cos x \leq 1$ donne $1 - \cos x \geq 0$, et la question 1 donne $1 - \cos x \leq \dfrac{x^2}{2}$. En divisant par $x > 0$ :

  $$
  0 \leq \frac{1 - \cos x}{x} \leq \frac{x}{2}.
  $$

  Comme $\lim\limits_{x \to 0^+} \dfrac{x}{2} = 0$, le théorème des gendarmes donne $\lim\limits_{x \to 0^+} \dfrac{1 - \cos x}{x} = 0$.

  **À retenir.** On peut démontrer des inégalités « en cascade » : $\sin x \leq x$ donne le signe de la dérivée de $g$, donc une nouvelle inégalité sur $\cos x$. Ces encadrements par des polynômes fournissent d’excellentes valeurs approchées pour $x$ proche de $0$.
---
