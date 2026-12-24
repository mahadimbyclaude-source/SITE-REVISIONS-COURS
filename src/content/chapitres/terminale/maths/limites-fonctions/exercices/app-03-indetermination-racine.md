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
  > **1. Démarche.** Avant de transformer l’expression, on vérifie s’il y a vraiment une indétermination. Ici, $x$ tend vers $-\infty$, donc $-x$ tend vers $+\infty$.

  **Étape 1 : chaque terme.** $x^2 + 1$ tend vers $+\infty$, donc par composition $\sqrt{x^2 + 1}$ tend vers $+\infty$. De plus, $-x$ tend vers $+\infty$.

  **Conclusion.** Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$. Il n’y avait pas de forme indéterminée.

  > **2. Démarche.** En $+\infty$, la même expression devient une forme « $\infty - \infty$ ». On utilise la quantité conjuguée.

  **Étape 1 : transformation.** Pour $x > 0$, $\sqrt{x^2 + 1} + x > 0$ :

  $$
  \begin{aligned}
  f(x) &= \frac{\left(\sqrt{x^2 + 1} - x\right)\left(\sqrt{x^2 + 1} + x\right)}{\sqrt{x^2 + 1} + x} \\
  &= \frac{(x^2 + 1) - x^2}{\sqrt{x^2 + 1} + x} \\
  &= \frac{1}{\sqrt{x^2 + 1} + x}.
  \end{aligned}
  $$

  **Étape 2 : limite.** Le dénominateur est la somme de deux termes qui tendent vers $+\infty$ : il tend vers $+\infty$.

  **Conclusion.** Par quotient, $\lim\limits_{x \to +\infty} f(x) = 0$.

  > **3. Démarche.** Forme « $\dfrac{\infty}{\infty}$ ». Le terme dominant est $x$, en haut comme en bas : on factorise par $x$, sachant que $\dfrac{\sqrt{x}}{x} = \dfrac{1}{\sqrt{x}}$.

  **Étape 1 : factorisation.** Pour $x > 0$ :

  $$
  g(x) = \frac{x\left(2 - \frac{1}{\sqrt{x}}\right)}{x\left(1 + \frac{1}{x}\right)} = \frac{2 - \frac{1}{\sqrt{x}}}{1 + \frac{1}{x}}.
  $$

  **Étape 2 : limite.** $\dfrac{1}{\sqrt{x}}$ et $\dfrac{1}{x}$ tendent vers $0$.

  **Conclusion.** $\lim\limits_{x \to +\infty} g(x) = \dfrac{2}{1} = 2$.

  > **4. Démarche.** Forme « $\infty - \infty$ » avec une racine : quantité conjuguée, puis factorisation par $x$ pour lever la seconde indétermination.

  **Étape 1 : quantité conjuguée.** Pour $x > 0$ :

  $$
  \begin{aligned}
  h(x) &= \frac{(4x^2 + x) - (2x)^2}{\sqrt{4x^2 + x} + 2x} \\
  &= \frac{x}{\sqrt{4x^2 + x} + 2x}.
  \end{aligned}
  $$

  **Étape 2 : on sort $x$ de la racine.** Comme $x > 0$, $\sqrt{x^2} = x$ :

  $$
  \begin{aligned}
  \sqrt{4x^2 + x} &= \sqrt{x^2\left(4 + \frac{1}{x}\right)} \\
  &= x\sqrt{4 + \frac{1}{x}}.
  \end{aligned}
  $$

  **Étape 3 : simplification.**

  $$
  \begin{aligned}
  h(x) &= \frac{x}{x\left(\sqrt{4 + \frac{1}{x}} + 2\right)} \\
  &= \frac{1}{\sqrt{4 + \frac{1}{x}} + 2}.
  \end{aligned}
  $$

  **Étape 4 : limite.** $4 + \dfrac{1}{x}$ tend vers $4$, donc par composition la racine tend vers $\sqrt{4} = 2$.

  **Conclusion.** $\lim\limits_{x \to +\infty} h(x) = \dfrac{1}{2 + 2} = \dfrac{1}{4}$.

  **À retenir.** On regarde **toujours** d’abord s’il y a une indétermination : la même expression peut en avoir une en $+\infty$ et pas en $-\infty$. Et $\sqrt{x^2} = x$ seulement si $x \geq 0$.
---
