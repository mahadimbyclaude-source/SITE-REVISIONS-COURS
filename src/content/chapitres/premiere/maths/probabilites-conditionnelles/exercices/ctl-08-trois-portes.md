---
titre: Le jeu des trois portes
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 8
enonce: |
  Dans un jeu télévisé, une voiture est cachée au hasard derrière l’une de trois portes, numérotées $1$, $2$ et $3$ ; derrière chacune des deux autres se trouve une chèvre.

  Le candidat choisit la porte $1$. Le présentateur, qui sait où est la voiture, ouvre alors l’une des deux autres portes, en choisissant toujours une porte qui cache une chèvre ; s’il a le choix entre deux portes, il en choisit une au hasard. Le candidat peut ensuite garder la porte $1$, ou changer pour la porte restée fermée.

  On note $V_1$, $V_2$ et $V_3$ les événements « la voiture est derrière la porte $1$ », « … la porte $2$ », « … la porte $3$ », et $O_3$ l’événement « le présentateur ouvre la porte $3$ ».

  1. Donner $P(V_1)$, $P(V_2)$ et $P(V_3)$, puis $P_{V_1}(O_3)$, $P_{V_2}(O_3)$ et $P_{V_3}(O_3)$.
  2. Construire l’arbre pondéré, puis montrer que $P(O_3) = \dfrac{1}{2}$.
  3. Le présentateur a ouvert la porte $3$. Calculer $P_{O_3}(V_1)$ et $P_{O_3}(V_2)$.
  4. Le candidat a-t-il intérêt à garder la porte $1$ ou à changer ? Justifier.
  5. Expliquer pourquoi un candidat qui change toujours de porte gagne exactement quand son premier choix était mauvais. Retrouver ainsi, sans arbre, sa probabilité de gagner.
  6. Le jeu se joue maintenant avec $10$ portes. Le candidat en choisit une, puis le présentateur ouvre $8$ des $9$ autres portes, toutes avec une chèvre. Quelle est la probabilité de gagner en changeant de porte ?
indices:
  - |
    Question 1 : si la voiture est derrière la porte $1$, le présentateur peut ouvrir la porte $2$ ou la porte $3$ ; si elle est derrière la porte $2$, il est **obligé** d’ouvrir la porte $3$ ; si elle est derrière la porte $3$, il ne peut pas l’ouvrir.
  - |
    Question 2 : formule des probabilités totales avec la partition $V_1$, $V_2$, $V_3$. Question 3 : $P_{O_3}(V_1) = \dfrac{P(V_1 \cap O_3)}{P(O_3)}$. Question 5 : en changeant, on gagne quand la voiture n’est **pas** derrière la porte choisie au départ.
correction: |
  > **1. Démarche.** La voiture est placée au hasard : les trois portes sont équiprobables. Pour les probabilités conditionnelles, on se demande, porte par porte, ce que le présentateur a le droit de faire.

  **Étape 1 : position de la voiture.** Les trois portes sont équiprobables :

  $$
  \begin{aligned}
  P(V_1) &= P(V_2) \\
  &= P(V_3) \\
  &= \frac{1}{3}.
  \end{aligned}
  $$

  **Étape 2 : porte ouverte par le présentateur.** Il n’ouvre jamais la porte $1$ (celle du candidat), ni la porte qui cache la voiture.

  - Si la voiture est derrière la porte $1$, les portes $2$ et $3$ cachent une chèvre. Il choisit au hasard : $P_{V_1}(O_3) = \dfrac{1}{2}$.
  - Si elle est derrière la porte $2$, il ne peut ouvrir que la porte $3$ : $P_{V_2}(O_3) = 1$.
  - Si elle est derrière la porte $3$, il ne peut pas l’ouvrir : $P_{V_3}(O_3) = 0$.

  > **2. Démarche.** $V_1$, $V_2$ et $V_3$ forment une partition de l’univers : on additionne les trois chemins de l’arbre qui mènent à $O_3$.

  **Étape 1 : arbre.** Le premier niveau donne la position de la voiture, le second dit si le présentateur ouvre la porte $3$. On complète à $1$ avec $\overline{O_3}$ :

  $$
  \begin{array}{ccccc}
   & & & \overset{\frac{1}{2}}{\nearrow} & O_3 \\
   & \overset{\frac{1}{3}}{\nearrow} & V_1 & & \\
   & & & \underset{\frac{1}{2}}{\searrow} & \overline{O_3} \\
   & & & \overset{1}{\nearrow} & O_3 \\
  \bullet & \overset{\frac{1}{3}}{\longrightarrow} & V_2 & & \\
   & & & \underset{0}{\searrow} & \overline{O_3} \\
   & & & \overset{0}{\nearrow} & O_3 \\
   & \underset{\frac{1}{3}}{\searrow} & V_3 & & \\
   & & & \underset{1}{\searrow} & \overline{O_3}
  \end{array}
  $$

  **Étape 2 : formule des probabilités totales.** $V_1$, $V_2$ et $V_3$ forment une partition de l’univers :

  $$
  \begin{aligned}
  P(O_3) &= P(V_1) \times P_{V_1}(O_3) + P(V_2) \times P_{V_2}(O_3) \\
  &\quad + P(V_3) \times P_{V_3}(O_3) \\
  &= \frac{1}{3} \times \frac{1}{2} + \frac{1}{3} \times 1 + \frac{1}{3} \times 0 \\
  &= \frac{1}{6} + \frac{2}{6} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** $P(O_3) = \dfrac{1}{2}$.

  > **3. Démarche.** On a observé $O_3$ et on cherche où est la voiture : on remonte l’arbre.

  **Étape 1 : la voiture est derrière la porte $1$.** On a $P(V_1 \cap O_3) = \dfrac{1}{3} \times \dfrac{1}{2} = \dfrac{1}{6}$. Diviser par $\dfrac{1}{2}$ revient à multiplier par $2$ :

  $$
  \begin{aligned}
  P_{O_3}(V_1) &= \frac{P(V_1 \cap O_3)}{P(O_3)} \\
  &= \frac{1}{6} \times 2 \\
  &= \frac{1}{3}.
  \end{aligned}
  $$

  **Étape 2 : la voiture est derrière la porte $2$.** On a $P(V_2 \cap O_3) = \dfrac{1}{3} \times 1 = \dfrac{1}{3}$ :

  $$
  \begin{aligned}
  P_{O_3}(V_2) &= \frac{P(V_2 \cap O_3)}{P(O_3)} \\
  &= \frac{1}{3} \times 2 \\
  &= \frac{2}{3}.
  \end{aligned}
  $$

  *Vérification :* $\dfrac{1}{3} + \dfrac{2}{3} = 1$, ce qui est normal, car la voiture ne peut plus être derrière la porte $3$.

  > **4. Démarche.** On compare la probabilité de gagner en gardant la porte $1$ et en changeant pour la porte $2$, sachant que la porte $3$ est ouverte.

  Le présentateur a ouvert la porte $3$.

  - En gardant la porte $1$, le candidat gagne si la voiture est derrière la porte $1$ : probabilité $P_{O_3}(V_1) = \dfrac{1}{3}$.
  - En changeant pour la porte $2$, il gagne si elle est derrière la porte $2$ : probabilité $P_{O_3}(V_2) = \dfrac{2}{3}$.

  **Conclusion.** Le candidat a intérêt à **changer** de porte : il double ses chances de gagner. Par symétrie, c’est la même chose si le présentateur ouvre la porte $2$.

  > **5. Démarche.** On raisonne sur le premier choix, sans s’occuper de la porte ouverte.

  **Étape 1 : le premier choix était bon.** Le candidat avait choisi la porte de la voiture. En changeant, il prend une porte qui cache une chèvre : il perd.

  **Étape 2 : le premier choix était mauvais.** La voiture est derrière l’une des deux autres portes. Le présentateur ouvre l’autre, qui cache une chèvre : la porte restée fermée est donc celle de la voiture. En changeant, le candidat gagne.

  **Étape 3 : probabilité.** En changeant toujours, on gagne exactement quand le premier choix était mauvais. Or le premier choix est bon avec la probabilité $\dfrac{1}{3}$, donc il est mauvais avec la probabilité

  $$
  1 - \frac{1}{3} = \frac{2}{3}.
  $$

  **Conclusion.** Un candidat qui change toujours de porte gagne avec la probabilité $\dfrac{2}{3}$. On retrouve le résultat de la question 4.

  > **6. Démarche.** Même raisonnement qu’à la question 5 : en changeant, on gagne exactement quand le premier choix était mauvais.

  **Étape 1 : le premier choix est mauvais.** Il y a $10$ portes et une seule voiture : le premier choix est mauvais avec la probabilité $1 - \dfrac{1}{10} = \dfrac{9}{10}$.

  **Étape 2 : ce que fait alors le présentateur.** La voiture est derrière l’une des $9$ autres portes. Le présentateur ouvre les $8$ qui cachent une chèvre : la seule porte restée fermée, à part celle du candidat, est la bonne.

  **Conclusion.** On gagne en changeant exactement quand le premier choix était mauvais, donc avec la probabilité $\dfrac{9}{10}$.

  **À retenir.** Une information ($O_3$) modifie les probabilités : on la prend en compte avec une probabilité conditionnelle, en remontant l’arbre. Ici l’intuition « une chance sur deux » est fausse, car le présentateur ne choisit pas la porte au hasard.
---
