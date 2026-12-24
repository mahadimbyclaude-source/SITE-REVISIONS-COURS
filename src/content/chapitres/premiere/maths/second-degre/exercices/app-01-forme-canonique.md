---
titre: Mettre un trinôme sous forme canonique
type: application
notion: Forme canonique
difficulte: Facile
ordre: 1
enonce: |
  Écrire sous forme canonique les trinômes suivants.

  1. $f(x) = x^2 + 6x + 1$
  2. $g(x) = 2x^2 - 8x + 5$
indices:
  - |
    La forme canonique s’écrit $a(x - \alpha)^2 + \beta$. Tu peux soit calculer $\alpha$ et $\beta$ avec les formules du cours, soit faire apparaître le début d’une identité remarquable.
  - |
    $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$. Pour $f$ : $x^2 + 6x$ est le début de $(x + 3)^2 = x^2 + 6x + 9$. Pour $g$, factorise d’abord par $2$ : $g(x) = 2(x^2 - 4x) + 5$.
correction: |
  > **1. Démarche.** La forme canonique d’un trinôme $ax^2 + bx + c$ est $a(x - \alpha)^2 + \beta$, avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$. On lit $a$ et $b$, on calcule $\alpha$, puis $\beta$, et on contrôle en développant.

  **Étape 1 : calcul de $\alpha$.** Pour $f(x) = x^2 + 6x + 1$, on a $a = 1$, $b = 6$ et $c = 1$. Donc

  $$
  \alpha = -\frac{b}{2a} = -\frac{6}{2 \times 1} = -3.
  $$

  **Étape 2 : calcul de $\beta$.** On remplace $x$ par $-3$ dans $f(x)$ :

  $$
  \begin{aligned}
  \beta &= f(-3) \\
  &= (-3)^2 + 6 \times (-3) + 1 \\
  &= 9 - 18 + 1 \\
  &= -8.
  \end{aligned}
  $$

  **Étape 3 : forme canonique.** Comme $x - \alpha = x - (-3) = x + 3$, on obtient

  $$
  \begin{aligned}
  f(x) &= 1 \times (x + 3)^2 + (-8) \\
  &= (x + 3)^2 - 8.
  \end{aligned}
  $$

  *Vérification :* $(x + 3)^2 - 8 = x^2 + 6x + 9 - 8 = x^2 + 6x + 1$. On retrouve bien $f(x)$.

  > **2. Démarche.** Même méthode, avec cette fois $a = 2$. Il ne faut pas oublier ce facteur $a$ devant le carré.

  **Étape 1 : calcul de $\alpha$.** Pour $g(x) = 2x^2 - 8x + 5$, on a $a = 2$, $b = -8$ et $c = 5$. Donc

  $$
  \alpha = -\frac{b}{2a} = -\frac{-8}{2 \times 2} = \frac{8}{4} = 2.
  $$

  **Étape 2 : calcul de $\beta$.**

  $$
  \begin{aligned}
  \beta &= g(2) \\
  &= 2 \times 2^2 - 8 \times 2 + 5 \\
  &= 8 - 16 + 5 \\
  &= -3.
  \end{aligned}
  $$

  **Étape 3 : forme canonique.**

  $$
  g(x) = 2(x - 2)^2 - 3.
  $$

  *Vérification :* $2(x - 2)^2 - 3 = 2(x^2 - 4x + 4) - 3 = 2x^2 - 8x + 8 - 3 = 2x^2 - 8x + 5$. On retrouve bien $g(x)$.

  **À retenir.** Dans $a(x - \alpha)^2 + \beta$, il y a un signe « $-$ » devant $\alpha$ : si $\alpha = -3$, on écrit $(x + 3)^2$. Développer la forme obtenue ne prend que quelques secondes et permet de repérer une erreur de signe.
---
