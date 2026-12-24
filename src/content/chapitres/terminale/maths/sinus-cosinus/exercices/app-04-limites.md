---
titre: Limites avec sinus et cosinus
type: application
notion: Limites
difficulte: Moyen
ordre: 4

enonce: |
  Déterminer les limites suivantes.

  1. $\lim\limits_{x \to 0} \dfrac{\sin(3x)}{x}$
  2. $\lim\limits_{x \to 0} \dfrac{1 - \cos x}{x}$
  3. $\lim\limits_{x \to 0} \dfrac{\sin x}{\mathrm{e}^x - 1}$
  4. $\lim\limits_{x \to +\infty} \dfrac{\cos x}{x}$
  5. $\lim\limits_{x \to +\infty} (x + 2\sin x)$

indices:
  - |
    En $0$, fais apparaître un taux d’accroissement ou la limite de référence $\dfrac{\sin X}{X} \to 1$. Pour la question 3, divise numérateur et dénominateur par $x$.
  - |
    En $+\infty$, $\cos x$ et $\sin x$ n’ont pas de limite : encadre-les entre $-1$ et $1$, puis utilise le théorème des gendarmes ou un théorème de comparaison.

correction: |
  > **1. Démarche.** C’est une forme « $\dfrac{0}{0}$ ». On fait apparaître la limite de référence $\dfrac{\sin X}{X}$ avec $X = 3x$, qui tend vers $0$.

  **Étape 1 : transformation.** On multiplie et on divise par $3$ :

  $$
  \frac{\sin(3x)}{x} = 3 \times \frac{\sin(3x)}{3x}.
  $$

  **Étape 2 : limite de référence.** Quand $x$ tend vers $0$, $X = 3x$ tend aussi vers $0$, donc $\dfrac{\sin X}{X}$ tend vers $1$.

  **Conclusion.** $\lim\limits_{x \to 0} \dfrac{\sin(3x)}{x} = 3 \times 1 = 3$.

  > **2. Démarche.** C’est encore une forme « $\dfrac{0}{0}$ ». On reconnaît, au signe près, le taux d’accroissement de $\cos$ en $0$.

  **Étape 1 : taux de variation.** Comme $\cos 0 = 1$ :

  $$
  \frac{1 - \cos x}{x} = -\frac{\cos x - \cos 0}{x - 0}.
  $$

  **Étape 2 : nombre dérivé.** $\cos$ est dérivable en $0$, donc ce taux de variation tend vers $\cos'(0) = -\sin 0 = 0$.

  **Conclusion.** $\lim\limits_{x \to 0} \dfrac{1 - \cos x}{x} = -0 = 0$.

  > **3. Démarche.** Numérateur et dénominateur tendent vers $0$. En divisant les deux par $x$, on fait apparaître deux limites connues, qui sont des nombres dérivés.

  **Étape 1 : transformation.** Pour $x \neq 0$, on divise le numérateur et le dénominateur par $x$ :

  $$
  \frac{\sin x}{\mathrm{e}^x - 1} = \frac{\dfrac{\sin x}{x}}{\dfrac{\mathrm{e}^x - 1}{x}}.
  $$

  **Étape 2 : numérateur.** $\dfrac{\sin x}{x}$ tend vers $1$ (limite de référence).

  **Étape 3 : dénominateur.** $\dfrac{\mathrm{e}^x - 1}{x} = \dfrac{\mathrm{e}^x - \mathrm{e}^0}{x - 0}$ est le taux de variation de l’exponentielle en $0$ : il tend vers $\exp'(0) = 1$.

  **Conclusion.** Par quotient, $\lim\limits_{x \to 0} \dfrac{\sin x}{\mathrm{e}^x - 1} = \dfrac{1}{1} = 1$.

  > **4. Démarche.** $\cos x$ n’a pas de limite en $+\infty$, mais il reste entre $-1$ et $1$. On encadre le quotient, puis on applique le théorème des gendarmes.

  **Étape 1 : encadrement.** Pour tout $x > 0$, $-1 \leq \cos x \leq 1$. On divise par $x > 0$ :

  $$
  -\frac{1}{x} \leq \frac{\cos x}{x} \leq \frac{1}{x}.
  $$

  **Étape 2 : limites des bornes.** $-\dfrac{1}{x}$ et $\dfrac{1}{x}$ tendent vers $0$ quand $x$ tend vers $+\infty$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{x \to +\infty} \dfrac{\cos x}{x} = 0$.

  > **5. Démarche.** On minore l’expression par une fonction qui tend vers $+\infty$, puis on applique un théorème de comparaison.

  **Étape 1 : minoration.** Pour tout réel $x$, $\sin x \geq -1$, donc $2\sin x \geq -2$, puis $x + 2\sin x \geq x - 2$.

  **Étape 2 : limite du minorant.** $x - 2$ tend vers $+\infty$ quand $x$ tend vers $+\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{x \to +\infty} (x + 2\sin x) = +\infty$.

  **À retenir.** En $0$, les formes indéterminées avec $\sin$ ou $\cos$ se règlent avec $\dfrac{\sin X}{X} \to 1$ ou un taux d’accroissement. En l’infini, on encadre $\sin$ et $\cos$ entre $-1$ et $1$, puis on utilise les gendarmes ou la comparaison.
---
