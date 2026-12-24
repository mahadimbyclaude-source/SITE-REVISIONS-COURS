---
titre: Retards et transport scolaire
type: controle
difficulte: Difficile
duree_estimee: 30
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 1

enonce: |
  Dans un lycée, $55\ \%$ des élèves viennent en bus. Parmi ceux qui viennent en bus, $20\ \%$ arrivent en retard. Parmi ceux qui ne viennent pas en bus, $5\ \%$ arrivent en retard. On choisit un élève au hasard. On note $B$ « il vient en bus » et $R$ « il arrive en retard ».

  1. Construire l’arbre pondéré.
  2. Calculer la probabilité qu’un élève vienne en bus et soit en retard.
  3. Montrer que $P(R) = 0{,}1325$.
  4. Un élève est en retard. Quelle est la probabilité qu’il soit venu en bus ? Donner la valeur exacte sous forme de fraction irréductible puis une valeur approchée à $10^{-2}$ près.
  5. Les événements $B$ et $R$ sont-ils indépendants ? Justifier.
  6. On choisit deux élèves de manière indépendante. Quelle est la probabilité qu’au moins un des deux soit en retard ?

indices:
  - |
    Piste générale : $P(B) = 0{,}55$, $P_B(R) = 0{,}20$ et $P_{\overline{B}}(R) = 0{,}05$.
  - |
    Pour la question 4 : $P_R(B) = \dfrac{P(B \cap R)}{P(R)} = \dfrac{0{,}11}{0{,}1325}$. Multiplie en haut et en bas par $10000$ pour simplifier.
  - |
    Pour la question 6, passe par l’événement contraire : « aucun des deux n’est en retard ». Les choix étant indépendants, on multiplie les probabilités.

correction: |
  > **1. Démarche.** On traduit les pourcentages : « parmi ceux qui… » indique une probabilité conditionnelle, à placer au second niveau. On complète les branches manquantes par différence avec $1$.

  $P(B) = 0{,}55$, $P_B(R) = 0{,}20$ et $P_{\overline{B}}(R) = 0{,}05$. Donc $P(\overline{B}) = 0{,}45$, $P_B(\overline{R}) = 0{,}80$ et $P_{\overline{B}}(\overline{R}) = 0{,}95$.

  $$
  \begin{array}{ccccc}
   & & & \overset{0{,}20}{\nearrow} & R \\
   & \overset{0{,}55}{\nearrow} & B & & \\
   & & & \underset{0{,}80}{\searrow} & \overline{R} \\
  \bullet & & & & \\
   & & & \overset{0{,}05}{\nearrow} & R \\
   & \underset{0{,}45}{\searrow} & \overline{B} & & \\
   & & & \underset{0{,}95}{\searrow} & \overline{R}
  \end{array}
  $$

  > **2. Démarche.** « En bus **et** en retard » est l’intersection $B \cap R$ : on multiplie le long du chemin.

  $$
  \begin{aligned}
  P(B \cap R) &= P(B) \times P_B(R) \\
  &= 0{,}55 \times 0{,}20 \\
  &= 0{,}11.
  \end{aligned}
  $$

  **Conclusion.** $11\ \%$ des élèves viennent en bus et arrivent en retard.

  > **3. Démarche.** Un élève en retard est venu en bus ou non : on additionne les deux chemins qui mènent à $R$.

  $B$ et $\overline{B}$ forment une partition de l’univers. D’après la formule des probabilités totales :

  $$
  \begin{aligned}
  P(R) &= P(B \cap R) + P(\overline{B} \cap R) \\
  &= 0{,}11 + 0{,}45 \times 0{,}05 \\
  &= 0{,}11 + 0{,}0225 \\
  &= 0{,}1325.
  \end{aligned}
  $$

  > **4. Démarche.** On sait que l’élève est en retard : on cherche $P_R(B)$, avec la définition.

  $$
  P_R(B) = \frac{P(B \cap R)}{P(R)} = \frac{0{,}11}{0{,}1325}.
  $$

  On multiplie en haut et en bas par $10\,000$, puis on simplifie par $25$ :

  $$
  P_R(B) = \frac{1\,100}{1\,325} = \frac{44}{53} \approx 0{,}83.
  $$

  **Conclusion.** Si un élève est en retard, la probabilité qu’il soit venu en bus est $\dfrac{44}{53}$, soit environ $0{,}83$.

  > **5. Démarche.** $B$ et $R$ sont indépendants si et seulement si $P(B \cap R) = P(B) \times P(R)$. On compare les deux nombres.

  $P(B) \times P(R) = 0{,}55 \times 0{,}1325 \approx 0{,}073$, alors que $P(B \cap R) = 0{,}11$.

  **Conclusion.** Les deux nombres sont différents : $B$ et $R$ ne sont **pas** indépendants. On le voit aussi en comparant $P_B(R) = 0{,}20$ et $P(R) = 0{,}1325$ : prendre le bus augmente le risque de retard.

  > **6. Démarche.** « Au moins un » : on passe par l’événement contraire, « aucun des deux n’est en retard ».

  **Étape 1 : un élève à l’heure.** $P(\overline{R}) = 1 - 0{,}1325 = 0{,}8675$.

  **Étape 2 : les deux à l’heure.** Les choix sont indépendants, donc on multiplie :

  $$
  0{,}8675 \times 0{,}8675 = 0{,}8675^2 \approx 0{,}7526.
  $$

  **Étape 3 : événement contraire.**

  $$
  1 - 0{,}8675^2 \approx 1 - 0{,}7526 \approx 0{,}25.
  $$

  **Conclusion.** La probabilité qu’au moins un des deux élèves soit en retard est d’environ $0{,}25$.

  **À retenir.** Le vocabulaire guide la méthode : « et » donne une intersection, « parmi » ou « sachant » donne une probabilité conditionnelle, « au moins un » donne l’événement contraire.
---
