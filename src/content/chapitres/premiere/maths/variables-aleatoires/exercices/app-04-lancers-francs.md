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

  Chaque tir est réussi avec la probabilité $0{,}7$, donc manqué avec la probabilité $1 - 0{,}7 = 0{,}3$.

  - Au premier tir, si elle réussit ($R_1$), elle s’arrête : la branche ne se prolonge pas.
  - Si elle manque ($\overline{R_1}$), elle tire une deuxième fois, et s’arrête si elle réussit ($R_2$).
  - Si elle manque encore ($\overline{R_2}$), elle tire une troisième et dernière fois, puis s’arrête dans tous les cas.

  $$
  \begin{array}{ccccccc}
   & \overset{0{,}7}{\nearrow} & R_1 & & & & \\
  \bullet & & & \overset{0{,}7}{\nearrow} & R_2 & & \\
   & \underset{0{,}3}{\searrow} & \overline{R_1} & & & \overset{0{,}7}{\nearrow} & R_3 \\
   & & & \underset{0{,}3}{\searrow} & \overline{R_2} & & \\
   & & & & & \underset{0{,}3}{\searrow} & \overline{R_3}
  \end{array}
  $$

  > **2. Démarche.** On associe un nombre de tirs à chaque chemin de l’arbre et on multiplie les probabilités le long des chemins (tirs indépendants).

  **Étape 1 : valeurs.** Elle tire au moins une fois et au plus trois fois : $X$ prend les valeurs $1$, $2$ et $3$.

  **Étape 2 : $P(X = 1)$.** Elle ne tire qu’une fois quand le premier tir est réussi :

  $$
  P(X = 1) = P(R_1) = 0{,}7.
  $$

  **Étape 3 : $P(X = 2)$.** Elle tire exactement deux fois quand le premier tir est manqué et le deuxième réussi :

  $$
  \begin{aligned}
  P(X = 2) &= P(\overline{R_1} \cap R_2) \\
  &= 0{,}3 \times 0{,}7 \\
  &= 0{,}21.
  \end{aligned}
  $$

  **Étape 4 : $P(X = 3)$.** Le troisième tir a lieu dès que les deux premiers sont manqués, quel que soit son résultat :

  $$
  \begin{aligned}
  P(X = 3) &= P(\overline{R_1} \cap \overline{R_2}) \\
  &= 0{,}3 \times 0{,}3 \\
  &= 0{,}09.
  \end{aligned}
  $$

  **Conclusion.** La loi de $X$ est donnée par le tableau suivant :

  | $x_i$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- |
  | $P(X = x_i)$ | $0{,}7$ | $0{,}21$ | $0{,}09$ |

  *Vérification :* $0{,}7 + 0{,}21 + 0{,}09 = 1$.

  > **3. Démarche.** « Au moins deux tirs » est l’événement $\{X \geq 2\}$, contraire de $\{X = 1\}$.

  $$
  \begin{aligned}
  P(X \geq 2) &= 1 - P(X = 1) \\
  &= 1 - 0{,}7 \\
  &= 0{,}3.
  \end{aligned}
  $$

  *Vérification :* $P(X = 2) + P(X = 3) = 0{,}21 + 0{,}09 = 0{,}3$.

  **Conclusion.** La probabilité qu’elle tire au moins deux fois est $0{,}3$.

  > **4. Démarche.** Ne réussir aucun tir, c’est manquer les trois tirs : une seule feuille de l’arbre.

  **Étape 1 : calcul.** Les tirs sont indépendants, donc on multiplie les probabilités le long du chemin :

  $$
  \begin{aligned}
  P(\overline{R_1} \cap \overline{R_2} \cap \overline{R_3}) &= 0{,}3 \times 0{,}3 \times 0{,}3 \\
  &= 0{,}027.
  \end{aligned}
  $$

  **Étape 2 : comparaison avec $\{X = 3\}$.** On a trouvé $P(X = 3) = 0{,}09$, et $0{,}027 \neq 0{,}09$ : ce n’est pas le même événement. En effet, quand $X = 3$, le troisième tir a lieu, mais il peut être réussi. L’événement $\{X = 3\}$ regroupe deux chemins :

  - le troisième tir est réussi : $0{,}3 \times 0{,}3 \times 0{,}7 = 0{,}063$ ;
  - le troisième tir est manqué : $0{,}3 \times 0{,}3 \times 0{,}3 = 0{,}027$.

  On retrouve bien $0{,}063 + 0{,}027 = 0{,}09$.

  **Conclusion.** Elle ne réussit aucun tir avec la probabilité $0{,}027$. Cet événement est contenu dans $\{X = 3\}$, mais il ne lui est pas égal.

  **À retenir.** Pour une expérience qui s’arrête dès un succès, on construit l’arbre au fur et à mesure et on associe à chaque chemin la valeur de $X$. Une valeur de $X$ peut correspondre à plusieurs chemins : on additionne leurs probabilités.
---
