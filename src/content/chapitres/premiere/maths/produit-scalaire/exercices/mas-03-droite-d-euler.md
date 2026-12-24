---
titre: Les hauteurs d’un triangle et la droite d’Euler
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - produit-scalaire
  - Vecteurs (Seconde)
ordre: 3
enonce: |
  Dans un triangle, on appelle **orthocentre** le point de concours des trois hauteurs. Le but de l’exercice est de démontrer que cet orthocentre existe toujours, et qu’il est aligné avec deux autres points remarquables du triangle.

  **Partie A. Sur un exemple**

  Dans un repère orthonormé, on considère les points $A(0 \,;\, 6)$, $B(-2 \,;\, 0)$ et $C(6 \,;\, 0)$.

  1. Déterminer les coordonnées du centre $O$ du cercle circonscrit au triangle $ABC$ (le point équidistant de $A$, $B$ et $C$), puis le rayon $R$ de ce cercle.
  2. Déterminer une équation de la hauteur issue de $A$, puis de la hauteur issue de $B$. En déduire les coordonnées de leur point d’intersection $H$, puis vérifier que $H$ est aussi sur la hauteur issue de $C$.
  3. Le centre de gravité $G$ du triangle a pour coordonnées $\left(\dfrac{x_A + x_B + x_C}{3} \,;\, \dfrac{y_A + y_B + y_C}{3}\right)$. Calculer ses coordonnées, puis montrer que $O$, $G$ et $H$ sont alignés et que $\overrightarrow{OH} = 3\overrightarrow{OG}$.

  **Partie B. Dans un triangle quelconque**

  Soit $ABC$ un triangle quelconque, $O$ le centre de son cercle circonscrit, de rayon $R$. On définit le point $H$ par

  $$
  \overrightarrow{OH} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}.
  $$

  4. Montrer que $\overrightarrow{AH} = \overrightarrow{OB} + \overrightarrow{OC}$ et que $\overrightarrow{BC} = \overrightarrow{OC} - \overrightarrow{OB}$. En déduire que $\overrightarrow{AH} \cdot \overrightarrow{BC} = OC^2 - OB^2 = 0$.
  5. Montrer de même que $\overrightarrow{BH} \cdot \overrightarrow{CA} = 0$ et $\overrightarrow{CH} \cdot \overrightarrow{AB} = 0$. En déduire que les trois hauteurs du triangle $ABC$ passent par $H$.
  6. On admet que le centre de gravité $G$ vérifie $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$. Montrer que $\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\overrightarrow{OG}$, puis que $\overrightarrow{OH} = 3\overrightarrow{OG}$. Conclure : lorsque $O \neq G$, les points $O$, $G$ et $H$ sont alignés sur une droite appelée **droite d’Euler**.
  7. Vérifier la relation $\overrightarrow{OH} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}$ sur l’exemple de la partie A.
indices:
  - |
    Piste générale : la hauteur issue de $A$ est la droite passant par $A$ et de vecteur normal $\overrightarrow{BC}$ ; un point $M$ est dessus si et seulement si $\overrightarrow{AM} \cdot \overrightarrow{BC} = 0$. Pour le centre du cercle circonscrit, commence par la médiatrice de $[BC]$, qui est verticale.
  - |
    Plus précis : pour 4, utilise la relation de Chasles $\overrightarrow{AH} = \overrightarrow{AO} + \overrightarrow{OH}$, puis $\left(\vec{v} + \vec{u}\right) \cdot \left(\vec{v} - \vec{u}\right) = \|\vec{v}\|^2 - \|\vec{u}\|^2$ ; or $OB = OC = R$. Pour 6, écris $\overrightarrow{OA} = \overrightarrow{OG} + \overrightarrow{GA}$, et de même pour $B$ et $C$, puis additionne.
correction: |
  > **1. Démarche.** $O$ est sur la médiatrice de $[BC]$, verticale car $B$ et $C$ ont la même ordonnée. On écrit ensuite $OA^2 = OB^2$ pour trouver l’ordonnée.

  **Étape 1 : conditions.** Le point $O(x \,;\, y)$ est à égale distance de $A$, $B$ et $C$ si et seulement si $OB^2 = OC^2$ et $OA^2 = OB^2$.

  **Étape 2 : première condition.** Elle signifie que $O$ est sur la médiatrice de $[BC]$. Ce segment est horizontal et son milieu est $(2 \,;\, 0)$ : sa médiatrice est la droite verticale d’équation $x = 2$.

  **Étape 3 : seconde condition.** On y remplace $x$ par $2$ :

  $$
  \begin{aligned}
  & \begin{cases} OB^2 = OC^2 \\ OA^2 = OB^2 \end{cases} \\
  \iff\ & \begin{cases} x = 2 \\ 2^2 + (y - 6)^2 = 4^2 + y^2 \end{cases} \\
  \iff\ & \begin{cases} x = 2 \\ 40 - 12y = 16 \end{cases} \\
  \iff\ & \begin{cases} x = 2 \\ y = 2 \end{cases}
  \end{aligned}
  $$

  À la troisième ligne, on a développé $(y - 6)^2 = y^2 - 12y + 36$, puis simplifié $y^2$ de chaque côté.

  **Étape 4 : rayon.** $R^2 = OB^2 = 4^2 + 2^2 = 20$, donc $R = \sqrt{20} = 2\sqrt{5}$.

  **Conclusion.** $O(2 \,;\, 2)$ et $R = 2\sqrt{5}$.

  *Vérification :* $OC^2 = 16 + 4 = 20$.

  > **2. Démarche.** La hauteur issue d’un sommet est la droite passant par ce sommet et de vecteur normal le côté opposé ; on écrit $\overrightarrow{AM} \cdot \overrightarrow{BC} = 0$, puis $\overrightarrow{BM} \cdot \overrightarrow{AC} = 0$.

  **Étape 1 : équations de deux hauteurs.**

  - Hauteur issue de $A$ : $\overrightarrow{BC}(8 \,;\, 0)$, donc $8(x - 0) + 0 = 0$, soit $x = 0$.
  - Hauteur issue de $B$ : $\overrightarrow{AC}(6 \,;\, -6)$, donc $6(x + 2) - 6(y - 0) = 0$, soit $y = x + 2$.

  **Étape 2 : intersection.** Le point $H$ est sur ces deux hauteurs : ses coordonnées vérifient le système

  $$
  \begin{cases} x = 0 \\ y = x + 2 \end{cases}
  \iff
  \begin{cases} x = 0 \\ y = 2 \end{cases}
  $$

  **Étape 3 : la troisième hauteur.** Leur intersection est donc $H(0 \,;\, 2)$. Pour la hauteur issue de $C$ : $\overrightarrow{CH}(-6 \,;\, 2)$ et $\overrightarrow{AB}(-2 \,;\, -6)$, donc $\overrightarrow{CH} \cdot \overrightarrow{AB} = 12 - 12 = 0$ : $H$ est bien sur la troisième hauteur.

  **Conclusion.** $H(0 \,;\, 2)$ est commun aux trois hauteurs : c’est l’orthocentre du triangle.

  > **3. Démarche.** On calcule $G$, puis on compare les vecteurs $\overrightarrow{OH}$ et $\overrightarrow{OG}$.

  $G\left(\dfrac{0 - 2 + 6}{3} \,;\, \dfrac{6 + 0 + 0}{3}\right) = \left(\dfrac{4}{3} \,;\, 2\right)$.

  $\overrightarrow{OH}(-2 \,;\, 0)$ et $\overrightarrow{OG}\left(-\dfrac{2}{3} \,;\, 0\right)$, donc $\overrightarrow{OH} = 3\overrightarrow{OG}$ : les vecteurs sont colinéaires et $O$, $G$, $H$ sont alignés (ici sur la droite $y = 2$).

  > **4. Démarche.** On insère $O$ avec la relation de Chasles, puis on reconnaît le produit scalaire d’une somme par une différence.

  **Étape 1 : expression de $\overrightarrow{AH}$.** On insère le point $O$ et on utilise $\overrightarrow{OH} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}$ :

  $$
  \begin{aligned}
  \overrightarrow{AH} &= \overrightarrow{AO} + \overrightarrow{OH} \\
  &= -\overrightarrow{OA} + \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} \\
  &= \overrightarrow{OB} + \overrightarrow{OC}.
  \end{aligned}
  $$

  **Étape 2 : expression de $\overrightarrow{BC}$.** De même, $\overrightarrow{BC} = \overrightarrow{BO} + \overrightarrow{OC} = \overrightarrow{OC} - \overrightarrow{OB}$.

  **Étape 3 : produit scalaire.** Les points $B$ et $C$ sont sur le cercle de centre $O$ et de rayon $R$, donc $OB = OC = R$ :

  $$
  \begin{aligned}
  \overrightarrow{AH} \cdot \overrightarrow{BC} &= \left(\overrightarrow{OC} + \overrightarrow{OB}\right) \cdot \left(\overrightarrow{OC} - \overrightarrow{OB}\right) \\
  &= OC^2 - OB^2 \\
  &= R^2 - R^2 \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** $\overrightarrow{AH} \cdot \overrightarrow{BC} = 0$.

  > **5. Démarche.** Les rôles de $A$, $B$ et $C$ sont symétriques dans la définition de $H$ : on refait le même calcul en changeant les lettres.

  **Étape 1 : les deux autres produits scalaires.** Comme à la question 4, $\overrightarrow{BH} = \overrightarrow{OA} + \overrightarrow{OC}$ et $\overrightarrow{CA} = \overrightarrow{OA} - \overrightarrow{OC}$, donc

  $$
  \begin{aligned}
  \overrightarrow{BH} \cdot \overrightarrow{CA} &= OA^2 - OC^2 \\
  &= R^2 - R^2 \\
  &= 0.
  \end{aligned}
  $$

  De même, $\overrightarrow{CH} = \overrightarrow{OA} + \overrightarrow{OB}$ et $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$, donc

  $$
  \overrightarrow{CH} \cdot \overrightarrow{AB} = OB^2 - OA^2 = 0.
  $$

  **Étape 2 : interprétation.** L’égalité $\overrightarrow{AH} \cdot \overrightarrow{BC} = 0$ signifie que $H = A$, ou que $(AH)$ est perpendiculaire à $(BC)$. Dans les deux cas, $H$ est sur la hauteur issue de $A$. De la même façon, $H$ est sur les hauteurs issues de $B$ et de $C$.

  **Conclusion.** Les trois hauteurs passent par $H$ : elles sont **concourantes**, et $H$ est l’orthocentre du triangle.

  > **6. Démarche.** On insère $G$ dans chacun des trois vecteurs, on additionne, et la somme $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC}$ disparaît.

  **Étape 1 : relation de Chasles avec le point $G$.**

  $$
  \begin{aligned}
  \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} &= 3\overrightarrow{OG} + \left(\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC}\right) \\
  &= 3\overrightarrow{OG}.
  \end{aligned}
  $$

  **Étape 2 : alignement.** On a $\overrightarrow{OH} = 3\overrightarrow{OG}$ : si $O \neq G$, les vecteurs $\overrightarrow{OH}$ et $\overrightarrow{OG}$ sont colinéaires, et $O$, $G$, $H$ sont alignés. De plus, $G$ est situé au tiers de $[OH]$ en partant de $O$.

  > **7. Démarche.** On calcule la somme des trois vecteurs avec les coordonnées de la partie A.

  $\overrightarrow{OA}(-2 \,;\, 4)$, $\overrightarrow{OB}(-4 \,;\, -2)$ et $\overrightarrow{OC}(4 \,;\, -2)$ ont pour somme $(-2 \,;\, 0)$, qui est bien $\overrightarrow{OH}$.

  **À retenir.** Pour montrer qu’un point est sur une hauteur, on montre un **produit scalaire nul**. La factorisation $(\vec{v} + \vec{u}) \cdot (\vec{v} - \vec{u}) = \|\vec{v}\|^2 - \|\vec{u}\|^2$ est l’outil clé : elle transforme une égalité de longueurs (ici $OA = OB = OC$) en une orthogonalité.
---
