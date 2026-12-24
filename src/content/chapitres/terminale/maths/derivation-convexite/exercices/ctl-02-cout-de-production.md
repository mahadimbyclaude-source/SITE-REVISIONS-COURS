---
titre: Coût de production et bénéfice maximal
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - derivation-convexite
  - Dérivation (Première)
ordre: 2

enonce: |
  Une entreprise fabrique entre $0$ et $1\,000$ objets par jour. Pour $x$ centaines d’objets, avec $x \in \interff{0}{10}$, le coût de production, en milliers d’euros, est :

  $$
  C(x) = x^3 - 12x^2 + 60x.
  $$

  1. Calculer $C'(x)$ et vérifier que $C'(x) = 3(x - 4)^2 + 12$. En déduire le sens de variation de $C$ sur $\interff{0}{10}$.
  2. Calculer $C''(x)$, puis étudier la convexité de $C$ sur $\interff{0}{10}$. Montrer que la courbe de $C$ admet un point d’inflexion, dont on donnera les coordonnées.
  3. Les économistes appellent **coût marginal** la fonction $C'$ : $C'(x)$ est à peu près le coût de fabrication d’une centaine d’objets supplémentaire quand on en produit déjà $x$ centaines. Pour quelle production le coût marginal est-il minimal ? Que vaut-il ? Interpréter la convexité de $C$ en termes de coût marginal.
  4. Chaque centaine d’objets est vendue $39$ milliers d’euros. Le bénéfice est donc $B(x) = 39x - C(x)$.
     1. Montrer que $B'(x) = -3(x - 1)(x - 7)$.
     2. Dresser le tableau de variations de $B$ sur $\interff{0}{10}$. Quelle production rend le bénéfice maximal ? Quel est ce bénéfice ?
  5. Vérifier que $C'(7) = 39$. Interpréter graphiquement ce résultat à l’aide de la tangente à la courbe de $C$ au point d’abscisse $7$.

indices:
  - |
    Question 1 : développe $3(x - 4)^2 + 12$. Un carré est positif, donc $C'(x) \geq 12$.
  - |
    Question 3 : le coût marginal $C'$ a pour dérivée $C''$. Là où $C$ est concave, $C'$ décroît ; là où $C$ est convexe, $C'$ croît.
  - |
    Question 4 : $B'(x) = 39 - C'(x)$. Pour la question 5, compare le coefficient directeur de la tangente et celui de la droite d’équation $y = 39x$, qui représente la recette.

correction: |
  > **1. Démarche.** On dérive, on développe la forme donnée pour vérifier l’égalité, puis on utilise le fait qu’un carré est positif.

  **Étape 1 : dérivée.** $C'(x) = 3x^2 - 24x + 60$.

  **Étape 2 : vérification.**

  $$
  \begin{aligned}
  3(x - 4)^2 + 12 &= 3(x^2 - 8x + 16) + 12 \\
  &= 3x^2 - 24x + 48 + 12 \\
  &= 3x^2 - 24x + 60 \\
  &= C'(x).
  \end{aligned}
  $$

  **Étape 3 : signe.** $(x - 4)^2 \geq 0$, donc $C'(x) \geq 12 > 0$.

  **Conclusion.** $C$ est strictement croissante sur $\interff{0}{10}$ : produire plus coûte toujours plus cher.

  > **2. Démarche.** On dérive $C'$, on étudie le signe de $C''$, puis on cherche où il change.

  **Étape 1 : dérivée seconde.** $C''(x) = 6x - 24 = 6(x - 4)$.

  **Étape 2 : convexité.** $C''(x)$ est négatif si $x < 4$ et positif si $x > 4$. Donc $C$ est **concave** sur $\interff{0}{4}$ et **convexe** sur $\interff{4}{10}$.

  **Étape 3 : point d’inflexion.** $C''$ change de signe en $4$, et $C(4) = 64 - 12 \times 16 + 240 = 64 - 192 + 240 = 112$.

  **Conclusion.** La courbe de $C$ admet le point d’inflexion $(4\,;\,112)$.

  > **3. Démarche.** La forme $3(x - 4)^2 + 12$ donne directement le minimum de $C'$. Pour l’interprétation, on relie convexité et variations de $C'$.

  **Étape 1 : minimum.** $C'(x) \geq 12$, avec égalité seulement si $(x - 4)^2 = 0$, c’est-à-dire $x = 4$.

  **Étape 2 : unités.** $x = 4$ correspond à $400$ objets. Le coût marginal vaut $12$ milliers d’euros par centaine d’objets, soit $\dfrac{12\,000}{100} = 120$ euros par objet.

  **Étape 3 : interprétation.**

  - Sur $\interff{0}{4}$, $C$ est concave, donc $C'$ diminue : chaque centaine supplémentaire coûte **moins** cher que la précédente.
  - Sur $\interff{4}{10}$, $C$ est convexe, donc $C'$ augmente : chaque centaine supplémentaire coûte **plus** cher que la précédente.

  **Conclusion.** Le coût marginal est minimal pour $400$ objets, et vaut alors $12$ milliers d’euros par centaine. Le point d’inflexion marque ce changement de tendance.

  > **4.a. Démarche.** On dérive $B(x) = 39x - C(x)$, puis on développe la forme demandée pour comparer.

  **Étape 1 : dérivée.**

  $$
  \begin{aligned}
  B'(x) &= 39 - C'(x) \\
  &= 39 - 3x^2 + 24x - 60 \\
  &= -3x^2 + 24x - 21 \\
  &= -3(x^2 - 8x + 7).
  \end{aligned}
  $$

  **Étape 2 : factorisation.** $(x - 1)(x - 7) = x^2 - 7x - x + 7 = x^2 - 8x + 7$.

  **Conclusion.** $B'(x) = -3(x - 1)(x - 7)$.

  > **4.b. Démarche.** On étudie le signe de ce trinôme, puis on calcule les valeurs de $B$ aux bornes et aux extremums.

  **Étape 1 : signe.** Les racines sont $1$ et $7$. Le coefficient dominant $-3$ est négatif : $B'(x)$ est positif **entre** les racines.

  **Étape 2 : valeurs.** $B(x) = 39x - x^3 + 12x^2 - 60x = -x^3 + 12x^2 - 21x$. Donc :

  $$
  \begin{aligned}
  B(0) &= 0 \\
  B(1) &= -1 + 12 - 21 \\
  &= -10 \\
  B(7) &= -343 + 588 - 147 \\
  &= 98 \\
  B(10) &= -1\,000 + 1\,200 - 210 \\
  &= -10
  \end{aligned}
  $$

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & 0 & & 1 & & 7 & & 10 \\
  \hline
  B'(x) & & - & 0 & + & 0 & - & \\
  \hline
   & 0 & & & & 98 & & \\
  B & & \searrow & & \nearrow & & \searrow & \\
   & & & -10 & & & & -10 \\
  \hline
  \end{array}
  $$

  **Conclusion.** Le bénéfice est maximal pour une production de $700$ objets par jour. Il vaut alors $98$ milliers d’euros, soit $98\,000$ euros.

  > **5. Démarche.** On calcule $C'(7)$, puis on compare deux coefficients directeurs : celui de la tangente et celui de la droite de recette $y = 39x$.

  **Étape 1 : calcul.** $C'(7) = 3(7 - 4)^2 + 12 = 3 \times 9 + 12 = 39$.

  **Étape 2 : interprétation.** La tangente à la courbe de $C$ au point d’abscisse $7$ a pour coefficient directeur $39$, comme la droite d’équation $y = 39x$ qui représente la recette. Ces deux droites sont parallèles.

  **Conclusion.** Au point où le bénéfice est maximal, la tangente à la courbe de coût est parallèle à la droite de recette. C’est là que l’écart entre recette et coût, c’est-à-dire le bénéfice, est le plus grand.

  **À retenir.** Au bénéfice maximal, le coût marginal est égal au prix de vente : fabriquer une unité de plus coûterait plus cher que ce qu’elle rapporte.
---
