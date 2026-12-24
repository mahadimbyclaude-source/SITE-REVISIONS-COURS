---
titre: Une boîte de volume maximal
type: controle
difficulte: Difficile
duree_estimee: 30
chapitres_mobilises:
  - variations-courbes
  - derivation
  - second-degre
ordre: 1

enonce: |
  On dispose d’une feuille de carton carrée de $30$ cm de côté. On découpe un carré de côté $x$ cm dans chaque coin, puis on replie les bords pour former une boîte sans couvercle. On cherche la valeur de $x$ qui rend le volume maximal.

  1. Justifier que $x$ appartient à l’intervalle $\interff{0}{15}$.
  2. Exprimer les dimensions de la boîte et montrer que son volume (en cm³) vaut $V(x) = x(30 - 2x)^2$.
  3. Montrer que $V'(x) = 12(x - 5)(x - 15)$.
  4. Dresser le tableau de variations de $V$ sur $\interff{0}{15}$.
  5. Conclure : pour quelle valeur de $x$ le volume est-il maximal et quel est ce volume ?

indices:
  - |
    Piste générale : la base de la boîte est un carré de côté $30 - 2x$ et sa hauteur est $x$.
  - |
    Plus précis : développe ou utilise la dérivée d’un produit : $V'(x) = (30 - 2x)^2 + x \times 2(30 - 2x) \times (-2)$. Factorise par $(30 - 2x)$.
  - |
    Pour la conclusion, écris une phrase complète avec l’unité (cm³).

correction: |
  > **1. Démarche.** $x$ est une longueur, donc $x \geq 0$. De plus, on découpe deux carrés sur chaque côté de la feuille : leur largeur totale ne peut pas dépasser $30$ cm.

  On doit avoir $2x \leq 30$, donc $x \leq 15$.

  **Conclusion.** $x$ appartient à $\interff{0}{15}$.

  > **2. Démarche.** On décrit la boîte une fois les bords repliés, puis on applique : volume $=$ aire de la base $\times$ hauteur.

  - **Hauteur :** c’est le côté du carré découpé, soit $x$.
  - **Base :** c’est un carré. On a retiré $x$ de chaque côté, donc son côté mesure $30 - 2x$.

  $$
  \begin{aligned}
  V(x) &= (30 - 2x) \times (30 - 2x) \times x \\
  &= x(30 - 2x)^2.
  \end{aligned}
  $$

  > **3. Démarche.** On développe $V(x)$ pour obtenir un polynôme, on dérive terme à terme, puis on factorise.

  **Étape 1 : on développe.**

  $$
  \begin{aligned}
  V(x) &= x(900 - 120x + 4x^2) \\
  &= 4x^3 - 120x^2 + 900x.
  \end{aligned}
  $$

  **Étape 2 : on dérive.** $V$ est dérivable sur $\interff{0}{15}$ et

  $$
  \begin{aligned}
  V'(x) &= 12x^2 - 240x + 900 \\
  &= 12(x^2 - 20x + 75).
  \end{aligned}
  $$

  **Étape 3 : on factorise.** On cherche deux nombres de somme $20$ et de produit $75$ : ce sont $5$ et $15$. Donc

  $$
  V'(x) = 12(x - 5)(x - 15).
  $$

  > **4. Démarche.** On étudie le signe de $V'(x)$ sur $\interff{0}{15}$ seulement, puis on calcule les valeurs utiles.

  **Étape 1 : signe.** Le trinôme a pour racines $5$ et $15$, et $12 > 0$ : il est positif avant $5$ et négatif entre $5$ et $15$.

  **Étape 2 : valeurs.** $V(0) = 0$, $V(5) = 5 \times 20^2 = 5 \times 400 = 2\,000$ et $V(15) = 15 \times 0^2 = 0$.

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 5 & & 15 \\
  \hline
  V'(x) & & + & 0 & - & 0 \\
  \hline
   & & & 2\,000 & & \\
  V & & \nearrow & & \searrow & \\
   & 0 & & & & 0 \\
  \hline
  \end{array}
  $$

  > **5. Démarche.** On lit le maximum dans le tableau, puis on revient au problème concret.

  **Conclusion.** Le volume est maximal pour $x = 5$ cm. La boîte a alors une base carrée de $20$ cm de côté, une hauteur de $5$ cm et un volume de $2\,000$ cm³, soit $2$ litres.

  **À retenir.** Un problème d’optimisation suit toujours le même plan : choisir l’inconnue, donner son intervalle, exprimer la grandeur, dériver, lire l’extremum, puis répondre par une phrase avec les unités.
---
