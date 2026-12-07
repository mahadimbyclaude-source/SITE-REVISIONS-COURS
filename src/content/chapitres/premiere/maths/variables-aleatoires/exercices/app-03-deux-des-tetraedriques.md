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

  | | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- |
  | $1$ | $2$ | $3$ | $4$ | $5$ |
  | $2$ | $3$ | $4$ | $5$ | $6$ |
  | $3$ | $4$ | $5$ | $6$ | $7$ |
  | $4$ | $5$ | $6$ | $7$ | $8$ |

  > **2. Démarche.** Les $16$ issues sont équiprobables : pour chaque valeur $s$, $P(S = s)$ est le nombre de cases contenant $s$, divisé par $16$.

  | $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $P(S = s)$ | $\dfrac{1}{16}$ | $\dfrac{2}{16}$ | $\dfrac{3}{16}$ | $\dfrac{4}{16}$ | $\dfrac{3}{16}$ | $\dfrac{2}{16}$ | $\dfrac{1}{16}$ |

  Vérification : $\dfrac{1 + 2 + 3 + 4 + 3 + 2 + 1}{16} = \dfrac{16}{16} = 1$.

  > **3. Démarche.** On additionne les probabilités des valeurs qui réalisent chaque événement.

  $$
  P(S \geq 6) = \frac{3 + 2 + 1}{16} = \frac{3}{8}, \qquad P(S \leq 4) = \frac{1 + 2 + 3}{16} = \frac{3}{8}.
  $$

  $S$ est impair quand $S$ vaut $3$, $5$ ou $7$ : $P = \dfrac{2 + 4 + 2}{16} = \dfrac{1}{2}$.

  **À retenir.** Avec deux dés, un tableau à double entrée donne toutes les issues d’un coup. La loi se lit en comptant les cases, et la somme des probabilités doit valoir $1$.
---
