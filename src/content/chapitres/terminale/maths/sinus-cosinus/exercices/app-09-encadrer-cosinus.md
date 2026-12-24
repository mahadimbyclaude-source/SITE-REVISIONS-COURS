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

  **Étape 1 : dérivée.** $g'(x) = -\sin x + \dfrac{2x}{2} = x - \sin x$.

  **Étape 2 : signe.** Pour tout $x \geq 0$, $\sin x \leq x$ (rappel de l’énoncé), donc $g'(x) \geq 0$ : $g$ est croissante sur $\interfo{0}{+\infty}$.

  **Étape 3 : minimum.** Pour tout $x \geq 0$, $g(x) \geq g(0) = \cos 0 - 1 + 0 = 0$.

  **Conclusion.** Pour tout $x \geq 0$, $\cos x - 1 + \dfrac{x^2}{2} \geq 0$, c’est-à-dire $\cos x \geq 1 - \dfrac{x^2}{2}$.

  > **2. Démarche.** Les deux membres sont des fonctions paires de $x$ : si l’inégalité est vraie pour $-x \geq 0$, elle l’est aussi pour $x$.

  **Étape 1 : cas $x \geq 0$.** L’inégalité est vraie d’après la question 1.

  **Étape 2 : cas $x < 0$.** Alors $-x > 0$, et la question 1 donne :

  $$
  \cos(-x) \geq 1 - \frac{(-x)^2}{2}.
  $$

  Or $\cos(-x) = \cos x$ et $(-x)^2 = x^2$, donc $\cos x \geq 1 - \dfrac{x^2}{2}$.

  **Conclusion.** L’inégalité est vraie pour tout réel $x$.

  > **3. Démarche.** On a une minoration (question 1) et une majoration évidente ($\cos x \leq 1$) : on les applique avec $x = 0{,}1$.

  **Étape 1 : minoration.** $1 - \dfrac{0{,}1^2}{2} = 1 - 0{,}005 = 0{,}995$, donc $\cos(0{,}1) \geq 0{,}995$.

  **Étape 2 : majoration.** Un cosinus est toujours inférieur ou égal à $1$.

  **Conclusion.** $0{,}995 \leq \cos(0{,}1) \leq 1$. La calculatrice donne $\cos(0{,}1) \approx 0{,}995\,004$ : la minoration est excellente.

  > **4. Démarche.** On encadre $1 - \cos x$ entre $0$ et $\dfrac{x^2}{2}$, puis on divise par $x > 0$. Les deux bornes tendent vers $0$ : le théorème des gendarmes conclut.

  **Étape 1 : encadrement du numérateur.** $\cos x \leq 1$ donne $1 - \cos x \geq 0$. La question 1 donne $1 - \cos x \leq \dfrac{x^2}{2}$. Donc $0 \leq 1 - \cos x \leq \dfrac{x^2}{2}$.

  **Étape 2 : division par $x > 0$.**

  $$
  0 \leq \frac{1 - \cos x}{x} \leq \frac{x}{2}.
  $$

  **Étape 3 : limite.** $\dfrac{x}{2}$ tend vers $0$ quand $x$ tend vers $0^+$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{x \to 0^+} \dfrac{1 - \cos x}{x} = 0$.

  **À retenir.** On peut démontrer des inégalités « en cascade » : $\sin x \leq x$ donne le signe de la dérivée de $g$, donc une nouvelle inégalité sur $\cos x$. Ces encadrements par des polynômes fournissent d’excellentes valeurs approchées pour $x$ proche de $0$.
---
