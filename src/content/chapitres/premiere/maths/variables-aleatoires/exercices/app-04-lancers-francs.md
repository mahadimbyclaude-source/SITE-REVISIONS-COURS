---
titre: Les lancers francs
type: application
notion: Loi de probabilité
difficulte: Moyen
ordre: 4

enonce: |
  À l’entraînement, une basketteuse tire des lancers francs. Elle s’arrête dès qu’elle en réussit un, et elle s’autorise au plus $3$ tirs. Chaque tir est réussi avec la probabilité $0,7$, indépendamment des autres. On note $X$ le nombre de tirs effectués.

  1. Représenter la situation par un arbre pondéré.
  2. Quelles valeurs $X$ peut-il prendre ? Déterminer la loi de $X$.
  3. Calculer la probabilité qu’elle tire au moins deux fois.
  4. Calculer la probabilité qu’elle ne réussisse aucun tir. Est-ce le même événement que $\{X = 3\}$ ?

indices:
  - |
    Elle s’arrête après le premier tir s’il est réussi. Elle ne tire le troisième que si les deux premiers sont manqués, et elle s’arrête après ce troisième tir, réussi ou non.
  - |
    $\{X = 3\}$ est réalisé dès que les deux premiers tirs sont manqués : $P(X = 3) = 0,3 \times 0,3$. Pour « au moins deux tirs », passe par l’événement contraire $\{X = 1\}$.

correction: |
  > **1. Démarche.** Chaque niveau de l’arbre est un tir ; on n’ajoute un niveau que si la joueuse continue, c’est-à-dire après un échec. On note $R_i$ « le $i$-ème tir est réussi ».

  - Premier tir : $R_1$ avec $0,7$ (arrêt), $\overline{R_1}$ avec $0,3$.
  - Après $\overline{R_1}$ : $R_2$ avec $0,7$ (arrêt), $\overline{R_2}$ avec $0,3$.
  - Après $\overline{R_1}$ puis $\overline{R_2}$ : $R_3$ avec $0,7$ et $\overline{R_3}$ avec $0,3$ (arrêt dans les deux cas).

  > **2. Démarche.** On associe un nombre de tirs à chaque chemin de l’arbre et on multiplie les probabilités le long des chemins (tirs indépendants).

  $X$ prend les valeurs $1$, $2$ et $3$.

  - $P(X = 1) = P(R_1) = 0,7$ ;
  - $P(X = 2) = P(\overline{R_1} \cap R_2) = 0,3 \times 0,7 = 0,21$ ;
  - $P(X = 3) = P(\overline{R_1} \cap \overline{R_2}) = 0,3 \times 0,3 = 0,09$ (le troisième tir a lieu, quel que soit son résultat).

  | $x_i$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- |
  | $P(X = x_i)$ | $0,7$ | $0,21$ | $0,09$ |

  Vérification : $0,7 + 0,21 + 0,09 = 1$.

  > **3. Démarche.** « Au moins deux tirs » est l’événement $\{X \geq 2\}$, contraire de $\{X = 1\}$.

  $P(X \geq 2) = 1 - P(X = 1) = 1 - 0,7 = 0,3$. (On retrouve $0,21 + 0,09$.)

  > **4. Démarche.** Ne réussir aucun tir, c’est manquer les trois tirs : une seule feuille de l’arbre.

  $P(\overline{R_1} \cap \overline{R_2} \cap \overline{R_3}) = 0,3^3 = 0,027$. Ce n’est pas l’événement $\{X = 3\}$ : quand $X = 3$, le troisième tir peut être réussi. En fait $P(X = 3) = 0,063 + 0,027 = 0,09$, où $0,063 = 0,3 \times 0,3 \times 0,7$.

  **À retenir.** Pour une expérience qui s’arrête dès un succès, on construit l’arbre au fur et à mesure et on associe à chaque chemin la valeur de $X$. Une valeur de $X$ peut correspondre à plusieurs chemins : on additionne leurs probabilités.
---
