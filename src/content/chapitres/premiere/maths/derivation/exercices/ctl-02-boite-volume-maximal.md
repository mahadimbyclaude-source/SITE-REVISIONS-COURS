---
titre: La boîte de volume maximal
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - derivation
  - second-degre
ordre: 2
enonce: |
  Dans une feuille carrée de carton de $30$ cm de côté, on découpe aux quatre coins un carré de côté $x$ cm, puis on relève les bords pour obtenir une boîte sans couvercle.

  1. Justifier que $x \in \interoo{0}{15}$ et que le volume de la boîte, en $\text{cm}^3$, est $V(x) = x(30 - 2x)^2$.
  2. Montrer que $V(x) = 4x^3 - 120x^2 + 900x$.
  3. Calculer $V'(x)$ et montrer que $V'(x) = 12(x^2 - 20x + 75)$.
  4. Étudier le signe de $V'(x)$ sur $\interoo{0}{15}$, puis dresser le tableau de variations de $V$.
  5. Pour quelle valeur de $x$ le volume est-il maximal ? Donner ce volume maximal.
indices:
  - |
    La boîte a pour hauteur $x$ et pour fond un carré de côté $30 - 2x$. Ensuite, c’est une étude de variations classique : dérivée, signe de la dérivée (un trinôme), tableau.
  - |
    $(30 - 2x)^2 = 900 - 120x + 4x^2$. Le trinôme $x^2 - 20x + 75$ a pour discriminant $\Delta = 400 - 300 = 100$, donc deux racines : $5$ et $15$.
correction: |
  > **1. Démarche.** On traduit les contraintes de l’énoncé : toutes les longueurs doivent être strictement positives. Puis on calcule le volume d’un pavé droit : aire de la base $\times$ hauteur.

  **Étape 1 : valeurs possibles de $x$.** Le côté du carré découpé est une longueur, donc $x > 0$. On enlève $x$ cm à chaque extrémité d’un côté de $30$ cm : le fond de la boîte est un carré de côté $30 - 2x$. Cette longueur doit être strictement positive :

  $$
  \begin{aligned}
  & 30 - 2x > 0 \\
  \iff\ & 30 > 2x \\
  \iff\ & x < 15.
  \end{aligned}
  $$

  Donc $0 < x < 15$, c’est-à-dire $x \in \interoo{0}{15}$.

  **Étape 2 : volume.** La boîte est un pavé droit dont la base est un carré de côté $30 - 2x$ et dont la hauteur est $x$, la largeur des bords relevés. Donc

  $$
  V(x) = \underbrace{(30 - 2x)^2}_{\text{aire de la base}} \times \underbrace{x}_{\text{hauteur}} = x(30 - 2x)^2.
  $$

  > **2. Démarche.** On développe d’abord le carré avec $(a - b)^2 = a^2 - 2ab + b^2$, puis on multiplie par $x$.

  $$
  \begin{aligned}
  (30 - 2x)^2 &= 30^2 - 2 \times 30 \times 2x + (2x)^2 \\
  &= 900 - 120x + 4x^2.
  \end{aligned}
  $$

  Donc

  $$
  \begin{aligned}
  V(x) &= x(900 - 120x + 4x^2) \\
  &= 4x^3 - 120x^2 + 900x.
  \end{aligned}
  $$

  > **3. Démarche.** On dérive la forme développée terme à terme, puis on met $12$ en facteur.

  $V$ est une fonction polynôme, donc elle est dérivable sur $\interoo{0}{15}$, et

  $$
  \begin{aligned}
  V'(x) &= 4 \times 3x^2 - 120 \times 2x + 900 \\
  &= 12x^2 - 240x + 900.
  \end{aligned}
  $$

  Comme $240 = 12 \times 20$ et $900 = 12 \times 75$, on obtient $V'(x) = 12(x^2 - 20x + 75)$.

  > **4. Démarche.** Comme $12 > 0$, $V'(x)$ a le signe du trinôme $x^2 - 20x + 75$. On cherche ses racines, puis on regarde ce qui se passe sur l’intervalle $\interoo{0}{15}$ seulement.

  **Étape 1 : racines.** Avec $a = 1$, $b = -20$ et $c = 75$ :

  $$
  \begin{aligned}
  \Delta &= (-20)^2 - 4 \times 1 \times 75 \\
  &= 400 - 300 \\
  &= 100 > 0,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  x_1 &= \frac{20 - \sqrt{100}}{2} = \frac{10}{2} = 5 \\
  x_2 &= \frac{20 + \sqrt{100}}{2} = \frac{30}{2} = 15.
  \end{aligned}
  $$

  **Étape 2 : signe.** Comme $a = 1 > 0$, le trinôme est négatif entre les racines $5$ et $15$, et positif à l’extérieur. Sur $\interoo{0}{15}$ :

  - pour $0 < x < 5$, on est à l’extérieur des racines, donc $V'(x) > 0$ ;
  - pour $5 < x < 15$, on est entre les racines, donc $V'(x) < 0$ ;
  - $V'(5) = 0$.

  **Étape 3 : tableau de variations.** On calcule $V(5) = 5 \times (30 - 10)^2 = 5 \times 400 = 2\,000$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 5 & & 15 \\
  \hline
  V'(x) & & + & 0 & - & \\
  \hline
   & & & 2\,000 & & \\
  V & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  > **5. Démarche.** Le maximum se lit dans le tableau. On répond ensuite avec les unités de l’énoncé.

  $V$ est croissante sur $\interof{0}{5}$ puis décroissante sur $\interfo{5}{15}$ : elle admet un maximum en $x = 5$, égal à $V(5) = 2\,000$.

  **Conclusion.** Le volume est maximal quand on découpe des carrés de $5$ cm de côté. Il vaut alors $2\,000~\text{cm}^3$, c’est-à-dire $2$ litres. La boîte a un fond carré de $20$ cm de côté et une hauteur de $5$ cm.

  **À retenir.** Un problème d’optimisation se résout toujours de la même façon : on choisit l’inconnue et son intervalle, on exprime la grandeur à optimiser, on dérive, on étudie le signe de la dérivée **sur l’intervalle**, on dresse le tableau, puis on répond par une phrase avec les unités.
---
