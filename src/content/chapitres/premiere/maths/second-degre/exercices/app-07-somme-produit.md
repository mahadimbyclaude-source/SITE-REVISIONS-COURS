---
titre: Racine évidente, somme et produit
type: application
notion: Somme et produit des racines
difficulte: Moyen
ordre: 7
enonce: |
  1. Vérifier que $1$ est solution de l’équation $5x^2 - 3x - 2 = 0$, puis en déduire l’autre solution sans calculer le discriminant.
  2. Trouver deux nombres réels dont la somme vaut $7$ et le produit vaut $10$.
indices:
  - |
    Si $x_1$ et $x_2$ sont les racines de $ax^2 + bx + c$, on connaît leur somme et leur produit en fonction de $a$, $b$ et $c$.
  - |
    $x_1 x_2 = \dfrac{c}{a}$ et $x_1 + x_2 = -\dfrac{b}{a}$. Pour la 2, deux nombres de somme $S$ et de produit $P$ sont les solutions de $x^2 - Sx + P = 0$.
correction: |
  > **1. Démarche.** On vérifie qu’un nombre est solution en remplaçant $x$ par ce nombre. Ensuite, quand on connaît une racine d’un trinôme, le **produit des racines** $\dfrac{c}{a}$ donne l’autre sans calculer $\Delta$.

  **Étape 1 : $1$ est solution.** On remplace $x$ par $1$ :

  $$
  5 \times 1^2 - 3 \times 1 - 2 = 5 - 3 - 2 = 0.
  $$

  Donc $1$ est bien solution de l’équation.

  **Étape 2 : l’autre solution.** Ici $a = 5$, $b = -3$ et $c = -2$. Si $x_1$ et $x_2$ sont les solutions, alors

  $$
  x_1 \times x_2 = \frac{c}{a} = \frac{-2}{5} = -\frac{2}{5}.
  $$

  Avec $x_1 = 1$, on obtient $1 \times x_2 = -\dfrac{2}{5}$.

  **Conclusion.** L’autre solution est $x_2 = -\dfrac{2}{5}$.

  *Vérification avec la somme :* on doit avoir $x_1 + x_2 = -\dfrac{b}{a} = \dfrac{3}{5}$, et en effet $1 - \dfrac{2}{5} = \dfrac{5}{5} - \dfrac{2}{5} = \dfrac{3}{5}$.

  > **2. Démarche.** On traduit les deux conditions par un système. Par substitution, on se ramène à une équation du second degré.

  **Étape 1 : mise en équation.** On cherche deux réels $x$ et $y$ tels que $x + y = 7$ et $xy = 10$. De la première équation, on tire $y = 7 - x$, que l’on remplace dans la seconde :

  $$
  \begin{aligned}
  & \begin{cases} x + y = 7 \\ xy = 10 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 7 - x \\ x(7 - x) = 10 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 7 - x \\ x^2 - 7x + 10 = 0 \end{cases}
  \end{aligned}
  $$

  En effet, $x(7 - x) = 10 \iff 7x - x^2 = 10 \iff x^2 - 7x + 10 = 0$.

  **Étape 2 : résolution.** $\Delta = (-7)^2 - 4 \times 1 \times 10 = 49 - 40 = 9 > 0$ et $\sqrt{\Delta} = 3$. Donc

  $$
  x = \frac{7 - 3}{2} = 2 \quad \text{ou} \quad x = \frac{7 + 3}{2} = 5.
  $$

  **Étape 3 : calcul de $y$.** Si $x = 2$, alors $y = 7 - 2 = 5$. Si $x = 5$, alors $y = 7 - 5 = 2$. On trouve les mêmes nombres dans les deux cas.

  **Conclusion.** Les deux nombres cherchés sont $2$ et $5$.

  *Vérification :* $2 + 5 = 7$ et $2 \times 5 = 10$.

  **À retenir.** Si un trinôme a deux racines, leur somme est $-\dfrac{b}{a}$ et leur produit est $\dfrac{c}{a}$. Réciproquement, deux nombres de somme $s$ et de produit $p$ sont les solutions de l’équation $x^2 - sx + p = 0$.
---
