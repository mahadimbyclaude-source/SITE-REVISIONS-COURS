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
  **1.** $C'(x) = 3x^2 - 24x + 60$. Et $3(x - 4)^2 + 12 = 3(x^2 - 8x + 16) + 12 = 3x^2 - 24x + 60$ : c’est bien $C'(x)$.

  Comme $(x - 4)^2 \geq 0$, on a $C'(x) \geq 12 > 0$ : $C$ est **strictement croissante** sur $\interff{0}{10}$. Produire plus coûte toujours plus.

  **2.** $C''(x) = 6x - 24 = 6(x - 4)$, négatif sur $\interff{0}{4}$ et positif sur $\interff{4}{10}$. Donc $C$ est **concave** sur $\interff{0}{4}$ et **convexe** sur $\interff{4}{10}$.

  $C''$ s’annule en changeant de signe en $4$, et $C(4) = 64 - 192 + 240 = 112$ : la courbe de $C$ admet le point d’inflexion $(4\,;\,112)$.

  **3.** $C'(x) = 3(x - 4)^2 + 12 \geq 12$, avec égalité pour $x = 4$. Le coût marginal est minimal pour une production de $400$ objets, et vaut alors $12$ milliers d’euros par centaine, soit $120$ euros par objet.

  Sur $\interff{0}{4}$, $C$ est concave : le coût marginal **diminue**, chaque centaine supplémentaire coûte moins cher que la précédente. Sur $\interff{4}{10}$, $C$ est convexe : le coût marginal **augmente**, chaque centaine supplémentaire coûte de plus en plus cher. Le point d’inflexion marque ce changement.

  **4.a.** $B'(x) = 39 - C'(x) = 39 - 3x^2 + 24x - 60 = -3x^2 + 24x - 21 = -3(x^2 - 8x + 7)$. Or $(x - 1)(x - 7) = x^2 - 8x + 7$, donc $B'(x) = -3(x - 1)(x - 7)$.

  **4.b.** $B'(x)$ est un polynôme du second degré de coefficient dominant $-3 < 0$, positif entre ses racines $1$ et $7$. On calcule $B(x) = -x^3 + 12x^2 - 21x$, puis :

  - $B(0) = 0$ et $B(1) = -1 + 12 - 21 = -10$ ;
  - $B(7) = -343 + 588 - 147 = 98$ ;
  - $B(10) = -1\,000 + 1\,200 - 210 = -10$.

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

  Le bénéfice est maximal pour une production de $700$ objets, et vaut alors $98$ milliers d’euros, soit $98\,000$ euros.

  **5.** $C'(7) = 3 \times 3^2 + 12 = 39$. La tangente à la courbe de $C$ au point d’abscisse $7$ a pour coefficient directeur $39$ : elle est **parallèle** à la droite d’équation $y = 39x$, qui représente la recette. C’est en ce point que l’écart entre la droite de recette et la courbe de coût, c’est-à-dire le bénéfice, est le plus grand.
---
