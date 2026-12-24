---
titre: Un cube vu dans l’axe de sa diagonale
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - orthogonalite-espace
  - vecteurs-droites-plans-espace
  - Produit scalaire (Première)
ordre: 1
enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.), muni du repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$. On note $O$ le centre du cube et $\vec{n} = \overrightarrow{AG}$.

  Quand on regarde un cube « par un coin », dans la direction de sa grande diagonale $(AG)$, on voit un hexagone. On va le démontrer.

  **Partie A. Distances à la diagonale**

  1. Donner les coordonnées de $\vec{n}$ et de $O$. Montrer que le plan $\Pi$ passant par $O$ et de vecteur normal $\vec{n}$ a pour équation $x + y + z - \dfrac{3}{2} = 0$.
  2. Soit $M(x\,;\,y\,;\,z)$ un point de l’espace. Montrer que le projeté orthogonal de $M$ sur la droite $(AG)$ est le point $K$ tel que $\overrightarrow{AK} = \dfrac{x + y + z}{3}\,\vec{n}$.
  3. En déduire que les six sommets $B$, $C$, $D$, $E$, $F$, $H$ sont tous à la même distance de la droite $(AG)$, et calculer cette distance.

  **Partie B. L’hexagone**

  4. Soit $M(x\,;\,y\,;\,z)$ et $M'$ son projeté orthogonal sur le plan $\Pi$. Montrer que $\overrightarrow{MM'} = \lambda\,\vec{n}$ avec $\lambda = \dfrac{1}{2} - \dfrac{x + y + z}{3}$.
  5. On note $B'$, $C'$, $D'$, $H'$, $E'$, $F'$ les projetés orthogonaux sur $\Pi$ de $B$, $C$, $D$, $H$, $E$, $F$. Calculer les coordonnées des vecteurs $\overrightarrow{OB'}$, $\overrightarrow{OC'}$, $\overrightarrow{OD'}$, $\overrightarrow{OH'}$, $\overrightarrow{OE'}$ et $\overrightarrow{OF'}$.
  6. Montrer que ces six vecteurs ont la même norme, et que l’angle entre deux vecteurs consécutifs de la liste (en revenant de $\overrightarrow{OF'}$ à $\overrightarrow{OB'}$) mesure $60°$.
  7. En déduire que $B'C'D'H'E'F'$ est un hexagone régulier, dont on donnera la longueur du côté et l’aire.
  8. Que deviennent $A$ et $G$ en projection sur $\Pi$ ? Expliquer pourquoi l’« ombre » du cube sur $\Pi$, dans la direction de $\vec{n}$, est exactement cet hexagone. Comparer son aire à celle d’une face du cube.
indices:
  - |
    Piste générale : $K$ est le point de $(AG)$ tel que $\overrightarrow{KM}$ est orthogonal à $\vec{n}$. Écris $\overrightarrow{AK} = k\,\vec{n}$ et traduis $\overrightarrow{KM} \cdot \vec{n} = 0$. Pour $\Pi$, le point $M'$ vérifie $\overrightarrow{MM'} = \lambda\,\vec{n}$ et $M' \in \Pi$.
  - |
    Plus précis : $\overrightarrow{AM} \cdot \vec{n} = x + y + z$ et $\vec{n} \cdot \vec{n} = 3$. On trouve par exemple $\overrightarrow{OB'}\left(\dfrac{2}{3}\,;\,-\dfrac{1}{3}\,;\,-\dfrac{1}{3}\right)$ et $\overrightarrow{OC'}\left(\dfrac{1}{3}\,;\,\dfrac{1}{3}\,;\,-\dfrac{2}{3}\right)$. Un hexagone dont les six sommets sont à la même distance $r$ d’un point $O$, avec des angles de $60°$ consécutifs, est formé de six triangles équilatéraux de côté $r$.
correction: |
  > **1. Démarche.** Coordonnées dans le repère, puis équation $ax + by + cz + d = 0$ d’un plan de vecteur normal $\vec{n}(a\,;\,b\,;\,c)$, avec $d$ choisi pour que $O$ soit dans le plan.

  $G(1\,;\,1\,;\,1)$, donc $\vec{n}(1\,;\,1\,;\,1)$, et $O$, milieu de $[AG]$, a pour coordonnées $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  Un plan de vecteur normal $\vec{n}$ a une équation de la forme $x + y + z + d = 0$. Il passe par $O$ si et seulement si $\dfrac{3}{2} + d = 0$, soit $d = -\dfrac{3}{2}$ : $\Pi : x + y + z - \dfrac{3}{2} = 0$.

  > **2. Démarche.** $K = A + k\,\vec{n}$ est le projeté de $M$ si et seulement si $\overrightarrow{KM} \perp \vec{n}$ ; on résout cette équation d’inconnue $k$.

  Soit $K$ le point de $(AG)$ tel que $\overrightarrow{AK} = k\,\vec{n}$. $K$ est le projeté orthogonal de $M$ sur $(AG)$ si et seulement si $\overrightarrow{KM} \cdot \vec{n} = 0$, soit :

  $$
  \begin{aligned}
  & \left(\overrightarrow{AM} - k\,\vec{n}\right) \cdot \vec{n} = 0 \\
  \iff\ & \overrightarrow{AM} \cdot \vec{n} = k\,\|\vec{n}\|^2 \\
  \iff\ & x + y + z = 3k \\
  \iff\ & k = \frac{x + y + z}{3}.
  \end{aligned}
  $$

  > **3. Démarche.** La distance de $M$ à la droite est $KM$ ; on la calcule avec la relation de Pythagore $KM^2 = AM^2 - AK^2$.

  **Étape 1 : formule de la distance.** $K$ est le projeté orthogonal de $M$ sur la droite, donc le triangle $AKM$ est rectangle en $K$. D’après le théorème de Pythagore :

  $$
  KM^2 = AM^2 - AK^2,
  $$

  avec

  $$
  \begin{aligned}
  AK^2 &= k^2\|\vec{n}\|^2 \\
  &= \frac{(x + y + z)^2}{3}.
  \end{aligned}
  $$

  **Étape 2 : les six sommets.** On distingue deux cas, selon le nombre de coordonnées égales à $1$.

  | Sommets | $AM^2$ | $x + y + z$ | $AK^2$ | $KM^2$ |
  | --- | --- | --- | --- | --- |
  | $B$, $D$, $E$ | $1$ | $1$ | $\dfrac{1}{3}$ | $1 - \dfrac{1}{3} = \dfrac{2}{3}$ |
  | $C$, $F$, $H$ | $2$ | $2$ | $\dfrac{4}{3}$ | $2 - \dfrac{4}{3} = \dfrac{2}{3}$ |

  **Conclusion.** Les six sommets sont à la même distance de la droite $(AG)$ : $\sqrt{\dfrac{2}{3}} = \dfrac{\sqrt{6}}{3} \approx 0{,}816$.

  > **4. Démarche.** $M'$ est le point de la droite passant par $M$ et dirigée par $\vec{n}$ qui appartient à $\Pi$.

  La droite passant par $M$ et orthogonale à $\Pi$ est dirigée par $\vec{n}$ : $M' = M + \lambda\,\vec{n}$ a pour coordonnées $(x + \lambda\,;\,y + \lambda\,;\,z + \lambda)$. $M' \in \Pi$ si et seulement si $x + y + z + 3\lambda - \dfrac{3}{2} = 0$, soit $\lambda = \dfrac{1}{2} - \dfrac{x + y + z}{3}$.

  > **5. Démarche.** Pour chaque sommet, on calcule $\lambda$, puis $\overrightarrow{OM'} = \overrightarrow{OM} + \lambda\,\vec{n}$.

  **Étape 1 : valeurs de $\lambda$.** Pour $B$, $D$, $E$ ($x + y + z = 1$) : $\lambda = \dfrac{1}{6}$. Pour $C$, $F$, $H$ ($x + y + z = 2$) : $\lambda = -\dfrac{1}{6}$. Avec $\overrightarrow{OM}(x - \frac{1}{2}\,;\,y - \frac{1}{2}\,;\,z - \frac{1}{2})$ :

  **Étape 2 : coordonnées.** On ajoute $\lambda\,\vec{n}$, c’est-à-dire $\lambda$ à chaque coordonnée de $\overrightarrow{OM}$ :

  | Sommet | $B$ | $C$ | $D$ | $H$ | $E$ | $F$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $\overrightarrow{OM'}$ | $\left(\frac{2}{3}\,;\,-\frac{1}{3}\,;\,-\frac{1}{3}\right)$ | $\left(\frac{1}{3}\,;\,\frac{1}{3}\,;\,-\frac{2}{3}\right)$ | $\left(-\frac{1}{3}\,;\,\frac{2}{3}\,;\,-\frac{1}{3}\right)$ | $\left(-\frac{2}{3}\,;\,\frac{1}{3}\,;\,\frac{1}{3}\right)$ | $\left(-\frac{1}{3}\,;\,-\frac{1}{3}\,;\,\frac{2}{3}\right)$ | $\left(\frac{1}{3}\,;\,-\frac{2}{3}\,;\,\frac{1}{3}\right)$ |

  Par exemple, pour $B(1\,;\,0\,;\,0)$ : $\overrightarrow{OB'} = \left(\dfrac{1}{2} + \dfrac{1}{6}\,;\,-\dfrac{1}{2} + \dfrac{1}{6}\,;\,-\dfrac{1}{2} + \dfrac{1}{6}\right) = \left(\dfrac{2}{3}\,;\,-\dfrac{1}{3}\,;\,-\dfrac{1}{3}\right)$.

  > **6. Démarche.** Chaque vecteur a pour coordonnées $\pm\dfrac{2}{3}$, $\pm\dfrac{1}{3}$, $\pm\dfrac{1}{3}$ dans un certain ordre ; on calcule les produits scalaires de vecteurs consécutifs.

  **Étape 1 : normes.** Chaque vecteur a une coordonnée égale à $\pm\dfrac{2}{3}$ et deux égales à $\pm\dfrac{1}{3}$. Sa norme vaut donc

  $$
  \sqrt{\frac{4}{9} + \frac{1}{9} + \frac{1}{9}} = \sqrt{\frac{6}{9}} = \frac{\sqrt{6}}{3}.
  $$

  **Étape 2 : un premier angle.**

  $$
  \overrightarrow{OB'} \cdot \overrightarrow{OC'} = \frac{2}{9} - \frac{1}{9} + \frac{2}{9} = \frac{1}{3},
  $$

  $$
  \begin{aligned}
  \cos\widehat{B'OC'} &= \frac{\overrightarrow{OB'} \cdot \overrightarrow{OC'}}{OB' \times OC'} \\
  &= \frac{\frac{1}{3}}{\frac{6}{9}} \\
  &= \frac{1}{2},
  \end{aligned}
  $$

  donc $\widehat{B'OC'} = 60^\circ$.

  **Étape 3 : les autres angles.** Les cinq autres produits scalaires de vecteurs consécutifs, $\overrightarrow{OC'} \cdot \overrightarrow{OD'}$, $\overrightarrow{OD'} \cdot \overrightarrow{OH'}$, $\overrightarrow{OH'} \cdot \overrightarrow{OE'}$, $\overrightarrow{OE'} \cdot \overrightarrow{OF'}$ et $\overrightarrow{OF'} \cdot \overrightarrow{OB'}$, valent aussi $\dfrac{1}{3}$. Par exemple :

  $$
  \overrightarrow{OF'} \cdot \overrightarrow{OB'} = \frac{2}{9} + \frac{2}{9} - \frac{1}{9} = \frac{1}{3}.
  $$

  Le même calcul de cosinus donne à chaque fois $\dfrac{1}{2}$.

  **Conclusion.** Les six angles consécutifs mesurent $60^\circ$.

  > **7. Démarche.** Les six triangles $OB'C'$, $OC'D'$, … sont isocèles en $O$ avec un angle de $60°$ : ils sont équilatéraux.

  **Étape 1 : six triangles équilatéraux.** Les six points sont dans le plan $\Pi$, à la distance $r = \dfrac{\sqrt{6}}{3}$ de $O$. Les angles consécutifs mesurent $60^\circ$, pour un tour complet de $6 \times 60^\circ = 360^\circ$. Un triangle comme $OB'C'$ est isocèle en $O$ avec un angle au sommet de $60^\circ$ : il est équilatéral, donc $B'C' = r$.

  **Étape 2 : l’hexagone est régulier.** $B'C'D'H'E'F'$ a six côtés égaux à $r$ et il est formé de six triangles équilatéraux : ses angles mesurent tous $120^\circ$. Il est régulier, de côté $\dfrac{\sqrt{6}}{3}$.

  **Étape 3 : aire.** Un triangle équilatéral de côté $r$ a pour aire $\dfrac{\sqrt{3}}{4}r^2$, et $r^2 = \dfrac{6}{9}$. L’aire de l’hexagone est donc

  $$
  6 \times \frac{\sqrt{3}}{4} \times \frac{6}{9} = \sqrt{3} \approx 1{,}73.
  $$

  **Conclusion.** L’hexagone $B'C'D'H'E'F'$ est régulier, de côté $\dfrac{\sqrt{6}}{3}$ et d’aire $\sqrt{3}$.

  > **8. Démarche.** $A$ et $G$ sont sur la droite $(AG)$, qui coupe $\Pi$ en $O$. Le cube est l’enveloppe de ses sommets : son ombre est le plus petit polygone convexe contenant les ombres des sommets.

  **Étape 1 : projetés de $A$ et de $G$.** Pour $A$, $\lambda = \dfrac{1}{2}$ et $A' = O$. Pour $G$, $\lambda = -\dfrac{1}{2}$ et $G' = O$. Ces deux sommets se projettent au centre de l’hexagone.

  **Étape 2 : ombre du cube.** La projection transforme les segments en segments. Le cube est convexe et a pour sommets $A$, …, $H$ : son ombre est donc le plus petit polygone convexe qui contient les projetés des huit sommets. Ces projetés sont les six sommets de l’hexagone et son centre $O$.

  **Conclusion.** L’ombre est exactement l’hexagone régulier. Son aire, $\sqrt{3} \approx 1{,}73$, est bien plus grande que celle d’une face, égale à $1$, qui est l’ombre du cube quand on le regarde de face.

  **À retenir.** Le projeté orthogonal d’un point $M$ sur une droite passant par $A$ et dirigée par $\vec{n}$ est le point $K$ tel que $\overrightarrow{AK} = \dfrac{\overrightarrow{AM} \cdot \vec{n}}{\|\vec{n}\|^2}\,\vec{n}$. Pour montrer qu’un polygone est régulier, on peut vérifier que ses sommets sont à égale distance d’un centre, avec des angles au centre égaux, à l’aide du produit scalaire.
---
