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
  > **1. Démarche.** En remplaçant $x$ par $1$, on trouve « $\dfrac{0}{0}$ ». On reconnaît un taux d’accroissement $\dfrac{f(x) - f(a)}{x - a}$, dont la limite est le nombre dérivé $f'(a)$.

  **Étape 1 : choix de $f$ et de $a$.** On pose $f(x) = x^3$ et $a = 1$. Alors $f(1) = 1$ et

  $$
  \frac{x^3 - 1}{x - 1} = \frac{f(x) - f(1)}{x - 1}.
  $$

  **Étape 2 : nombre dérivé.** $f$ est dérivable en $1$ et $f'(x) = 3x^2$, donc $f'(1) = 3$.

  **Conclusion.** $\lim\limits_{x \to 1} \dfrac{x^3 - 1}{x - 1} = 3$.

  *Autre méthode :* $x^3 - 1 = (x - 1)(x^2 + x + 1)$. Pour $x \neq 1$, le quotient vaut $x^2 + x + 1$, qui tend vers $3$.

  > **2. Démarche.** Même idée avec la fonction racine carrée, en $a = 4$.

  **Étape 1 : choix de $f$ et de $a$.** On pose $f(x) = \sqrt{x}$ et $a = 4$. Alors $f(4) = 2$ et

  $$
  \frac{\sqrt{x} - 2}{x - 4} = \frac{f(x) - f(4)}{x - 4}.
  $$

  **Étape 2 : nombre dérivé.** Pour $x > 0$, $f'(x) = \dfrac{1}{2\sqrt{x}}$, donc $f'(4) = \dfrac{1}{2 \times 2} = \dfrac{1}{4}$.

  **Conclusion.** $\lim\limits_{x \to 4} \dfrac{\sqrt{x} - 2}{x - 4} = \dfrac{1}{4}$.

  *Autre méthode :* $x - 4 = \left(\sqrt{x} - 2\right)\left(\sqrt{x} + 2\right)$. Pour $x \neq 4$, le quotient vaut $\dfrac{1}{\sqrt{x} + 2}$, qui tend vers $\dfrac{1}{4}$.

  > **3. Démarche.** Ici $a = 0$ : le dénominateur est $x - 0$. On cherche une fonction qui vaut $1$ en $0$.

  **Étape 1 : choix de $f$ et de $a$.** On pose $f(x) = \mathrm{e}^{2x}$ et $a = 0$. Alors $f(0) = \mathrm{e}^0 = 1$ et

  $$
  \frac{\mathrm{e}^{2x} - 1}{x} = \frac{f(x) - f(0)}{x - 0}.
  $$

  **Étape 2 : nombre dérivé.** $f'(x) = 2\,\mathrm{e}^{2x}$, donc $f'(0) = 2 \times 1 = 2$.

  **Conclusion.** $\lim\limits_{x \to 0} \dfrac{\mathrm{e}^{2x} - 1}{x} = 2$.

  **À retenir.** Devant une forme « $\dfrac{0}{0}$ » avec un dénominateur $x - a$, on cherche une fonction $f$ telle que le numérateur soit $f(x) - f(a)$. La limite est alors $f'(a)$.
---
