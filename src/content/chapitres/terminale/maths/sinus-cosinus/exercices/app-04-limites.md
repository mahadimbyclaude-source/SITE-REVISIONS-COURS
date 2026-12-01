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

  $$
  \frac{\sin(3x)}{x} = 3 \times \frac{\sin(3x)}{3x}.
  $$

  Comme $\dfrac{\sin X}{X} \to 1$ quand $X \to 0$, la limite vaut $3$.

  > **2. Démarche.** C’est encore une forme « $\dfrac{0}{0}$ ». On reconnaît, au signe près, le taux d’accroissement de $\cos$ en $0$.

  $\dfrac{1 - \cos x}{x} = -\dfrac{\cos x - \cos 0}{x - 0}$, qui tend vers $-\cos'(0) = \sin 0 = 0$. La limite vaut $0$.

  > **3. Démarche.** Numérateur et dénominateur tendent vers $0$. En divisant les deux par $x$, on fait apparaître deux limites connues, qui sont des nombres dérivés.

  Pour $x \neq 0$ :

  $$
  \frac{\sin x}{\mathrm{e}^x - 1} = \frac{\dfrac{\sin x}{x}}{\dfrac{\mathrm{e}^x - 1}{x}}.
  $$

  Le numérateur tend vers $1$, et le dénominateur aussi : c’est le taux d’accroissement de l’exponentielle en $0$, qui tend vers $\exp'(0) = 1$. Par quotient, la limite vaut $1$.

  > **4. Démarche.** $\cos x$ n’a pas de limite en $+\infty$, mais il reste entre $-1$ et $1$. On encadre le quotient, puis on applique le théorème des gendarmes.

  Pour $x > 0$, $-1 \leq \cos x \leq 1$ donne $-\dfrac{1}{x} \leq \dfrac{\cos x}{x} \leq \dfrac{1}{x}$. Les deux encadrants tendent vers $0$, donc $\lim\limits_{x \to +\infty} \dfrac{\cos x}{x} = 0$.

  > **5. Démarche.** On minore l’expression par une fonction qui tend vers $+\infty$, puis on applique un théorème de comparaison.

  Comme $\sin x \geq -1$, on a $x + 2\sin x \geq x - 2$ pour tout réel $x$. Or $\lim\limits_{x \to +\infty} (x - 2) = +\infty$, donc par comparaison $\lim\limits_{x \to +\infty} (x + 2\sin x) = +\infty$.

  **À retenir.** En $0$, les formes indéterminées avec $\sin$ ou $\cos$ se règlent avec $\dfrac{\sin X}{X} \to 1$ ou un taux d’accroissement. En l’infini, on encadre $\sin$ et $\cos$ entre $-1$ et $1$, puis on utilise les gendarmes ou la comparaison.
---
