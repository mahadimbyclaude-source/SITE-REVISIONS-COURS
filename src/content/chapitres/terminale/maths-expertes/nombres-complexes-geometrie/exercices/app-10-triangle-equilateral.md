---
titre: Montrer qu’un triangle est équilatéral
type: application
notion: Angles et configurations
difficulte: Moyen
ordre: 10

enonce: |
  On considère les points $A(1)$, $B(-1)$ et $C\left(\mathrm{i}\sqrt{3}\right)$.

  1. Calculer $AB$, $AC$ et $BC$. Conclure.
  2. Écrire $Z = \dfrac{z_C - z_A}{z_B - z_A}$ sous forme algébrique, puis sous forme trigonométrique.
  3. Retrouver le résultat de la question 1 à l’aide de $Z$, et donner une mesure de l’angle orienté $\left(\overrightarrow{AB}, \overrightarrow{AC}\right)$.

indices:
  - |
    $AB = |z_B - z_A|$. Pour la forme trigonométrique de $Z$, cherche un angle dont le cosinus vaut $\dfrac{1}{2}$ et le sinus $-\dfrac{\sqrt{3}}{2}$.
  - |
    $|Z| = \dfrac{AC}{AB}$ et $\arg Z = \left(\overrightarrow{AB}, \overrightarrow{AC}\right)$. Un triangle isocèle dont l’angle principal mesure $\dfrac{\pi}{3}$ est équilatéral.

correction: |
  > **1. Démarche.** Chaque distance est un module de différence d’affixes.

  $$
  \begin{aligned}
  AB &= |-1 - 1| = 2 \\
  AC &= \left|\mathrm{i}\sqrt{3} - 1\right| = \sqrt{1 + 3} = 2 \\
  BC &= \left|\mathrm{i}\sqrt{3} + 1\right| = \sqrt{1 + 3} = 2
  \end{aligned}
  $$

  **Conclusion.** Les trois côtés ont la même longueur : le triangle $ABC$ est équilatéral.

  > **2. Démarche.** Le dénominateur $-2$ est réel : il suffit de diviser. Puis on lit module et argument.

  **Étape 1 : forme algébrique.** $z_C - z_A = -1 + \mathrm{i}\sqrt{3}$ et $z_B - z_A = -2$ :

  $$
  Z = \frac{-1 + \mathrm{i}\sqrt{3}}{-2} = \frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}.
  $$

  **Étape 2 : forme trigonométrique.** $|Z| = \sqrt{\dfrac{1}{4} + \dfrac{3}{4}} = 1$, $\cos\theta = \dfrac{1}{2}$ et $\sin\theta = -\dfrac{\sqrt{3}}{2}$, donc $\theta = -\dfrac{\pi}{3}$ :

  $$
  Z = \cos\left(-\frac{\pi}{3}\right) + \mathrm{i}\sin\left(-\frac{\pi}{3}\right).
  $$

  > **3. Démarche.** On interprète le module (rapport de longueurs) et l’argument (angle orienté) de $Z$.

  **Étape 1 : module.** $|Z| = \dfrac{AC}{AB} = 1$, donc $AC = AB$ : le triangle est isocèle en $A$.

  **Étape 2 : argument.** $\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = \arg Z = -\dfrac{\pi}{3}\;[2\pi]$. L’angle géométrique $\widehat{BAC}$ mesure donc $\dfrac{\pi}{3}$.

  **Étape 3 : autres angles.** Les deux angles à la base sont égaux, et la somme des trois angles est $\pi$. Chacun mesure :

  $$
  \frac{1}{2}\left(\pi - \frac{\pi}{3}\right) = \frac{\pi}{3}.
  $$

  **Conclusion.** Les trois angles sont égaux : le triangle $ABC$ est équilatéral, et $\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = -\dfrac{\pi}{3}\;[2\pi]$.

  **À retenir.** $ABC$ est équilatéral si et seulement si $\dfrac{z_C - z_A}{z_B - z_A}$ a pour module $1$ et pour argument $\dfrac{\pi}{3}$ ou $-\dfrac{\pi}{3}$. Le signe de l’angle indique le sens de parcours du triangle.
---
