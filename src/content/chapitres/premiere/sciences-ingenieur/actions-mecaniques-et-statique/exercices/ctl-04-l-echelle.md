---
titre: L’échelle contre un mur
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - actions-mecaniques-et-statique
ordre: 4

enonce: |
  Une échelle de $4,0$ m et de $15$ kg est appuyée contre un mur vertical lisse ; elle fait un angle de $70°$ avec le sol horizontal. Son centre de gravité est en son milieu. Le pied $A$ de l’échelle repose sur le sol, avec un coefficient de frottement $f = 0,30$ ; son sommet $B$ touche le mur. On prend $g = 9,81$ N·kg⁻¹.

  **Partie A. L’échelle seule**

  1. Faire le bilan des actions extérieures sur l’échelle. Justifier que l’action du mur est horizontale.
  2. Calculer, par rapport au pied $A$, les bras de levier du poids et de l’action du mur.
  3. Écrire l’équation des moments par rapport à $A$ et calculer l’action $R$ du mur.
  4. Calculer les composantes horizontale $T$ et verticale $N$ de l’action du sol. L’échelle glisse-t-elle ?

  **Partie B. Un peintre monte**

  Un peintre de $80$ kg monte à l’échelle. On note $s$ la distance, mesurée le long de l’échelle, entre le pied $A$ et le peintre.

  5. Montrer que l’action du mur vaut $R(s) = \dfrac{(2 \times 147 + 785\,s)\cos 70°}{4,0 \times \sin 70°}$ (en N, $s$ en m), et que l’action verticale du sol vaut $N = 932$ N, quelle que soit $s$.
  6. Jusqu’à quelle distance $s$ le peintre peut-il monter sans que l’échelle glisse ?
  7. Quel angle minimal faut-il donner à l’échelle pour que le peintre puisse monter tout en haut ?

indices:
  - |
    Un mur lisse exerce une force perpendiculaire à sa surface. Par rapport à $A$, le bras de levier d’une force verticale appliquée à la distance $\ell$ le long de l’échelle est $\ell\cos 70°$ ; celui d’une force horizontale appliquée en $B$ est $4,0\sin 70°$.
  - |
    Équilibre horizontal : $T = R$ ; vertical : $N$ égale la somme des poids. Pas de glissement si $T \leq f\,N$.

correction: |
  > **1. Démarche.** Le poids, puis une action à chaque contact.

  Le poids ($15 \times 9,81 \approx 147$ N, vertical, au milieu), l’action du mur en $B$ et l’action du sol en $A$ (une composante verticale $N$ et un frottement horizontal $T$). Le mur est lisse : son action est perpendiculaire à sa surface, donc **horizontale**, dirigée vers l’extérieur du mur.

  > **2. Démarche.** Distance de $A$ à chaque droite d’action.

  Poids : droite verticale passant par le milieu, à la distance horizontale $2,0\cos 70° \approx 0,684$ m de $A$. Mur : droite horizontale passant par $B$, à la hauteur $4,0\sin 70° \approx 3,76$ m au-dessus de $A$.

  > **3. Démarche.** Moments en $A$ : l’action du sol disparaît. Le poids et le mur tendent à faire tourner l’échelle en sens opposés.

  $R \times 3,76 = 147 \times 0,684$, donc $R \approx 26,8$ N.

  > **4. Démarche.** Somme des forces nulle sur l’horizontale et la verticale, puis comparaison $T \leq f\,N$.

  $T = R \approx 26,8$ N et $N = 147$ N. Comme $f\,N = 0,30 \times 147 \approx 44$ N $> 26,8$ N, l’échelle ne glisse pas.

  > **5. Démarche.** On ajoute le poids du peintre ($80 \times 9,81 \approx 785$ N), de bras de levier $s\cos 70°$, dans l’équation des moments en $A$ ; puis la somme des forces verticales.

  $R \times 4,0\sin 70° = 147 \times 2\cos 70° + 785 \times s\cos 70°$, d’où l’expression demandée. Verticalement, $N = 147 + 785 = 932$ N, indépendamment de la position du peintre.

  > **6. Démarche.** Pas de glissement si $R = T \leq f\,N = 0,30 \times 932 \approx 280$ N ; on résout en $s$.

  $\dfrac{(294 + 785\,s) \times 0,342}{3,76} \leq 280 \iff 294 + 785\,s \leq 3\,078 \iff s \leq 3,5$ m environ. Le peintre ne peut pas monter jusqu’au sommet ($4,0$ m) : l’échelle glisserait avant.

  > **7. Démarche.** Avec $s = 4,0$ m, la condition $R \leq f\,N$ s’écrit $\dfrac{(294 + 785 \times 4,0)\cos\theta}{4,0\sin\theta} \leq 280$, soit une condition sur $\tan\theta$.

  $\tan\theta \geq \dfrac{294 + 3\,140}{4,0 \times 280} \approx 3,07$, donc $\theta \geq 72°$ environ. En redressant l’échelle de deux degrés, le peintre peut monter en haut ; c’est pourquoi on conseille un angle d’environ $75°$, et des patins antidérapants (qui augmentent $f$).

  **À retenir.** Pour une échelle, les moments au pied donnent l’action du mur, qui est aussi le frottement nécessaire au sol. Plus la charge monte, plus ce frottement nécessaire augmente ; il faut le comparer à $f\,N$.
---
