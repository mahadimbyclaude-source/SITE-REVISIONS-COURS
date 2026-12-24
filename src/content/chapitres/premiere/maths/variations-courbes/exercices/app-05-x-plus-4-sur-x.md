---
titre: Un minimum sur un intervalle ouvert
type: application
notion: Quotient, minimum
difficulte: Moyen
ordre: 5

enonce: |
  Soit $f(x) = x + \dfrac{4}{x}$ définie sur $\interoo{0}{+\infty}$.

  1. Montrer que $f'(x) = \dfrac{x^2 - 4}{x^2}$.
  2. Dresser le tableau de variations de $f$.
  3. En déduire que, pour tout $x > 0$, on a $x + \dfrac{4}{x} \geq 4$.

indices:
  - |
    Piste générale : la dérivée de $\dfrac{4}{x}$ est $-\dfrac{4}{x^2}$. Mets ensuite tout au même dénominateur.
  - |
    Plus précis : sur $\interoo{0}{+\infty}$, $x^2 > 0$ et $x + 2 > 0$. Le signe de $f'(x)$ est celui de $x - 2$.

correction: |
  > **1. Démarche.** On dérive terme à terme. On écrit $\dfrac{4}{x} = 4 \times \dfrac{1}{x}$, et la dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$. On réduit ensuite au même dénominateur.

  $f$ est dérivable sur $\interoo{0}{+\infty}$ et

  $$
  \begin{aligned}
  f'(x) &= 1 + 4 \times \left(-\frac{1}{x^2}\right) \\
  &= 1 - \frac{4}{x^2} \\
  &= \frac{x^2}{x^2} - \frac{4}{x^2} \\
  &= \frac{x^2 - 4}{x^2}.
  \end{aligned}
  $$

  > **2. Démarche.** Comme $x^2 > 0$, le signe de $f'(x)$ est celui du numérateur $x^2 - 4$, que l’on factorise.

  **Étape 1 : signe.** $x^2 - 4 = (x - 2)(x + 2)$. Sur $\interoo{0}{+\infty}$, $x + 2 > 0$, donc $f'(x)$ est du signe de $x - 2$ : négatif avant $2$, positif après.

  **Étape 2 : valeur en $2$.** $f(2) = 2 + \dfrac{4}{2} = 4$.

  **Étape 3 : tableau.** La valeur $0$ est exclue, car on ne peut pas diviser par $0$ : on met une double barre.

  $$
  \begin{array}{|c|cccccc|}
  \hline
  x & 0 & & & 2 & & +\infty \\
  \hline
  f'(x) & \| & & - & 0 & + & \\
  \hline
   & \| & & & & & \\
  f & \| & & \searrow & & \nearrow & \\
   & \| & & & 4 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est décroissante sur $\interof{0}{2}$ et croissante sur $\interfo{2}{+\infty}$.

  > **3. Démarche.** L’inégalité demandée s’écrit $f(x) \geq 4$ : elle signifie que $4$ est le minimum de $f$.

  D’après le tableau, $f$ atteint son minimum en $x = 2$, et ce minimum est $f(2) = 4$. Donc, pour tout $x > 0$, $f(x) \geq 4$, c’est-à-dire

  $$
  x + \frac{4}{x} \geq 4.
  $$

  **Conclusion.** L’inégalité est vraie pour tout $x > 0$, avec égalité seulement pour $x = 2$.

  **À retenir.** Le signe d’une dérivée se lit toujours **sur l’intervalle d’étude** : ici, la racine $-2$ n’intervient pas, car $x > 0$. Lire un minimum dans un tableau est un moyen très efficace de prouver une inégalité.
---
