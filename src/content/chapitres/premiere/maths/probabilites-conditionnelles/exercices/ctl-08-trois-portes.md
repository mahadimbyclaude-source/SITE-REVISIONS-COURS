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

  $P(V_1) = P(V_2) = P(V_3) = \dfrac{1}{3}$.

  - Si la voiture est derrière la porte $1$, les portes $2$ et $3$ cachent une chèvre, et le présentateur choisit au hasard : $P_{V_1}(O_3) = \dfrac{1}{2}$.
  - Si elle est derrière la porte $2$, il ne peut ouvrir ni la $1$ (celle du candidat) ni la $2$ (la voiture) : $P_{V_2}(O_3) = 1$.
  - Si elle est derrière la porte $3$, il ne l’ouvre jamais : $P_{V_3}(O_3) = 0$.

  > **2. Démarche.** $V_1$, $V_2$ et $V_3$ forment une partition de l’univers : on additionne les trois chemins de l’arbre qui mènent à $O_3$.

  L’arbre a trois branches au premier niveau ($V_1$, $V_2$, $V_3$, chacune avec $\dfrac{1}{3}$), puis $O_3$ ou $\overline{O_3}$ au second niveau, avec les probabilités de la question 1.

  $$
  P(O_3) = \frac{1}{3} \times \frac{1}{2} + \frac{1}{3} \times 1 + \frac{1}{3} \times 0 = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}.
  $$

  > **3. Démarche.** On a observé $O_3$ et on cherche où est la voiture : on remonte l’arbre.

  $$
  P_{O_3}(V_1) = \frac{P(V_1 \cap O_3)}{P(O_3)} = \frac{\frac{1}{6}}{\frac{1}{2}} = \frac{1}{3}
  \qquad\text{et}\qquad
  P_{O_3}(V_2) = \frac{P(V_2 \cap O_3)}{P(O_3)} = \frac{\frac{1}{3}}{\frac{1}{2}} = \frac{2}{3}.
  $$

  > **4. Démarche.** On compare la probabilité de gagner en gardant la porte $1$ et en changeant pour la porte $2$, sachant que la porte $3$ est ouverte.

  En gardant la porte $1$, le candidat gagne avec la probabilité $\dfrac{1}{3}$ ; en changeant pour la porte $2$, avec la probabilité $\dfrac{2}{3}$. Il a intérêt à **changer** : il double ses chances. Par symétrie, c’est la même chose si le présentateur ouvre la porte $2$.

  > **5. Démarche.** On raisonne sur le premier choix, sans s’occuper de la porte ouverte.

  - Si le premier choix était bon (probabilité $\dfrac{1}{3}$), changer fait perdre.
  - Si le premier choix était mauvais (probabilité $\dfrac{2}{3}$), la voiture est derrière l’une des deux autres portes. Le présentateur ouvre l’autre, qui cache une chèvre : la porte restée fermée cache donc la voiture, et changer fait gagner.

  En changeant toujours, on gagne avec la probabilité $1 - \dfrac{1}{3} = \dfrac{2}{3}$.

  > **6. Démarche.** Même raisonnement qu’à la question 5 : en changeant, on gagne exactement quand le premier choix était mauvais.

  Le premier choix est mauvais avec la probabilité $\dfrac{9}{10}$. Dans ce cas, la voiture est derrière l’une des $9$ autres portes, et le présentateur ouvre les $8$ qui cachent une chèvre : la porte restée fermée est la bonne. On gagne en changeant avec la probabilité $\dfrac{9}{10}$.

  **À retenir.** Une information ($O_3$) modifie les probabilités : on la prend en compte avec une probabilité conditionnelle, en remontant l’arbre. Ici l’intuition « une chance sur deux » est fausse, car le présentateur ne choisit pas la porte au hasard.
---
