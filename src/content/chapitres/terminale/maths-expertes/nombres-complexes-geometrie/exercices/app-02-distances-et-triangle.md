---
titre: Nature d’un triangle avec les distances
type: application
notion: Module et distances
difficulte: Facile
ordre: 2

enonce: |
  On considère les points $A$, $B$, $C$ d’affixes $z_A = 1 + \mathrm{i}$, $z_B = 4 + 5\mathrm{i}$ et $z_C = -3 + 4\mathrm{i}$.

  1. Calculer les distances $AB$, $AC$ et $BC$.
  2. En déduire la nature du triangle $ABC$.
  3. Déterminer l’affixe du centre $\Omega$ et le rayon du cercle circonscrit au triangle $ABC$.

indices:
  - |
    $AB = |z_B - z_A|$ : calcule l’affixe du vecteur, puis son module.
  - |
    Compare $AB^2 + AC^2$ et $BC^2$. Le centre du cercle circonscrit à un triangle rectangle est le milieu de l’hypoténuse.

correction: |
  > **1. Démarche.** Une distance est le module de la différence des affixes.

  $$
  \begin{aligned}
  AB &= |z_B - z_A| \\
  &= |3 + 4\mathrm{i}| \\
  &= \sqrt{9 + 16} \\
  &= 5 \\
  AC &= |z_C - z_A| \\
  &= |-4 + 3\mathrm{i}| \\
  &= \sqrt{16 + 9} \\
  &= 5 \\
  BC &= |z_C - z_B| \\
  &= |-7 - \mathrm{i}| \\
  &= \sqrt{49 + 1} \\
  &= \sqrt{50} \\
  &= 5\sqrt{2}
  \end{aligned}
  $$

  > **2. Démarche.** Deux côtés égaux donnent un triangle isocèle ; la réciproque du théorème de Pythagore permet de détecter un angle droit.

  **Étape 1 : triangle isocèle.** $AB = AC = 5$ : le triangle est isocèle en $A$.

  **Étape 2 : angle droit.** Le plus grand côté est $[BC]$ :

  $$
  \begin{aligned}
  BC^2 &= 50 \\
  AB^2 + AC^2 &= 25 + 25 = 50
  \end{aligned}
  $$

  D’après la réciproque du théorème de Pythagore, le triangle est rectangle en $A$.

  **Conclusion.** Le triangle $ABC$ est rectangle isocèle en $A$.

  > **3. Démarche.** Dans un triangle rectangle, l’hypoténuse est un diamètre du cercle circonscrit.

  **Étape 1 : centre.** Dans un triangle rectangle, l’hypoténuse est un diamètre du cercle circonscrit. $\Omega$ est donc le milieu de $[BC]$ :

  $$
  \begin{aligned}
  z_\Omega &= \frac{(4 + 5\mathrm{i}) + (-3 + 4\mathrm{i})}{2} \\
  &= \frac{1}{2} + \frac{9}{2}\mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : rayon.** $\dfrac{BC}{2} = \dfrac{5\sqrt{2}}{2}$.

  **Conclusion.** Le cercle circonscrit a pour centre le point d’affixe $\dfrac{1}{2} + \dfrac{9}{2}\mathrm{i}$ et pour rayon $\dfrac{5\sqrt{2}}{2}$.

  *Vérification :* $\Omega A = \left|\dfrac{1}{2} - \dfrac{7}{2}\mathrm{i}\right| = \sqrt{\dfrac{1}{4} + \dfrac{49}{4}} = \sqrt{\dfrac{50}{4}} = \dfrac{5\sqrt{2}}{2}$.

  **À retenir.** Dans le plan complexe, $AB = |z_B - z_A|$ : toutes les méthodes de Seconde sur les distances (Pythagore, triangle isocèle, cercle) s’appliquent avec le module.
---
