---
titre: Quotients et différences d’exponentielles
type: application
notion: Exponentielle et croissances comparées
difficulte: Moyen
ordre: 11

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \dfrac{\mathrm{e}^x + 1}{\mathrm{e}^x + 2}$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = \mathrm{e}^{2x} - 3\,\mathrm{e}^x$, en $+\infty$.
  3. $h(x) = \dfrac{\mathrm{e}^{2x} - 1}{\mathrm{e}^{2x} + \mathrm{e}^x}$, en $+\infty$ puis en $-\infty$.

indices:
  - |
    En $+\infty$, factorise par l’exponentielle qui « domine » ($\mathrm{e}^x$ ou $\mathrm{e}^{2x}$). En $-\infty$, les exponentielles tendent vers $0$ : il n’y a souvent plus d’indétermination.
  - |
    Pour $g$ : $\mathrm{e}^{2x} - 3\,\mathrm{e}^x = \mathrm{e}^x\left(\mathrm{e}^x - 3\right)$. Pour $h$ en $+\infty$, divise le numérateur et le dénominateur par $\mathrm{e}^{2x}$.

correction: |
  > **1. Démarche.** En $+\infty$, forme « $\dfrac{\infty}{\infty}$ » : on factorise par le terme dominant $\mathrm{e}^x$. En $-\infty$, $\mathrm{e}^x$ tend vers $0$ et il n’y a pas d’indétermination.

  **Étape 1 : en $+\infty$.** Comme $\mathrm{e}^x > 0$ :

  $$
  f(x) = \frac{\mathrm{e}^x\left(1 + \mathrm{e}^{-x}\right)}{\mathrm{e}^x\left(1 + 2\,\mathrm{e}^{-x}\right)} = \frac{1 + \mathrm{e}^{-x}}{1 + 2\,\mathrm{e}^{-x}}.
  $$

  $\mathrm{e}^{-x}$ tend vers $0$, donc $\lim\limits_{x \to +\infty} f(x) = \dfrac{1}{1} = 1$.

  **Étape 2 : en $-\infty$.** $\mathrm{e}^x$ tend vers $0$, donc $\lim\limits_{x \to -\infty} f(x) = \dfrac{0 + 1}{0 + 2} = \dfrac{1}{2}$.

  **Conclusion.** La courbe a deux asymptotes horizontales : $y = 1$ en $+\infty$ et $y = \dfrac{1}{2}$ en $-\infty$.

  > **2. Démarche.** Forme « $\infty - \infty$ ». On utilise $\mathrm{e}^{2x} = \mathrm{e}^x \times \mathrm{e}^x$ pour factoriser par $\mathrm{e}^x$.

  **Étape 1 : factorisation.**

  $$
  g(x) = \mathrm{e}^x \times \mathrm{e}^x - 3\,\mathrm{e}^x = \mathrm{e}^x\left(\mathrm{e}^x - 3\right).
  $$

  **Étape 2 : limites.** En $+\infty$, $\mathrm{e}^x$ et $\mathrm{e}^x - 3$ tendent vers $+\infty$.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} g(x) = +\infty$.

  > **3. Démarche.** En $+\infty$, le terme dominant est $\mathrm{e}^{2x}$ : on divise le numérateur et le dénominateur par $\mathrm{e}^{2x}$. En $-\infty$, on étudie directement chaque limite.

  **Étape 1 : en $+\infty$.** On utilise $\dfrac{\mathrm{e}^x}{\mathrm{e}^{2x}} = \mathrm{e}^{x - 2x} = \mathrm{e}^{-x}$ :

  $$
  h(x) = \frac{1 - \mathrm{e}^{-2x}}{1 + \mathrm{e}^{-x}}.
  $$

  $\mathrm{e}^{-2x}$ et $\mathrm{e}^{-x}$ tendent vers $0$, donc $\lim\limits_{x \to +\infty} h(x) = 1$.

  **Étape 2 : en $-\infty$.** $\mathrm{e}^{2x}$ et $\mathrm{e}^x$ tendent vers $0$. Le numérateur tend vers $-1$. Le dénominateur tend vers $0$ en restant strictement positif, car c’est une somme d’exponentielles.

  **Conclusion.** Par quotient, $\lim\limits_{x \to -\infty} h(x) = -\infty$.

  **À retenir.** En $+\infty$, on factorise par l’exponentielle de plus grand exposant. En $-\infty$, les exponentielles $\mathrm{e}^x$ et $\mathrm{e}^{2x}$ tendent vers $0$ : l’indétermination disparaît souvent.
---
