---
titre: Reconnaître un taux d’accroissement
type: application
notion: Limite en un réel
difficulte: Moyen
ordre: 5

enonce: |
  Chacune des limites suivantes est une forme « $\dfrac{0}{0}$ ». La déterminer.

  1. $\lim\limits_{x \to 1} \dfrac{x^3 - 1}{x - 1}$
  2. $\lim\limits_{x \to 4} \dfrac{\sqrt{x} - 2}{x - 4}$
  3. $\lim\limits_{x \to 0} \dfrac{\mathrm{e}^{2x} - 1}{x}$

indices:
  - |
    Chaque quotient s’écrit $\dfrac{f(x) - f(a)}{x - a}$ pour une fonction $f$ bien choisie : c’est un taux d’accroissement, qui tend vers $f'(a)$.
  - |
    Prends $f(x) = x^3$ et $a = 1$, puis $f(x) = \sqrt{x}$ et $a = 4$, puis $f(x) = \mathrm{e}^{2x}$ et $a = 0$.

correction: |
  **1.** Avec $f(x) = x^3$, on a $f(1) = 1$, donc $\dfrac{x^3 - 1}{x - 1} = \dfrac{f(x) - f(1)}{x - 1}$. Comme $f$ est dérivable en $1$, ce taux d’accroissement tend vers $f'(1) = 3 \times 1^2 = 3$.

  Autre méthode : $x^3 - 1 = (x - 1)(x^2 + x + 1)$, donc pour $x \neq 1$, le quotient vaut $x^2 + x + 1$, qui tend vers $3$.

  **2.** Avec $f(x) = \sqrt{x}$, on a $f(4) = 2$ et $f'(x) = \dfrac{1}{2\sqrt{x}}$ pour $x > 0$. Le quotient est le taux d’accroissement de $f$ entre $4$ et $x$, donc il tend vers $f'(4) = \dfrac{1}{2 \times 2} = \dfrac{1}{4}$.

  Autre méthode, avec la quantité conjuguée : pour $x \neq 4$, $\dfrac{\sqrt{x} - 2}{x - 4} = \dfrac{\sqrt{x} - 2}{\left(\sqrt{x} - 2\right)\left(\sqrt{x} + 2\right)} = \dfrac{1}{\sqrt{x} + 2}$, qui tend vers $\dfrac{1}{4}$.

  **3.** Avec $f(x) = \mathrm{e}^{2x}$, on a $f(0) = 1$ et $f'(x) = 2\,\mathrm{e}^{2x}$. Le quotient est le taux d’accroissement de $f$ entre $0$ et $x$, donc il tend vers $f'(0) = 2$.
---
