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

  L’allée parallèle au côté de $14$ m enlève $x$ à la longueur, et l’allée parallèle au côté de $20$ m enlève $x$ à la largeur. L’aire cultivée est donc celle d’un rectangle de $20 - x$ sur $14 - x$ :

  $$
  C(x) = (20 - x)(14 - x) = x^2 - 34x + 280.
  $$

  *Autre méthode :* l’aire des allées vaut $20x + 14x - x^2$, car le carré où elles se croisent est compté deux fois. On retrouve $C(x) = 280 - 34x + x^2$.

  > **2. Démarche.** On se ramène à « trinôme $= 0$ », puis on ne garde que les solutions compatibles avec $0 < x < 14$.

  $C(x) = 216 \iff x^2 - 34x + 280 = 216 \iff x^2 - 34x + 64 = 0$.

  $\Delta = 34^2 - 4 \times 64 = 1156 - 256 = 900 = 30^2$, d’où

  $$
  x_1 = \frac{34 - 30}{2} = 2
  \qquad\text{et}\qquad
  x_2 = \frac{34 + 30}{2} = 32.
  $$

  La valeur $32$ est impossible ($x < 14$). Les allées doivent mesurer $2$ m de large. Vérification : $18 \times 12 = 216$.

  > **3. Démarche.** On résout une inéquation du second degré avec un tableau de signes, puis on tient compte de la contrainte $0 < x < 14$.

  $C(x) \geq 160 \iff x^2 - 34x + 120 \geq 0$. $\Delta = 1156 - 480 = 676 = 26^2$, d’où les racines $\dfrac{34 - 26}{2} = 4$ et $\dfrac{34 + 26}{2} = 30$.

  Comme $a = 1 > 0$, le trinôme est positif à l’extérieur des racines. Sur $\interoo{0}{14}$, seule la racine $4$ intervient :

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 4 & & 14 \\
  \hline
  x^2 - 34x + 120 & & + & 0 & - & \\
  \hline
  \end{array}
  $$

  L’aire cultivée est d’au moins $160$ m² pour $x \in \interof{0}{4}$, c’est-à-dire pour des allées de $4$ m de large au plus. Vérification : $16 \times 10 = 160$.

  **Partie B.**

  > **4. Démarche.** Le périmètre donne la somme des dimensions, le théorème de Pythagore la somme de leurs carrés. L’identité $(L + \ell)^2 = L^2 + \ell^2 + 2L\ell$ relie les deux et donne le produit.

  Le périmètre vaut $2(L + \ell) = 34$, donc $L + \ell = 17$.

  Une diagonale partage le rectangle en deux triangles rectangles. Par le théorème de Pythagore, $L^2 + \ell^2 = 13^2 = 169$. Alors

  $$
  (L + \ell)^2 = L^2 + \ell^2 + 2L\ell
  \quad\text{donne}\quad
  289 = 169 + 2L\ell,
  $$

  donc $2L\ell = 120$ et $L\ell = 60$.

  > **5. Démarche.** Deux nombres de somme $S$ et de produit $P$ sont les solutions de l’équation $X^2 - SX + P = 0$. On le justifie en développant.

  Pour tout réel $X$, $(X - L)(X - \ell) = X^2 - (L + \ell)X + L\ell = X^2 - 17X + 60$. Donc $L$ et $\ell$ sont les solutions de $X^2 - 17X + 60 = 0$.

  $\Delta = 289 - 240 = 49$, d’où $X = \dfrac{17 - 7}{2} = 5$ ou $X = \dfrac{17 + 7}{2} = 12$. Le rectangle mesure $12$ cm sur $5$ cm.

  Vérification : périmètre $2(12 + 5) = 34$ et diagonale $\sqrt{144 + 25} = \sqrt{169} = 13$.

  **À retenir.** Dans un problème concret, on vérifie toujours que les solutions trouvées respectent les contraintes (ici $0 < x < 14$). Quand on connaît la somme $S$ et le produit $P$ de deux nombres, ce sont les solutions de $X^2 - SX + P = 0$.
---
