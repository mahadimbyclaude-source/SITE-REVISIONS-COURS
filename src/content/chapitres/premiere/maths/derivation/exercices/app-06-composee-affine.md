---
titre: Dériver une fonction composée avec une fonction affine
type: application
notion: Composée avec une fonction affine
difficulte: Moyen
ordre: 6
enonce: |
  Calculer la dérivée des fonctions suivantes.

  1. $f(x) = \sqrt{3x + 6}$ sur $\interoo{-2}{+\infty}$
  2. $g(x) = (2x - 5)^4$ sur $\R$
  3. $h(x) = \dfrac{1}{4 - x}$ sur $\interoo{-\infty}{4}$
indices:
  - |
    Chaque fonction est de la forme $x \mapsto u(ax + b)$ avec $u$ une fonction usuelle : racine carrée, puissance $4$, inverse.
  - |
    La dérivée de $x \mapsto u(ax + b)$ est $x \mapsto a\,u'(ax + b)$. Pour $h$, attention : $a = -1$.
correction: |
  > **1. Démarche.** $f$ est de la forme $x \mapsto g(ax + b)$ : une fonction affine, suivie d’une fonction de référence. On utilise la formule du cours : la dérivée de $x \mapsto g(ax + b)$ est $x \mapsto a \times g'(ax + b)$.

  **Étape 1 : on identifie $a$, $b$ et la fonction de référence.** Ici, $f(x) = \sqrt{3x + 6}$, donc $a = 3$, $b = 6$ et la fonction de référence est $X \mapsto \sqrt{X}$, de dérivée $X \mapsto \dfrac{1}{2\sqrt{X}}$ sur $\interoo{0}{+\infty}$.

  **Étape 2 : dérivabilité.** Si $x > -2$, alors $3x > -6$, donc $3x + 6 > 0$ : la racine carrée est dérivable en $3x + 6$. Donc $f$ est dérivable sur $\interoo{-2}{+\infty}$.

  **Étape 3 : calcul.** On remplace $X$ par $3x + 6$ dans la dérivée de la racine, et on multiplie par $a = 3$ :

  $$
  f'(x) = 3 \times \frac{1}{2\sqrt{3x + 6}} = \frac{3}{2\sqrt{3x + 6}}.
  $$

  **Conclusion.** Pour tout $x > -2$ : $f'(x) = \dfrac{3}{2\sqrt{3x + 6}}$.

  > **2. Démarche.** Même méthode avec la fonction de référence $X \mapsto X^4$. Il serait beaucoup plus long de développer $(2x - 5)^4$.

  Ici, $a = 2$, $b = -5$, et la dérivée de $X \mapsto X^4$ est $X \mapsto 4X^3$. Toutes ces fonctions sont dérivables sur $\R$, donc $g$ aussi, et pour tout réel $x$ :

  $$
  g'(x) = 2 \times 4(2x - 5)^3 = 8(2x - 5)^3.
  $$

  **Conclusion.** Pour tout réel $x$ : $g'(x) = 8(2x - 5)^3$.

  > **3. Démarche.** Même méthode avec la fonction inverse. Attention au coefficient : $4 - x = -1 \times x + 4$, donc $a = -1$.

  Si $x < 4$, alors $4 - x > 0$ : le dénominateur ne s’annule pas et $h$ est dérivable sur $\interoo{-\infty}{4}$. La dérivée de $X \mapsto \dfrac{1}{X}$ est $X \mapsto -\dfrac{1}{X^2}$. Donc

  $$
  \begin{aligned}
  h'(x) &= -1 \times \left(-\frac{1}{(4 - x)^2}\right) \\
  &= \frac{1}{(4 - x)^2}.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $x < 4$ : $h'(x) = \dfrac{1}{(4 - x)^2}$.

  **À retenir.** L’erreur la plus fréquente est d’oublier le facteur $a$, le coefficient de $x$ dans $ax + b$. Avec $a = -1$, cet oubli change le signe de la dérivée, donc le sens de variation de la fonction.
---
