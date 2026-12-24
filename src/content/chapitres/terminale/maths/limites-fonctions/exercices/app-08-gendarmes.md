---
titre: Limite finie par encadrement
type: application
notion: Comparaison et encadrement
difficulte: Moyen
ordre: 8

enonce: |
  Déterminer la limite en $+\infty$ de chacune des fonctions suivantes.

  1. $f(x) = \dfrac{3 + \sin x}{x}$
  2. $g(x) = \dfrac{x + \cos x}{x + 1}$
  3. $h(x) = \dfrac{2x - \sin x}{x}$

indices:
  - |
    Encadre d’abord $\sin x$ ou $\cos x$ entre $-1$ et $1$, puis divise par le dénominateur, qui est strictement positif pour $x > 0$.
  - |
    Pour $g$ : $\dfrac{x - 1}{x + 1} \leq g(x) \leq \dfrac{x + 1}{x + 1} = 1$. Pour $h$, sépare la fraction : $h(x) = 2 - \dfrac{\sin x}{x}$.

correction: |
  > **1. Démarche.** On encadre $\sin x$, puis on construit $f(x)$ étape par étape : ajouter $3$, puis diviser par $x > 0$.

  **Étape 1 : encadrement.** Pour tout réel $x$, $-1 \leq \sin x \leq 1$, donc $2 \leq 3 + \sin x \leq 4$. Pour $x > 0$, on divise par $x$ :

  $$
  \frac{2}{x} \leq f(x) \leq \frac{4}{x}.
  $$

  **Étape 2 : limites.** $\dfrac{2}{x}$ et $\dfrac{4}{x}$ tendent vers $0$ en $+\infty$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{x \to +\infty} f(x) = 0$.

  > **2. Démarche.** On encadre le numérateur, puis on divise par $x + 1 > 0$. Il reste à calculer la limite d’un quotient.

  **Étape 1 : encadrement.** Pour tout réel $x$, $-1 \leq \cos x \leq 1$, donc $x - 1 \leq x + \cos x \leq x + 1$. Pour $x > 0$, on divise par $x + 1 > 0$ :

  $$
  \frac{x - 1}{x + 1} \leq g(x) \leq \frac{x + 1}{x + 1} = 1.
  $$

  **Étape 2 : limite du membre de gauche.**

  $$
  \frac{x - 1}{x + 1} = \frac{x\left(1 - \frac{1}{x}\right)}{x\left(1 + \frac{1}{x}\right)} = \frac{1 - \frac{1}{x}}{1 + \frac{1}{x}},
  $$

  qui tend vers $1$. Le membre de droite est constant, égal à $1$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{x \to +\infty} g(x) = 1$.

  > **3. Démarche.** On sépare la fraction en deux : l’une se simplifie, l’autre se traite par encadrement.

  **Étape 1 : séparation.** Pour $x > 0$ :

  $$
  h(x) = \frac{2x}{x} - \frac{\sin x}{x} = 2 - \frac{\sin x}{x}.
  $$

  **Étape 2 : limite de $\dfrac{\sin x}{x}$.** Pour $x > 0$, $-\dfrac{1}{x} \leq \dfrac{\sin x}{x} \leq \dfrac{1}{x}$, et les deux bornes tendent vers $0$. D’après le théorème des gendarmes, $\dfrac{\sin x}{x}$ tend vers $0$.

  **Conclusion.** Par somme, $\lim\limits_{x \to +\infty} h(x) = 2 - 0 = 2$.

  **À retenir.** Avant de diviser une inégalité, on précise toujours le **signe** du diviseur. En $+\infty$, on peut se placer sur $x > 0$.
---
