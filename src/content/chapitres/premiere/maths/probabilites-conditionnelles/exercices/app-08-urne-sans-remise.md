---
titre: Tirages sans remise
type: application
notion: Arbre sans remise
difficulte: Moyen
ordre: 8

enonce: |
  Une urne contient $5$ boules rouges et $3$ boules vertes. On tire successivement et **sans remise** deux boules. On note $R_1$ « la première est rouge » et $R_2$ « la seconde est rouge ».

  1. Construire l’arbre pondéré.
  2. Calculer la probabilité de tirer deux boules rouges.
  3. Calculer $P(R_2)$.
  4. Calculer la probabilité de tirer deux boules de la même couleur.

indices:
  - |
    Piste générale : après un premier tirage sans remise, l’urne contient $7$ boules.
  - |
    Plus précis : $P_{R_1}(R_2) = \dfrac{4}{7}$ et $P_{\overline{R_1}}(R_2) = \dfrac{5}{7}$.

correction: |
  > **1. Démarche.** Le tirage est **sans remise** : la composition de l’urne au second tirage dépend de la première boule tirée. Les probabilités du second niveau sont donc différentes selon la branche.

  **Étape 1 : premier tirage.** Il y a $8$ boules, dont $5$ rouges : $P(R_1) = \dfrac{5}{8}$ et $P(\overline{R_1}) = \dfrac{3}{8}$.

  **Étape 2 : second tirage.** Il reste $7$ boules.

  - Si la première est rouge, il reste $4$ rouges et $3$ vertes.
  - Si la première est verte, il reste $5$ rouges et $2$ vertes.

  **Étape 3 : arbre.**

  $$
  \begin{array}{ccccc}
   & & & \overset{\frac{4}{7}}{\nearrow} & R_2 \\
   & \overset{\frac{5}{8}}{\nearrow} & R_1 & & \\
   & & & \underset{\frac{3}{7}}{\searrow} & \overline{R_2} \\
  \bullet & & & & \\
   & & & \overset{\frac{5}{7}}{\nearrow} & R_2 \\
   & \underset{\frac{3}{8}}{\searrow} & \overline{R_1} & & \\
   & & & \underset{\frac{2}{7}}{\searrow} & \overline{R_2}
  \end{array}
  $$

  > **2. Démarche.** « Deux boules rouges » est l’événement $R_1 \cap R_2$ : on multiplie le long du chemin.

  $$
  \begin{aligned}
  P(R_1 \cap R_2) &= P(R_1) \times P_{R_1}(R_2) \\
  &= \frac{5}{8} \times \frac{4}{7} \\
  &= \frac{20}{56} \\
  &= \frac{5}{14}.
  \end{aligned}
  $$

  > **3. Démarche.** $R_2$ peut se produire après une boule rouge ou après une boule verte : on additionne les deux chemins.

  $R_1$ et $\overline{R_1}$ forment une partition de l’univers. D’après la formule des probabilités totales :

  $$
  \begin{aligned}
  P(R_2) &= P(R_1) \times P_{R_1}(R_2) + P(\overline{R_1}) \times P_{\overline{R_1}}(R_2) \\
  &= \frac{5}{8} \times \frac{4}{7} + \frac{3}{8} \times \frac{5}{7} \\
  &= \frac{20}{56} + \frac{15}{56} \\
  &= \frac{35}{56} \\
  &= \frac{5}{8}.
  \end{aligned}
  $$

  **Conclusion.** $P(R_2) = \dfrac{5}{8}$. C’est la même probabilité que $P(R_1)$ : tant que l’on ne connaît pas la couleur de la première boule, la seconde a autant de chances d’être rouge.

  > **4. Démarche.** « Même couleur » signifie « deux rouges **ou** deux vertes ». Ces deux cas sont incompatibles : on additionne leurs probabilités.

  **Étape 1 : deux vertes.**

  $$
  P(\overline{R_1} \cap \overline{R_2}) = \frac{3}{8} \times \frac{2}{7} = \frac{6}{56}.
  $$

  **Étape 2 : somme.**

  $$
  \frac{20}{56} + \frac{6}{56} = \frac{26}{56} = \frac{13}{28}.
  $$

  **Conclusion.** La probabilité de tirer deux boules de la même couleur est $\dfrac{13}{28}$, soit environ $0{,}46$.

  **À retenir.** Sans remise, le dénominateur diminue de $1$ à chaque tirage. Garder le même dénominateur ($56$) jusqu’à la fin facilite les additions : on ne simplifie qu’à la dernière étape.
---
