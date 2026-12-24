---
titre: Deux dés à quatre faces
type: application
notion: Loi de probabilité
difficulte: Facile
ordre: 3

enonce: |
  On lance deux dés tétraédriques équilibrés, dont les faces sont numérotées de $1$ à $4$. On note $S$ la somme des deux résultats.

  1. Recopier et compléter le tableau à double entrée donnant la valeur de $S$ pour chaque issue.
  2. Donner la loi de probabilité de $S$ dans un tableau, et vérifier que la somme des probabilités vaut $1$.
  3. Calculer $P(S \geq 6)$, $P(S \leq 4)$ et la probabilité que $S$ soit impair.

indices:
  - |
    Le tableau a $4$ lignes et $4$ colonnes, soit $16$ issues équiprobables. $S$ prend les valeurs de $2$ à $8$.
  - |
    Pour chaque valeur de $S$, compte les cases du tableau qui la contiennent, puis divise par $16$.

correction: |
  > **1. Démarche.** On écrit dans chaque case la somme du résultat de la ligne (premier dé) et de celui de la colonne (second dé).

  Par exemple, si le premier dé donne $2$ (ligne $2$) et le second $3$ (colonne $3$), la somme vaut $2 + 3 = 5$. On remplit ainsi les $4 \times 4 = 16$ cases :

  | Dé 1 \ Dé 2 | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- |
  | $1$ | $2$ | $3$ | $4$ | $5$ |
  | $2$ | $3$ | $4$ | $5$ | $6$ |
  | $3$ | $4$ | $5$ | $6$ | $7$ |
  | $4$ | $5$ | $6$ | $7$ | $8$ |

  > **2. Démarche.** Les $16$ issues sont équiprobables : pour chaque valeur $s$, $P(S = s)$ est le nombre de cases contenant $s$, divisé par $16$.

  **Étape 1 : comptage.** Les dés sont équilibrés, donc les $16$ cases sont équiprobables. La somme $S$ prend les valeurs entières de $2$ à $8$. On compte le nombre de cases pour chaque valeur : par exemple, $5$ apparaît $4$ fois (sur la diagonale), donc $P(S = 5) = \dfrac{4}{16}$.

  **Étape 2 : loi de $S$.**

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $P(S = s)$ | $\dfrac{1}{16}$ | $\dfrac{2}{16}$ | $\dfrac{3}{16}$ | $\dfrac{4}{16}$ | $\dfrac{3}{16}$ | $\dfrac{2}{16}$ | $\dfrac{1}{16}$ |

  **Étape 3 : vérification.** On additionne toutes les probabilités :

  $$
  \frac{1 + 2 + 3 + 4 + 3 + 2 + 1}{16} = \frac{16}{16} = 1.
  $$

  La somme vaut bien $1$ : aucune case n’a été oubliée.

  > **3. Démarche.** On additionne les probabilités des valeurs qui réalisent chaque événement.

  **Étape 1 : $P(S \geq 6)$.** Les valeurs supérieures ou égales à $6$ sont $6$, $7$ et $8$ :

  $$
  \begin{aligned}
  P(S \geq 6) &= P(S = 6) + P(S = 7) + P(S = 8) \\
  &= \frac{3 + 2 + 1}{16} \\
  &= \frac{6}{16} \\
  &= \frac{3}{8}.
  \end{aligned}
  $$

  **Étape 2 : $P(S \leq 4)$.** Les valeurs inférieures ou égales à $4$ sont $2$, $3$ et $4$ :

  $$
  \begin{aligned}
  P(S \leq 4) &= P(S = 2) + P(S = 3) + P(S = 4) \\
  &= \frac{1 + 2 + 3}{16} \\
  &= \frac{6}{16} \\
  &= \frac{3}{8}.
  \end{aligned}
  $$

  **Étape 3 : $S$ impair.** Les valeurs impaires sont $3$, $5$ et $7$ :

  $$
  \begin{aligned}
  P(S \text{ impair}) &= P(S = 3) + P(S = 5) + P(S = 7) \\
  &= \frac{2 + 4 + 2}{16} \\
  &= \frac{8}{16} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** $P(S \geq 6) = \dfrac{3}{8}$, $P(S \leq 4) = \dfrac{3}{8}$, et $S$ est impair avec la probabilité $\dfrac{1}{2}$.

  **À retenir.** Avec deux dés, un tableau à double entrée donne toutes les issues d’un coup. La loi se lit en comptant les cases, et la somme des probabilités doit valoir $1$.
---
