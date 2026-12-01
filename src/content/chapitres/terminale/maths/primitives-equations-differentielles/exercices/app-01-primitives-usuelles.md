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

  **1.** $F_1(x) = 3 \times \dfrac{x^3}{3} - 4 \times \dfrac{x^2}{2} + x = x^3 - 2x^2 + x$. Vérification : $F_1'(x) = 3x^2 - 4x + 1$.

  **2.** $\dfrac{1}{x^2} = x^{-2}$, dont une primitive est $\dfrac{x^{-1}}{-1} = -\dfrac{1}{x}$. Donc $F_2(x) = -\dfrac{1}{x}$. Vérification : $F_2'(x) = \dfrac{1}{x^2}$.

  **3.** Une primitive de $\dfrac{1}{x}$ sur $\interoo{0}{+\infty}$ est $\ln x$, donc $F_3(x) = 2\ln x - x$.

  **4.** $F_4(x) = \mathrm{e}^x + \sin x$.

  **5.** Une primitive de $\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$ : $F_5(x) = 2\sqrt{x}$. Vérification : $F_5'(x) = 2 \times \dfrac{1}{2\sqrt{x}} = \dfrac{1}{\sqrt{x}}$.

  **6.** Une primitive de $\sin x$ est $-\cos x$ (attention au signe), donc $F_6(x) = -\cos x - \dfrac{x^4}{4}$.

  **À retenir.** Chercher une primitive, c’est « remonter » la dérivation : on lit le tableau des dérivées à l’envers. Les erreurs les plus fréquentes portent sur les signes ($\sin \to -\cos$) et les coefficients ($x^n \to \dfrac{x^{n+1}}{n + 1}$) : dériver le résultat permet de les repérer.
---
