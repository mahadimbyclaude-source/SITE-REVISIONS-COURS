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

  $AB = |3 + 4\mathrm{i}| = \sqrt{9 + 16} = 5$, $AC = |-4 + 3\mathrm{i}| = \sqrt{16 + 9} = 5$ et $BC = |-7 - \mathrm{i}| = \sqrt{49 + 1} = \sqrt{50} = 5\sqrt{2}$.

  > **2. Démarche.** Deux côtés égaux donnent un triangle isocèle ; la réciproque du théorème de Pythagore permet de détecter un angle droit.

  $AB = AC$, donc $ABC$ est isocèle en $A$. De plus $AB^2 + AC^2 = 25 + 25 = 50 = BC^2$ : d’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.

  Le triangle $ABC$ est rectangle isocèle en $A$.

  > **3. Démarche.** Dans un triangle rectangle, l’hypoténuse est un diamètre du cercle circonscrit.

  $\Omega$ est le milieu de $[BC]$ : $z_\Omega = \dfrac{(4 + 5\mathrm{i}) + (-3 + 4\mathrm{i})}{2} = \dfrac{1}{2} + \dfrac{9}{2}\mathrm{i}$. Le rayon vaut $\dfrac{BC}{2} = \dfrac{5\sqrt{2}}{2}$.

  Contrôle : $\Omega A = \left|z_A - z_\Omega\right| = \left|\dfrac{1}{2} - \dfrac{7}{2}\mathrm{i}\right| = \sqrt{\dfrac{1}{4} + \dfrac{49}{4}} = \sqrt{\dfrac{50}{4}} = \dfrac{5\sqrt{2}}{2}$.

  Conclusion : $ABC$ est rectangle isocèle en $A$, et son cercle circonscrit a pour centre le point d’affixe $\dfrac{1}{2} + \dfrac{9}{2}\mathrm{i}$ et pour rayon $\dfrac{5\sqrt{2}}{2}$.

  **À retenir.** Dans le plan complexe, $AB = |z_B - z_A|$ : toutes les méthodes de Seconde sur les distances (Pythagore, triangle isocèle, cercle) s’appliquent avec le module.
---
