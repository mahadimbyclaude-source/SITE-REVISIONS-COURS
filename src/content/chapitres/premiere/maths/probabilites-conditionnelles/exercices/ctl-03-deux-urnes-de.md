---
titre: Le dé choisit l’urne
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 3

enonce: |
  On dispose de deux urnes. L’urne $U_1$ contient $3$ boules rouges et $2$ boules blanches. L’urne $U_2$ contient $1$ boule rouge et $4$ boules blanches. On lance un dé équilibré à $6$ faces : si on obtient $6$, on choisit l’urne $U_1$, sinon on choisit l’urne $U_2$. On tire ensuite une boule dans l’urne choisie. On note $R$ « la boule tirée est rouge ».

  1. Construire l’arbre pondéré.
  2. Calculer $P(R)$.
  3. La boule tirée est rouge. Quelle est la probabilité qu’elle provienne de $U_1$ ?
  4. On remet la boule dans son urne puis on tire une seconde boule dans la **même** urne. Calculer la probabilité d’obtenir deux boules rouges.

indices:
  - |
    Piste générale : $P(U_1) = \dfrac{1}{6}$, $P_{U_1}(R) = \dfrac{3}{5}$ et $P_{U_2}(R) = \dfrac{1}{5}$.
  - |
    Pour la question 4 : une fois l’urne choisie, les deux tirages avec remise sont indépendants. Dans $U_1$, la probabilité de deux rouges est $\left(\dfrac{3}{5}\right)^2$.

correction: |
  > **1. Démarche.** L’expérience a deux étapes : le dé choisit l’urne, puis on tire une boule. Le premier niveau de l’arbre est donc $U_1$ ou $U_2$, et le second $R$ ou $\overline{R}$.

  **Étape 1 : choix de l’urne.** Le dé est équilibré. On obtient $6$ avec la probabilité $\dfrac{1}{6}$, donc $P(U_1) = \dfrac{1}{6}$ et $P(U_2) = \dfrac{5}{6}$.

  **Étape 2 : tirage.** $U_1$ contient $3$ boules rouges sur $5$ ; $U_2$ contient $1$ boule rouge sur $5$.

  $$
  \begin{array}{ccccc}
   & & & \overset{\frac{3}{5}}{\nearrow} & R \\
   & \overset{\frac{1}{6}}{\nearrow} & U_1 & & \\
   & & & \underset{\frac{2}{5}}{\searrow} & \overline{R} \\
  \bullet & & & & \\
   & & & \overset{\frac{1}{5}}{\nearrow} & R \\
   & \underset{\frac{5}{6}}{\searrow} & U_2 & & \\
   & & & \underset{\frac{4}{5}}{\searrow} & \overline{R}
  \end{array}
  $$

  > **2. Démarche.** Deux chemins mènent à une boule rouge : on les additionne.

  $U_1$ et $U_2$ forment une partition de l’univers. D’après la formule des probabilités totales :

  $$
  \begin{aligned}
  P(R) &= P(U_1) \times P_{U_1}(R) + P(U_2) \times P_{U_2}(R) \\
  &= \frac{1}{6} \times \frac{3}{5} + \frac{5}{6} \times \frac{1}{5} \\
  &= \frac{3}{30} + \frac{5}{30} \\
  &= \frac{8}{30} \\
  &= \frac{4}{15}.
  \end{aligned}
  $$

  > **3. Démarche.** On connaît la couleur et on cherche l’urne : c’est $P_R(U_1)$.

  $P(U_1 \cap R) = \dfrac{3}{30}$ et $P(R) = \dfrac{8}{30}$. Donc

  $$
  P_R(U_1) = \frac{P(U_1 \cap R)}{P(R)} = \frac{\frac{3}{30}}{\frac{8}{30}} = \frac{3}{8}.
  $$

  **Conclusion.** Si la boule est rouge, la probabilité qu’elle vienne de $U_1$ est $\dfrac{3}{8} = 0{,}375$. Avant le tirage, elle n’était que de $\dfrac{1}{6}$ : voir une boule rouge rend l’urne $U_1$ plus probable.

  > **4. Démarche.** L’urne est choisie **une seule fois**, puis on tire deux fois dedans avec remise. On sépare les deux cas selon l’urne, et dans chaque urne on multiplie, car les deux tirages sont alors indépendants.

  **Étape 1 : dans chaque urne.** La boule est remise, donc la composition ne change pas :

  - dans $U_1$, la probabilité d’avoir deux rouges est $\dfrac{3}{5} \times \dfrac{3}{5} = \dfrac{9}{25}$ ;
  - dans $U_2$, elle est de $\dfrac{1}{5} \times \dfrac{1}{5} = \dfrac{1}{25}$.

  **Étape 2 : probabilités totales.** Si $E$ est l’événement « obtenir deux boules rouges » :

  $$
  \begin{aligned}
  P(E) &= \frac{1}{6} \times \frac{9}{25} + \frac{5}{6} \times \frac{1}{25} \\
  &= \frac{9}{150} + \frac{5}{150} \\
  &= \frac{14}{150} = \frac{7}{75}.
  \end{aligned}
  $$

  **Conclusion.** La probabilité d’obtenir deux boules rouges est $\dfrac{7}{75}$, soit environ $0{,}093$.

  **À retenir.** À la question 4, calculer $\left(\dfrac{4}{15}\right)^2$ serait faux : les deux tirages se font dans la **même** urne, donc ils ne sont pas indépendants tant que l’urne n’est pas connue. On sépare d’abord les cas, puis on multiplie.
---
