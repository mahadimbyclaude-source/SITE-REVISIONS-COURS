---
titre: Des allées dans un jardin et un rectangle mystère
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - second-degre
  - Géométrie (Seconde)
ordre: 6
enonce: |
  **Partie A — Deux allées dans un jardin.**

  Un jardin rectangulaire mesure $20$ m sur $14$ m. On y trace deux allées perpendiculaires qui se croisent, de même largeur $x$ (en mètres), parallèles aux côtés du jardin, avec $0 < x < 14$. Le reste du jardin est cultivé.

  1. Montrer que l’aire cultivée, en m², vaut $C(x) = (20 - x)(14 - x)$.
  2. Quelle doit être la largeur des allées pour que l’aire cultivée soit égale à $216$ m² ?
  3. Pour quelles largeurs d’allées l’aire cultivée est-elle d’au moins $160$ m² ?

  **Partie B — Un rectangle mystère.**

  Un rectangle a un périmètre de $34$ cm et une diagonale de $13$ cm. On note $L$ et $\ell$ ses dimensions, en centimètres.

  4. Montrer que $L + \ell = 17$, puis que $L\ell = 60$.
  5. En déduire que $L$ et $\ell$ sont les solutions de l’équation $X^2 - 17X + 60 = 0$, puis calculer les dimensions du rectangle.
indices:
  - |
    Question 1 : en rapprochant les quatre parcelles cultivées, on obtient un seul rectangle. Questions 2 et 3 : développe $C(x)$ et ramène-toi à un trinôme, sans oublier la contrainte $0 < x < 14$. Question 4 : le périmètre donne $L + \ell$, et le théorème de Pythagore donne $L^2 + \ell^2$.
  - |
    Question 4 : développe $(L + \ell)^2$. Question 5 : développe $(X - L)(X - \ell)$ et compare avec $X^2 - 17X + 60$.
correction: |
  **Partie A.**

  > **1. Démarche.** Les allées découpent le jardin en quatre parcelles. En les rapprochant, on obtient un rectangle dont chaque dimension a perdu la largeur d’une allée.

  **Étape 1 : dimensions de la partie cultivée.** L’allée parallèle au côté de $14$ m a une largeur $x$ : elle enlève $x$ à la dimension de $20$ m. L’allée parallèle au côté de $20$ m enlève $x$ à la dimension de $14$ m. Une fois les quatre parcelles rapprochées, on obtient un rectangle de $20 - x$ sur $14 - x$.

  **Étape 2 : aire.**

  $$
  C(x) = (20 - x)(14 - x).
  $$

  On développe cette expression, qui servira dans la suite :

  $$
  \begin{aligned}
  C(x) &= 280 - 20x - 14x + x^2 \\
  &= x^2 - 34x + 280.
  \end{aligned}
  $$

  *Autre méthode :* l’aire des allées vaut $20x + 14x - x^2$, car le carré où elles se croisent est compté deux fois. On retrouve $C(x) = 280 - \left(34x - x^2\right) = x^2 - 34x + 280$.

  > **2. Démarche.** On se ramène à « trinôme $= 0$ », puis on ne garde que les solutions compatibles avec $0 < x < 14$.

  **Étape 1 : mise en équation.**

  $$
  \begin{aligned}
  & C(x) = 216 \\
  \iff\ & x^2 - 34x + 280 = 216 \\
  \iff\ & x^2 - 34x + 64 = 0.
  \end{aligned}
  $$

  **Étape 2 : résolution.** On a $a = 1$, $b = -34$ et $c = 64$ :

  $$
  \begin{aligned}
  \Delta &= (-34)^2 - 4 \times 1 \times 64 \\
  &= 1\,156 - 256 \\
  &= 900 \\
  &= 30^2,
  \end{aligned}
  $$

  $$
  x_1 = \frac{34 - 30}{2} = 2
  $$

  et

  $$
  x_2 = \frac{34 + 30}{2} = 32.
  $$

  **Étape 3 : tri des solutions.** On doit avoir $0 < x < 14$. La valeur $32$ est impossible : l’allée serait plus large que le jardin. La valeur $2$ convient.

  **Conclusion.** Les allées doivent mesurer $2$ m de large.

  *Vérification :* $(20 - 2) \times (14 - 2) = 18 \times 12 = 216$.

  > **3. Démarche.** On résout une inéquation du second degré avec un tableau de signes, puis on tient compte de la contrainte $0 < x < 14$.

  **Étape 1 : se ramener à $0$.** « Au moins $160$ m² » se traduit par $C(x) \geq 160$ :

  $$
  \begin{aligned}
  & C(x) \geq 160 \\
  \iff\ & x^2 - 34x + 280 \geq 160 \\
  \iff\ & x^2 - 34x + 120 \geq 0.
  \end{aligned}
  $$

  **Étape 2 : racines.**

  $$
  \begin{aligned}
  \Delta &= (-34)^2 - 4 \times 1 \times 120 \\
  &= 1\,156 - 480 \\
  &= 676 \\
  &= 26^2,
  \end{aligned}
  $$

  $$
  x_1 = \frac{34 - 26}{2} = 4
  $$

  et

  $$
  x_2 = \frac{34 + 26}{2} = 30.
  $$

  **Étape 3 : tableau de signes sur $\interoo{0}{14}$.** Comme $a = 1 > 0$, le trinôme est positif à l’extérieur des racines $4$ et $30$. Entre $0$ et $14$, seule la racine $4$ intervient :

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 4 & & 14 \\
  \hline
  x^2 - 34x + 120 & & + & 0 & - & \\
  \hline
  \end{array}
  $$

  **Conclusion.** L’aire cultivée est d’au moins $160$ m² pour $x \in \interof{0}{4}$, c’est-à-dire pour des allées de $4$ m de large au plus.

  *Vérification pour $x = 4$ :* $16 \times 10 = 160$.

  **Partie B.**

  > **4. Démarche.** Le périmètre donne la somme des dimensions, le théorème de Pythagore la somme de leurs carrés. L’identité $(L + \ell)^2 = L^2 + \ell^2 + 2L\ell$ relie les deux et donne le produit.

  **Étape 1 : la somme.** Le périmètre vaut $34$ cm :

  $$
  \begin{aligned}
  2(L + \ell) = 34 &\iff L + \ell = 17.
  \end{aligned}
  $$

  **Étape 2 : la somme des carrés.** Une diagonale partage le rectangle en deux triangles rectangles, dont elle est l’hypoténuse. D’après le théorème de Pythagore :

  $$
  L^2 + \ell^2 = 13^2 = 169.
  $$

  **Étape 3 : le produit.** On utilise l’identité remarquable $(L + \ell)^2 = L^2 + \ell^2 + 2L\ell$ :

  $$
  \begin{aligned}
  17^2 &= 169 + 2L\ell \\
  289 - 169 &= 2L\ell \\
  120 &= 2L\ell \\
  60 &= L\ell.
  \end{aligned}
  $$

  **Conclusion.** $L + \ell = 17$ et $L\ell = 60$.

  > **5. Démarche.** Deux nombres de somme $S$ et de produit $P$ sont les solutions de l’équation $X^2 - SX + P = 0$. On le justifie en développant.

  **Étape 1 : équation vérifiée par $L$ et $\ell$.** L’équation $(X - L)(X - \ell) = 0$ a pour solutions $L$ et $\ell$. On la développe :

  $$
  \begin{aligned}
  (X - L)(X - \ell) &= X^2 - \ell X - LX + L\ell \\
  &= X^2 - (L + \ell)X + L\ell \\
  &= X^2 - 17X + 60.
  \end{aligned}
  $$

  Donc $L$ et $\ell$ sont les solutions de $X^2 - 17X + 60 = 0$.

  **Étape 2 : résolution.**

  $$
  \begin{aligned}
  \Delta &= (-17)^2 - 4 \times 1 \times 60 \\
  &= 289 - 240 \\
  &= 49 \\
  &= 7^2,
  \end{aligned}
  $$

  $$
  X_1 = \frac{17 - 7}{2} = 5
  $$

  et

  $$
  X_2 = \frac{17 + 7}{2} = 12.
  $$

  **Conclusion.** Le rectangle mesure $12$ cm sur $5$ cm.

  *Vérification :* le périmètre vaut $2 \times (12 + 5) = 34$ cm et la diagonale $\sqrt{144 + 25} = \sqrt{169} = 13$ cm.

  **À retenir.** Dans un problème concret, on vérifie toujours que les solutions trouvées respectent les contraintes (ici $0 < x < 14$). Quand on connaît la somme $S$ et le produit $P$ de deux nombres, ce sont les solutions de $X^2 - SX + P = 0$.
---
