---
titre: Factoriser un trinôme
type: application
notion: Factorisation
difficulte: Facile
ordre: 5
enonce: |
  Factoriser, lorsque c’est possible, les trinômes suivants.

  1. $A(x) = 2x^2 + 2x - 12$
  2. $B(x) = 9x^2 - 12x + 4$
indices:
  - |
    Pour factoriser, il faut connaître les racines du trinôme : commence par calculer $\Delta$.
  - |
    Si $\Delta > 0$ : $a(x - x_1)(x - x_2)$. Si $\Delta = 0$ : $a(x - x_0)^2$. N’oublie pas le coefficient $a$ devant !
correction: |
  > **1. Démarche.** Un trinôme $ax^2 + bx + c$ qui a deux racines $x_1$ et $x_2$ se factorise en $a(x - x_1)(x - x_2)$. On calcule donc le discriminant, puis les racines.

  **Étape 1 : discriminant.** Pour $A(x) = 2x^2 + 2x - 12$, $a = 2$, $b = 2$ et $c = -12$ :

  $$
  \begin{aligned}
  \Delta &= 2^2 - 4 \times 2 \times (-12) \\
  &= 4 + 96 \\
  &= 100 > 0.
  \end{aligned}
  $$

  Il y a deux racines, et $\sqrt{\Delta} = 10$.

  **Étape 2 : racines.**

  $$
  \begin{aligned}
  x_1 &= \frac{-2 - 10}{2 \times 2} = \frac{-12}{4} = -3 \\
  x_2 &= \frac{-2 + 10}{2 \times 2} = \frac{8}{4} = 2
  \end{aligned}
  $$

  **Étape 3 : factorisation.** On remplace dans $a(x - x_1)(x - x_2)$, avec $x - (-3) = x + 3$ :

  $$
  A(x) = 2(x + 3)(x - 2).
  $$

  *Vérification :* $2(x + 3)(x - 2) = 2(x^2 - 2x + 3x - 6) = 2(x^2 + x - 6) = 2x^2 + 2x - 12$.

  > **2. Démarche.** Même méthode. Si $\Delta = 0$, le trinôme a une racine double $x_0$ et se factorise en $a(x - x_0)^2$.

  **Étape 1 : discriminant.** Pour $B(x) = 9x^2 - 12x + 4$, $a = 9$, $b = -12$ et $c = 4$ :

  $$
  \begin{aligned}
  \Delta &= (-12)^2 - 4 \times 9 \times 4 \\
  &= 144 - 144 \\
  &= 0.
  \end{aligned}
  $$

  **Étape 2 : racine double.**

  $$
  x_0 = -\frac{b}{2a} = -\frac{-12}{2 \times 9} = \frac{12}{18} = \frac{2}{3}.
  $$

  **Étape 3 : factorisation.** On obtient $B(x) = 9\left(x - \dfrac{2}{3}\right)^2$. On peut l’écrire sans fraction : comme $9 = 3^2$, on fait entrer le facteur $3$ dans la parenthèse.

  $$
  \begin{aligned}
  B(x) &= 3^2\left(x - \frac{2}{3}\right)^2 \\
  &= \left(3x - 3 \times \frac{2}{3}\right)^2 \\
  &= (3x - 2)^2.
  \end{aligned}
  $$

  *Vérification :* $(3x - 2)^2 = 9x^2 - 12x + 4$. On pouvait aussi reconnaître directement cette identité remarquable.

  **À retenir.** Ne pas oublier le facteur $a$ : $(x + 3)(x - 2)$ a les mêmes racines que $A(x)$, mais ce n’est que la moitié de $A(x)$. Et si $\Delta < 0$, le trinôme ne se factorise pas dans $\R$.
---
