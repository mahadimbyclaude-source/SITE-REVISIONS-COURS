---
titre: Contrôle qualité dans une usine
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - variables-aleatoires
  - probabilites-conditionnelles
ordre: 2

enonce: |
  Une usine fabrique des composants électroniques. Un composant peut présenter deux défauts : le défaut $A$, avec la probabilité $0,05$, et le défaut $B$, avec la probabilité $0,1$. On admet que les événements $A$ et $B$ sont indépendants.

  - Un composant sans défaut est vendu avec un bénéfice de $5$ €.
  - Un composant qui a un seul des deux défauts est réparé, puis vendu avec un bénéfice de $2$ €.
  - Un composant qui a les deux défauts est détruit, ce qui fait perdre $3$ €.

  On note $X$ le bénéfice algébrique (en euros) réalisé sur un composant pris au hasard.

  **Partie A. Étude du bénéfice**

  1. Montrer que la probabilité qu’un composant n’ait aucun défaut vaut $0,855$, et que celle qu’il ait exactement un défaut vaut $0,14$.
  2. Donner la loi de $X$.
  3. Calculer $E(X)$ et interpréter le résultat. Quel bénéfice l’usine peut-elle espérer sur une journée de production de $2\,000$ composants ?
  4. Calculer $V(X)$ et $\sigma(X)$, arrondi au centime.
  5. Un composant a exactement un défaut. Quelle est la probabilité que ce soit le défaut $A$ ?

  **Partie B. Une nouvelle machine**

  Une nouvelle machine, qui coûte $40\,000$ €, permettrait de faire passer la probabilité du défaut $A$ à $0,02$ (celle du défaut $B$ ne change pas, et les défauts restent indépendants).

  6. Déterminer la nouvelle loi du bénéfice $Y$ par composant, puis calculer $E(Y)$.
  7. Au bout de combien de jours de production la machine sera-t-elle rentabilisée ?

indices:
  - |
    Par indépendance, $P(\overline{A} \cap \overline{B}) = P(\overline{A}) \times P(\overline{B})$. « Exactement un défaut » est la réunion des événements incompatibles $A \cap \overline{B}$ et $\overline{A} \cap B$.
  - |
    Question 5 : on cherche une probabilité conditionnelle, sachant « exactement un défaut ». Question 7 : compare le gain moyen supplémentaire par jour, $2\,000 \times \big(E(Y) - E(X)\big)$, au prix de la machine.

correction: |
  > **1. Démarche.** On décompose chaque situation en intersections d’événements, puis on utilise l’indépendance de $A$ et $B$ (qui entraîne celle de leurs contraires) pour multiplier les probabilités.

  $$
  P(\overline{A} \cap \overline{B}) = 0,95 \times 0,9 = 0,855.
  $$

  « Exactement un défaut » est réalisé par $A \cap \overline{B}$ ou par $\overline{A} \cap B$, qui sont incompatibles :

  $$
  P(A \cap \overline{B}) + P(\overline{A} \cap B) = 0,05 \times 0,9 + 0,95 \times 0,1 = 0,045 + 0,095 = 0,14.
  $$

  > **2. Démarche.** Il reste le cas des deux défauts, $P(A \cap B) = 0,05 \times 0,1 = 0,005$ ; on associe un bénéfice à chaque cas.

  | $x_i$ | $5$ | $2$ | $-3$ |
  | --- | --- | --- | --- |
  | $P(X = x_i)$ | $0,855$ | $0,14$ | $0,005$ |

  Vérification : $0,855 + 0,14 + 0,005 = 1$.

  > **3. Démarche.** On calcule l’espérance, bénéfice moyen par composant, puis on multiplie par le nombre de composants.

  $$
  E(X) = 5 \times 0,855 + 2 \times 0,14 + (-3) \times 0,005 = 4,275 + 0,28 - 0,015 = 4,54.
  $$

  Sur un grand nombre de composants, l’usine gagne en moyenne $4,54$ € par composant. Sur une journée, elle peut espérer environ $2\,000 \times 4,54 = 9\,080$ €.

  > **4. Démarche.** Formule de König-Huygens.

  $E\left(X^2\right) = 25 \times 0,855 + 4 \times 0,14 + 9 \times 0,005 = 21,375 + 0,56 + 0,045 = 21,98$, donc

  $$
  V(X) = 21,98 - 4,54^2 = 21,98 - 20,6116 = 1,3684,
  $$

  et $\sigma(X) = \sqrt{1,3684} \approx 1,17$ €. Le bénéfice varie peu autour de sa moyenne : la grande majorité des composants rapportent $5$ €.

  > **5. Démarche.** On note $U$ l’événement « exactement un défaut » et on cherche $P_U(A)$. Quand le composant a exactement un défaut, avoir le défaut $A$ revient à réaliser $A \cap \overline{B}$.

  $$
  P_U(A) = \frac{P(A \cap \overline{B})}{P(U)} = \frac{0,045}{0,14} = \frac{45}{140} = \frac{9}{28} \approx 0,32.
  $$

  > **6. Démarche.** On refait les calculs de la partie A avec $P(A) = 0,02$.

  - Aucun défaut : $0,98 \times 0,9 = 0,882$ ;
  - exactement un défaut : $0,02 \times 0,9 + 0,98 \times 0,1 = 0,018 + 0,098 = 0,116$ ;
  - deux défauts : $0,02 \times 0,1 = 0,002$.

  | $y_i$ | $5$ | $2$ | $-3$ |
  | --- | --- | --- | --- |
  | $P(Y = y_i)$ | $0,882$ | $0,116$ | $0,002$ |

  $E(Y) = 5 \times 0,882 + 2 \times 0,116 - 3 \times 0,002 = 4,41 + 0,232 - 0,006 = 4,636$.

  > **7. Démarche.** La machine fait gagner en moyenne $E(Y) - E(X)$ par composant ; on calcule le gain moyen par jour, puis le nombre de jours nécessaires pour couvrir son prix.

  Gain moyen supplémentaire : $4,636 - 4,54 = 0,096$ € par composant, soit $2\,000 \times 0,096 = 192$ € par jour. Il faut $\dfrac{40\,000}{192} \approx 208,3$ jours : la machine est rentabilisée au bout de $209$ jours de production (en moyenne).

  **À retenir.** Pour déterminer une loi, on décompose chaque valeur de la variable en événements simples (ici avec l’indépendance). L’espérance permet ensuite de comparer deux situations et de prendre une décision économique, en raisonnant sur des moyennes.
---
