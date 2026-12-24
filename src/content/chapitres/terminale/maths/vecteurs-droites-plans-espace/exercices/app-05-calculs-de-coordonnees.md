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

  $$
  \begin{aligned}
  \overrightarrow{AB}&\,(3 - 1\,;\,0 - 2\,;\,1 - (-1)) = (2\,;\,-2\,;\,2) \\
  \overrightarrow{AC}&\,(-1 - 1\,;\,1 - 2\,;\,0 - (-1)) = (-2\,;\,-1\,;\,1) \\
  \overrightarrow{BC}&\,(-1 - 3\,;\,1 - 0\,;\,0 - 1) = (-4\,;\,1\,;\,-1)
  \end{aligned}
  $$

  *Vérification :* $\overrightarrow{AB} + \overrightarrow{BC}$ a pour coordonnées $(-2\,;\,-1\,;\,1)$, c’est bien $\overrightarrow{AC}$.

  > **2. Démarche.** Moyenne des coordonnées des extrémités.

  $$
  I\left(\frac{3 + (-1)}{2}\,;\,\frac{0 + 1}{2}\,;\,\frac{1 + 0}{2}\right), \qquad \text{soit } I\left(1\,;\,\frac{1}{2}\,;\,\frac{1}{2}\right).
  $$

  > **3. Démarche.** On traduit « $ABCD$ parallélogramme » par une égalité de vecteurs, puis on résout coordonnée par coordonnée.

  **Étape 1 : égalité de vecteurs.** $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AD} = \overrightarrow{BC}$.

  **Étape 2 : coordonnées.** Avec $D(x_D\,;\,y_D\,;\,z_D)$ :

  $$
  \begin{cases} x_D - 1 = -4 \\ y_D - 2 = 1 \\ z_D + 1 = -1 \end{cases}
  \iff
  \begin{cases} x_D = -3 \\ y_D = 3 \\ z_D = -2 \end{cases}
  $$

  **Conclusion.** $D(-3\,;\,3\,;\,-2)$.

  *Vérification :* $\overrightarrow{DC}$ a pour coordonnées $(2\,;\,-2\,;\,2)$, c’est bien $\overrightarrow{AB}$.

  > **4. Démarche.** Formule de la distance (repère orthonormé), puis réciproque du théorème de Pythagore avec le plus grand côté.

  **Étape 1 : longueurs.** Le repère est orthonormé :

  $$
  \begin{aligned}
  AB &= \sqrt{2^2 + (-2)^2 + 2^2} = \sqrt{12} \\
  AC &= \sqrt{(-2)^2 + (-1)^2 + 1^2} = \sqrt{6} \\
  BC &= \sqrt{(-4)^2 + 1^2 + (-1)^2} = \sqrt{18}
  \end{aligned}
  $$

  **Étape 2 : réciproque du théorème de Pythagore.** Le plus grand côté est $[BC]$ :

  $$
  \begin{aligned}
  BC^2 &= 18 \\
  AB^2 + AC^2 &= 12 + 6 = 18
  \end{aligned}
  $$

  **Conclusion.** $BC^2 = AB^2 + AC^2$ : le triangle $ABC$ est rectangle en $A$.

  > **5. Démarche.** On calcule $AI$ avec les coordonnées, puis on se souvient d’une propriété du triangle rectangle.

  **Étape 1 : longueur $AI$.** $\overrightarrow{AI}$ a pour coordonnées $\left(0\,;\,-\dfrac{3}{2}\,;\,\dfrac{3}{2}\right)$ :

  $$
  \begin{aligned}
  AI &= \sqrt{0 + \frac{9}{4} + \frac{9}{4}} \\
  &= \sqrt{\frac{18}{4}} \\
  &= \frac{\sqrt{18}}{2}.
  \end{aligned}
  $$

  **Étape 2 : comparaison.** $BC = \sqrt{18}$, donc $AI = \dfrac{BC}{2}$.

  **Conclusion.** C’était prévisible : dans un triangle rectangle, le milieu de l’hypoténuse est le centre du cercle circonscrit, donc il est à la même distance des trois sommets. Cette propriété de géométrie plane s’applique dans le plan $(ABC)$.

  **À retenir.** Les formules du plan s’étendent à l’espace en ajoutant une troisième coordonnée : vecteur, milieu, et, dans un repère orthonormé, distance. Un parallélogramme se traduit par une égalité de vecteurs.
---
