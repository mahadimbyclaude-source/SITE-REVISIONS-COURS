---
titre: Limites de suites à l’aide de fonctions
type: application
notion: Limites de fonctions et suites
difficulte: Facile
ordre: 12

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$.

  1. $u_n = \dfrac{3n^2 + 1}{n^2 + n}$
  2. $v_n = n^2\,\mathrm{e}^{-n}$
  3. $w_n = \mathrm{e}^{\frac{n + 1}{n}}$

indices:
  - |
    Si $u_n = f(n)$ et si $f$ a une limite $\ell$ en $+\infty$, alors $(u_n)$ tend aussi vers $\ell$. Introduis la fonction $f$ correspondant à chaque suite.
  - |
    Pour $v_n$, pense aux croissances comparées : $\lim\limits_{x \to +\infty} x^2\,\mathrm{e}^{-x} = 0$. Pour $w_n$, l’exposant $\dfrac{n + 1}{n}$ tend vers $1$.

correction: |
  > **1. Démarche.** On écrit $u_n = f(n)$ et on cherche la limite de $f$ en $+\infty$. Si $f(x)$ tend vers $\ell$, alors $u_n$ tend aussi vers $\ell$.

  **Étape 1 : fonction.** On pose $f(x) = \dfrac{3x^2 + 1}{x^2 + x}$, pour $x > 0$.

  **Étape 2 : limite de $f$.** Forme « $\dfrac{\infty}{\infty}$ » : on factorise par $x^2$.

  $$
  f(x) = \frac{x^2\left(3 + \frac{1}{x^2}\right)}{x^2\left(1 + \frac{1}{x}\right)} = \frac{3 + \frac{1}{x^2}}{1 + \frac{1}{x}},
  $$

  qui tend vers $\dfrac{3}{1} = 3$.

  **Conclusion.** $\lim\limits_{n \to +\infty} u_n = 3$.

  > **2. Démarche.** Forme « $\infty \times 0$ » : on fait apparaître un quotient et on utilise les croissances comparées.

  **Étape 1 : fonction.** On pose $g(x) = x^2\,\mathrm{e}^{-x} = \dfrac{x^2}{\mathrm{e}^x}$. Alors $v_n = g(n)$.

  **Étape 2 : limite de $g$.** Par croissances comparées, $\dfrac{\mathrm{e}^x}{x^2}$ tend vers $+\infty$ en $+\infty$. Son inverse $\dfrac{x^2}{\mathrm{e}^x}$ tend donc vers $0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} v_n = 0$.

  > **3. Démarche.** On cherche d’abord la limite de l’exposant, puis on compose avec l’exponentielle.

  **Étape 1 : exposant.** $\dfrac{n + 1}{n} = \dfrac{n}{n} + \dfrac{1}{n} = 1 + \dfrac{1}{n}$, qui tend vers $1$.

  **Étape 2 : composition.** $\lim\limits_{X \to 1} \mathrm{e}^X = \mathrm{e}^1 = \mathrm{e}$.

  **Conclusion.** $\lim\limits_{n \to +\infty} w_n = \mathrm{e}$.

  **À retenir.** Une suite $u_n = f(n)$ hérite de la limite de $f$ en $+\infty$. L’inverse est faux : une suite peut avoir une limite sans que la fonction en ait une, par exemple $\sin(\pi n)$, qui vaut toujours $0$.
---
