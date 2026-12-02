---
titre: Calculs avec des coordonnées
type: application
notion: Bases et repères
difficulte: Facile
ordre: 5

enonce: |
  L’espace est muni d’un repère orthonormé. On considère les points $A(1\,;\,2\,;\,-1)$, $B(3\,;\,0\,;\,1)$ et $C(-1\,;\,1\,;\,0)$.

  1. Calculer les coordonnées des vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{BC}$.
  2. Calculer les coordonnées du milieu $I$ de $[BC]$.
  3. Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme.
  4. Calculer les longueurs $AB$, $AC$ et $BC$. Que peut-on dire du triangle $ABC$ ?
  5. Calculer la longueur $AI$ et comparer avec $BC$. Était-ce prévisible ?

indices:
  - |
    $\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$. $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AD} = \overrightarrow{BC}$ (attention à l’ordre des lettres).
  - |
    Le repère est orthonormé : $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$. Compare $AB^2 + AC^2$ et $BC^2$ (réciproque du théorème de Pythagore).

correction: |
  > **1. Démarche.** Pour chaque vecteur, coordonnées de l’extrémité moins coordonnées de l’origine.

  $\overrightarrow{AB}(2\,;\,-2\,;\,2)$, $\overrightarrow{AC}(-2\,;\,-1\,;\,1)$ et $\overrightarrow{BC}(-4\,;\,1\,;\,-1)$.

  > **2. Démarche.** Moyenne des coordonnées des extrémités.

  $I\left(\dfrac{3 + (-1)}{2}\,;\,\dfrac{0 + 1}{2}\,;\,\dfrac{1 + 0}{2}\right)$, soit $I\left(1\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  > **3. Démarche.** On traduit « $ABCD$ parallélogramme » par une égalité de vecteurs, puis on résout coordonnée par coordonnée.

  $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AD} = \overrightarrow{BC}$, c’est-à-dire $x_D - 1 = -4$, $y_D - 2 = 1$, $z_D + 1 = -1$. Donc $D(-3\,;\,3\,;\,-2)$.

  *Vérification* : $\overrightarrow{DC}(2\,;\,-2\,;\,2) = \overrightarrow{AB}$.

  > **4. Démarche.** Formule de la distance (repère orthonormé), puis réciproque du théorème de Pythagore avec le plus grand côté.

  $$
  AB = \sqrt{4 + 4 + 4} = \sqrt{12}, \qquad AC = \sqrt{4 + 1 + 1} = \sqrt{6}, \qquad BC = \sqrt{16 + 1 + 1} = \sqrt{18}.
  $$

  Le plus grand côté est $[BC]$, et $AB^2 + AC^2 = 12 + 6 = 18 = BC^2$. D’après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.

  > **5. Démarche.** On calcule $AI$ avec les coordonnées, puis on se souvient d’une propriété du triangle rectangle.

  $\overrightarrow{AI}\left(0\,;\,-\dfrac{3}{2}\,;\,\dfrac{3}{2}\right)$, donc $AI = \sqrt{0 + \dfrac{9}{4} + \dfrac{9}{4}} = \sqrt{\dfrac{9}{2}} = \dfrac{3}{\sqrt{2}}$. Et $\dfrac{BC}{2} = \dfrac{\sqrt{18}}{2} = \dfrac{3\sqrt{2}}{2} = \dfrac{3}{\sqrt{2}}$.

  Donc $AI = \dfrac{BC}{2}$. C’était prévisible : dans un triangle rectangle, le milieu de l’hypoténuse est le centre du cercle circonscrit, donc il est à la même distance des trois sommets. Le triangle $ABC$ est plan, et cette propriété de géométrie plane s’applique dans son plan.

  **À retenir.** Les formules du plan s’étendent à l’espace en ajoutant une troisième coordonnée : vecteur, milieu, et, dans un repère orthonormé, distance. Un parallélogramme se traduit par une égalité de vecteurs.
---
