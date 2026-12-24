---
titre: Primitives des fonctions usuelles
type: application
notion: Primitives
difficulte: Facile
ordre: 1

enonce: |
  Déterminer une primitive de chacune des fonctions suivantes sur l’intervalle indiqué.

  1. $f_1(x) = 3x^2 - 4x + 1$ sur $\R$
  2. $f_2(x) = \dfrac{1}{x^2}$ sur $\interoo{0}{+\infty}$
  3. $f_3(x) = \dfrac{2}{x} - 1$ sur $\interoo{0}{+\infty}$
  4. $f_4(x) = \mathrm{e}^x + \cos x$ sur $\R$
  5. $f_5(x) = \dfrac{1}{\sqrt{x}}$ sur $\interoo{0}{+\infty}$
  6. $f_6(x) = \sin x - x^3$ sur $\R$

indices:
  - |
    Cherche une primitive de chaque terme séparément, avec le tableau des primitives usuelles : par exemple, une primitive de $x^n$ est $\dfrac{x^{n+1}}{n + 1}$.
  - |
    Écris $\dfrac{1}{x^2} = x^{-2}$ : une primitive est $\dfrac{x^{-1}}{-1}$. Pense à vérifier chaque résultat en le dérivant.

correction: |
  > **Démarche générale.** Une primitive d’une somme est la somme des primitives, et une constante multiplicative se conserve. On cherche donc une primitive de chaque terme dans le tableau, puis on **vérifie en dérivant**.

  **1.** **Étape 1 : primitive de chaque terme.** Une primitive de $x^2$ est $\dfrac{x^3}{3}$, une primitive de $x$ est $\dfrac{x^2}{2}$ et une primitive de $1$ est $x$ :

  $$
  \begin{aligned}
  F_1(x) &= 3 \times \frac{x^3}{3} - 4 \times \frac{x^2}{2} + x \\
  &= x^3 - 2x^2 + x.
  \end{aligned}
  $$

  **Étape 2 : vérification.** $F_1'(x) = 3x^2 - 4x + 1 = f_1(x)$.

  **Conclusion.** Une primitive de $f_1$ sur $\R$ est $F_1(x) = x^3 - 2x^2 + x$.

  **2.** **Étape 1 : écriture en puissance.** $\dfrac{1}{x^2} = x^{-2}$. On applique la formule $x^n \to \dfrac{x^{n+1}}{n + 1}$ avec $n = -2$ :

  $$
  F_2(x) = \frac{x^{-1}}{-1} = -\frac{1}{x}.
  $$

  **Étape 2 : vérification.** La dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$, donc $F_2'(x) = \dfrac{1}{x^2} = f_2(x)$.

  **Conclusion.** Une primitive de $f_2$ sur $\interoo{0}{+\infty}$ est $F_2(x) = -\dfrac{1}{x}$.

  **3.** **Étape 1 : primitive de chaque terme.** Sur $\interoo{0}{+\infty}$, une primitive de $\dfrac{1}{x}$ est $\ln x$, donc une primitive de $\dfrac{2}{x} = 2 \times \dfrac{1}{x}$ est $2\ln x$. Une primitive de $-1$ est $-x$.

  **Étape 2 : vérification.** Avec $F_3(x) = 2\ln x - x$, on a $F_3'(x) = \dfrac{2}{x} - 1 = f_3(x)$.

  **Conclusion.** Une primitive de $f_3$ sur $\interoo{0}{+\infty}$ est $F_3(x) = 2\ln x - x$.

  **4.** **Étape 1 : primitive de chaque terme.** L’exponentielle est sa propre dérivée : une primitive de $\mathrm{e}^x$ est $\mathrm{e}^x$. La dérivée de $\sin$ est $\cos$ : une primitive de $\cos x$ est $\sin x$.

  **Étape 2 : vérification.** Avec $F_4(x) = \mathrm{e}^x + \sin x$, on a $F_4'(x) = \mathrm{e}^x + \cos x = f_4(x)$.

  **Conclusion.** Une primitive de $f_4$ sur $\R$ est $F_4(x) = \mathrm{e}^x + \sin x$.

  **5.** **Étape 1 : lecture du tableau à l’envers.** La dérivée de $\sqrt{x}$ est $\dfrac{1}{2\sqrt{x}}$. Il manque un facteur $2$ : une primitive de $\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$.

  **Étape 2 : vérification.** Avec $F_5(x) = 2\sqrt{x}$ :

  $$
  \begin{aligned}
  F_5'(x) &= 2 \times \frac{1}{2\sqrt{x}} \\
  &= \frac{1}{\sqrt{x}} \\
  &= f_5(x).
  \end{aligned}
  $$

  **Conclusion.** Une primitive de $f_5$ sur $\interoo{0}{+\infty}$ est $F_5(x) = 2\sqrt{x}$.

  **6.** **Étape 1 : primitive de chaque terme.** La dérivée de $\cos$ est $-\sin$ : une primitive de $\sin x$ est donc $-\cos x$ (attention au signe). Une primitive de $x^3$ est $\dfrac{x^4}{4}$.

  **Étape 2 : vérification.** Avec $F_6(x) = -\cos x - \dfrac{x^4}{4}$ :

  $$
  \begin{aligned}
  F_6'(x) &= -(-\sin x) - \frac{4x^3}{4} \\
  &= \sin x - x^3 \\
  &= f_6(x).
  \end{aligned}
  $$

  **Conclusion.** Une primitive de $f_6$ sur $\R$ est $F_6(x) = -\cos x - \dfrac{x^4}{4}$.

  **À retenir.** Chercher une primitive, c’est « remonter » la dérivation : on lit le tableau des dérivées à l’envers. Les erreurs les plus fréquentes portent sur les signes ($\sin \to -\cos$) et les coefficients ($x^n \to \dfrac{x^{n+1}}{n + 1}$) : dériver le résultat permet de les repérer.
---
