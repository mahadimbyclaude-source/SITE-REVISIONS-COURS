---
titre: Dérivées usuelles et sommes
type: application
notion: Dérivées usuelles
difficulte: Facile
ordre: 3
enonce: |
  Calculer la dérivée de chacune des fonctions suivantes.

  1. $f(x) = 4x^3 - 5x^2 + 7x - 1$ sur $\R$
  2. $g(x) = 3\sqrt{x} - \dfrac{2}{x}$ sur $\interoo{0}{+\infty}$
  3. $h(x) = \dfrac{x^4}{2} + 1$ sur $\R$
indices:
  - |
    Une somme se dérive terme à terme et une constante multiplicative se conserve : $(ku)' = ku'$.
  - |
    Utilise $(x^n)' = nx^{n-1}$, $\left(\sqrt{x}\right)' = \dfrac{1}{2\sqrt{x}}$ et $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$. Pour $h$, écris $\dfrac{x^4}{2} = \dfrac{1}{2} \times x^4$.
correction: |
  > **1. Démarche.** $f$ est une somme de termes de la forme « constante $\times$ puissance de $x$ ». On dérive **terme à terme**, avec $(ku)' = k\,u'$ et $(x^n)' = nx^{n-1}$.

  $f$ est une fonction polynôme, donc elle est dérivable sur $\R$. On dérive chaque terme :

  - la dérivée de $4x^3$ est $4 \times 3x^2 = 12x^2$ ;
  - la dérivée de $-5x^2$ est $-5 \times 2x = -10x$ ;
  - la dérivée de $7x$ est $7$ ;
  - la dérivée de la constante $-1$ est $0$.

  **Conclusion.** Pour tout réel $x$ : $f'(x) = 12x^2 - 10x + 7$.

  > **2. Démarche.** On écrit d’abord $g$ avec les fonctions de référence $\sqrt{x}$ et $\dfrac{1}{x}$, dont on connaît les dérivées, puis on dérive terme à terme.

  La fonction racine carrée et la fonction inverse sont dérivables sur $\interoo{0}{+\infty}$, donc $g$ aussi. Pour tout $x > 0$ :

  $$
  g(x) = 3 \times \sqrt{x} - 2 \times \frac{1}{x}.
  $$

  On utilise $\left(\sqrt{x}\right)' = \dfrac{1}{2\sqrt{x}}$ et $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$ :

  $$
  \begin{aligned}
  g'(x) &= 3 \times \frac{1}{2\sqrt{x}} - 2 \times \left(-\frac{1}{x^2}\right) \\
  &= \frac{3}{2\sqrt{x}} + \frac{2}{x^2}.
  \end{aligned}
  $$

  Le second terme est précédé d’un signe $+$, car on multiplie $-2$ par un nombre négatif.

  **Conclusion.** Pour tout $x > 0$ : $g'(x) = \dfrac{3}{2\sqrt{x}} + \dfrac{2}{x^2}$.

  > **3. Démarche.** Diviser par $2$, c’est multiplier par la constante $\dfrac{1}{2}$ : inutile d’utiliser la formule du quotient.

  $h$ est une fonction polynôme, donc elle est dérivable sur $\R$. On écrit $h(x) = \dfrac{1}{2} \times x^4 + 1$. Comme $(x^4)' = 4x^3$ et que la dérivée de la constante $1$ est $0$ :

  $$
  h'(x) = \frac{1}{2} \times 4x^3 + 0 = 2x^3.
  $$

  **Conclusion.** Pour tout réel $x$ : $h'(x) = 2x^3$.

  **À retenir.** Une constante **multiplicative** se conserve quand on dérive ($(3\sqrt{x})' = 3 \times \frac{1}{2\sqrt{x}}$), alors qu’une constante **ajoutée** disparaît (sa dérivée est nulle).
---
