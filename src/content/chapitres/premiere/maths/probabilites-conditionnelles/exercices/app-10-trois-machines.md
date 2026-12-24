---
titre: Une partition en trois événements
type: application
notion: Probabilités totales (partition à trois)
difficulte: Moyen
ordre: 10

enonce: |
  Une usine possède trois machines $M_1$, $M_2$ et $M_3$ qui produisent respectivement $50\ \%$, $30\ \%$ et $20\ \%$ des pièces. Les taux de pièces défectueuses sont respectivement $2\ \%$, $3\ \%$ et $5\ \%$. On prélève une pièce au hasard et on note $D$ « la pièce est défectueuse ».

  1. Calculer $P(D)$.
  2. La pièce est défectueuse. Quelle est la probabilité qu’elle provienne de $M_1$ ?
  3. Quelle machine est la plus probable pour une pièce défectueuse ? Justifier.

indices:
  - |
    Piste générale : $M_1$, $M_2$ et $M_3$ forment une partition de l’univers. Fais un arbre à trois branches au premier niveau.
  - |
    Plus précis : $P(D) = P(M_1) \, P_{M_1}(D) + P(M_2) \, P_{M_2}(D) + P(M_3) \, P_{M_3}(D)$ et $P_D(M_i) = \dfrac{P(M_i \cap D)}{P(D)}$.

correction: |
  > **1. Démarche.** Une pièce défectueuse peut venir de l’une des trois machines : il y a trois chemins qui mènent à $D$. On additionne leurs probabilités.

  **Étape 1 : traduction.** $P(M_1) = 0{,}5$, $P(M_2) = 0{,}3$, $P(M_3) = 0{,}2$ ; $P_{M_1}(D) = 0{,}02$, $P_{M_2}(D) = 0{,}03$, $P_{M_3}(D) = 0{,}05$.

  **Étape 2 : probabilité de chaque chemin.**

  - $P(M_1 \cap D) = 0{,}5 \times 0{,}02 = 0{,}010$ ;
  - $P(M_2 \cap D) = 0{,}3 \times 0{,}03 = 0{,}009$ ;
  - $P(M_3 \cap D) = 0{,}2 \times 0{,}05 = 0{,}010$.

  **Étape 3 : somme.** Chaque pièce vient d’une machine et d’une seule : $M_1$, $M_2$ et $M_3$ forment une partition de l’univers. D’après la formule des probabilités totales :

  $$
  \begin{aligned}
  P(D) &= 0{,}010 + 0{,}009 + 0{,}010 \\
  &= 0{,}029.
  \end{aligned}
  $$

  **Conclusion.** $2{,}9\ \%$ des pièces sont défectueuses.

  > **2. Démarche.** On sait que la pièce est défectueuse et on cherche sa machine : c’est $P_D(M_1)$.

  $$
  \begin{aligned}
  P_D(M_1) &= \frac{P(M_1 \cap D)}{P(D)} \\
  &= \frac{0{,}010}{0{,}029} \\
  &= \frac{10}{29} \approx 0{,}34.
  \end{aligned}
  $$

  **Conclusion.** La probabilité que la pièce vienne de $M_1$ est $\dfrac{10}{29}$, soit environ $34\ \%$.

  > **3. Démarche.** On calcule la même probabilité pour les deux autres machines, puis on compare.

  $$
  \begin{aligned}
  P_D(M_2) &= \frac{0{,}009}{0{,}029} = \frac{9}{29} \approx 0{,}31 \\
  P_D(M_3) &= \frac{0{,}010}{0{,}029} = \frac{10}{29} \approx 0{,}34
  \end{aligned}
  $$

  *Vérification :* $\dfrac{10}{29} + \dfrac{9}{29} + \dfrac{10}{29} = 1$.

  **Conclusion.** $M_1$ et $M_3$ sont à égalité, avec $\dfrac{10}{29}$ chacune : il n’y a pas une seule machine la plus probable. $M_1$ produit beaucoup de pièces avec peu de défauts, $M_3$ en produit peu avec beaucoup de défauts, et les deux effets se compensent.

  **À retenir.** Quand il y a trois cas au lieu de deux, la méthode est la même : on additionne trois chemins au lieu de deux. Pour savoir d’où vient une pièce défectueuse, il faut tenir compte à la fois du taux de défauts et de la part de production.
---
