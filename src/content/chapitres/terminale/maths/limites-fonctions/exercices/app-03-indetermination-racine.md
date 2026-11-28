---
titre: Lever une indétermination avec une racine carrée
type: application
notion: Opérations et formes indéterminées
difficulte: Moyen
ordre: 3

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \sqrt{x^2 + 1} - x$, en $-\infty$.
  2. $f(x) = \sqrt{x^2 + 1} - x$, en $+\infty$.
  3. $g(x) = \dfrac{2x - \sqrt{x}}{x + 1}$, en $+\infty$.
  4. $h(x) = \sqrt{4x^2 + x} - 2x$, en $+\infty$.

indices:
  - |
    Vérifie d’abord s’il y a vraiment une forme indéterminée : en $-\infty$, $-x$ tend vers $+\infty$. Pour une différence « $\infty - \infty$ » avec une racine, utilise la quantité conjuguée.
  - |
    Pour $g$, factorise par $x$ en haut et en bas : $\dfrac{\sqrt{x}}{x} = \dfrac{1}{\sqrt{x}}$. Pour $h$, après la quantité conjuguée, écris $\sqrt{4x^2 + x} = x\sqrt{4 + \frac{1}{x}}$ pour $x > 0$.

correction: |
  **1.** En $-\infty$, $x^2 + 1$ tend vers $+\infty$, donc $\sqrt{x^2 + 1}$ tend vers $+\infty$ (composée). De plus, $-x$ tend vers $+\infty$. Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$ : il n’y a pas de forme indéterminée.

  **2.** En $+\infty$, on a une forme « $\infty - \infty$ ». On multiplie et on divise par la quantité conjuguée $\sqrt{x^2 + 1} + x > 0$ :

  $$
  f(x) = \frac{(x^2 + 1) - x^2}{\sqrt{x^2 + 1} + x} = \frac{1}{\sqrt{x^2 + 1} + x}.
  $$

  Le dénominateur tend vers $+\infty$, donc $\lim\limits_{x \to +\infty} f(x) = 0$.

  **3.** On a une forme « $\dfrac{\infty}{\infty}$ ». Pour $x > 0$, on factorise par $x$ :

  $$
  g(x) = \frac{x\left(2 - \frac{1}{\sqrt{x}}\right)}{x\left(1 + \frac{1}{x}\right)} = \frac{2 - \frac{1}{\sqrt{x}}}{1 + \frac{1}{x}}.
  $$

  Le numérateur tend vers $2$ et le dénominateur vers $1$, donc $\lim\limits_{x \to +\infty} g(x) = 2$.

  **4.** On a une forme « $\infty - \infty$ ». Avec la quantité conjuguée $\sqrt{4x^2 + x} + 2x > 0$ :

  $$
  h(x) = \frac{(4x^2 + x) - 4x^2}{\sqrt{4x^2 + x} + 2x} = \frac{x}{\sqrt{4x^2 + x} + 2x}.
  $$

  Pour $x > 0$, $\sqrt{4x^2 + x} = \sqrt{x^2\left(4 + \frac{1}{x}\right)} = x\sqrt{4 + \frac{1}{x}}$, donc :

  $$
  h(x) = \frac{x}{x\left(\sqrt{4 + \frac{1}{x}} + 2\right)} = \frac{1}{\sqrt{4 + \frac{1}{x}} + 2}.
  $$

  Par composition, $\sqrt{4 + \frac{1}{x}}$ tend vers $\sqrt{4} = 2$. Donc $\lim\limits_{x \to +\infty} h(x) = \dfrac{1}{2 + 2} = \dfrac{1}{4}$.
---
