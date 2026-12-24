---
titre: Nature d’un quadrilatère et cercle circonscrit
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
ordre: 1

enonce: |
  Dans le plan complexe, on considère les points $A$, $B$, $C$, $D$ d’affixes

  $$
  z_A = 1 - \mathrm{i}, \qquad z_B = 3 + \mathrm{i}, \qquad z_C = 1 + 3\mathrm{i}, \qquad z_D = -1 + \mathrm{i}.
  $$

  1. Montrer que $ABCD$ est un parallélogramme.
  2. Calculer $AB$ et $AD$.
  3. Calculer $\dfrac{z_D - z_A}{z_B - z_A}$ sous forme algébrique. En déduire la nature précise du quadrilatère $ABCD$.
  4. Déterminer l’affixe du centre $\Omega$ de $ABCD$, puis le rayon du cercle $\mathcal{C}$ circonscrit à $ABCD$.
  5. Donner une forme trigonométrique de $z_A - z_\Omega$ et de $z_B - z_\Omega$. Interpréter le résultat obtenu pour $\left(\overrightarrow{\Omega A}, \overrightarrow{\Omega B}\right)$.
  6. Le point $E$ d’affixe $1 + \sqrt{3} + 2\mathrm{i}$ appartient-il au cercle $\mathcal{C}$ ?

indices:
  - |
    $ABCD$ est un parallélogramme si et seulement si $z_B - z_A = z_C - z_D$. Un parallélogramme qui a un angle droit et deux côtés consécutifs égaux est un carré.
  - |
    Le centre d’un parallélogramme est le milieu de ses diagonales. Le point $E$ est sur $\mathcal{C}$ si et seulement si $\Omega E$ est égal au rayon.

correction: |
  > **1. Démarche.** On compare les affixes des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{DC}$.

  $$
  \begin{aligned}
  z_B - z_A &= 3 + \mathrm{i} - 1 + \mathrm{i} = 2 + 2\mathrm{i} \\
  z_C - z_D &= 1 + 3\mathrm{i} + 1 - \mathrm{i} = 2 + 2\mathrm{i}
  \end{aligned}
  $$

  **Conclusion.** $\overrightarrow{AB} = \overrightarrow{DC}$ : $ABCD$ est un parallélogramme.

  > **2. Démarche.** Distances : modules des différences d’affixes.

  $$
  \begin{aligned}
  AB &= |z_B - z_A| \\
  &= |2 + 2\mathrm{i}| \\
  &= \sqrt{8} \\
  &= 2\sqrt{2} \\
  AD &= |z_D - z_A| \\
  &= |-2 + 2\mathrm{i}| \\
  &= \sqrt{8} \\
  &= 2\sqrt{2}
  \end{aligned}
  $$

  > **3. Démarche.** Le quotient donne à la fois l’angle $\left(\overrightarrow{AB}, \overrightarrow{AD}\right)$ et le rapport $\dfrac{AD}{AB}$.

  **Étape 1 : calcul.** On simplifie par $2$, puis on multiplie par le conjugué du dénominateur :

  $$
  \begin{aligned}
  \frac{z_D - z_A}{z_B - z_A} &= \frac{-2 + 2\mathrm{i}}{2 + 2\mathrm{i}} \\
  &= \frac{-1 + \mathrm{i}}{1 + \mathrm{i}} \\
  &= \frac{(-1 + \mathrm{i})(1 - \mathrm{i})}{2} \\
  &= \frac{-1 + \mathrm{i} + \mathrm{i} + 1}{2} \\
  &= \mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : angle droit.** Le quotient est imaginaire pur, donc $(AB) \perp (AD)$ : le parallélogramme a un angle droit, c’est un rectangle.

  **Étape 3 : côtés égaux.** D’après la question 2, $AB = AD$ : deux côtés consécutifs sont égaux.

  **Conclusion.** $ABCD$ est un carré.

  > **4. Démarche.** Les diagonales d’un carré ont le même milieu et la même longueur ; ce milieu est équidistant des quatre sommets.

  **Étape 1 : centre.** C’est le milieu de la diagonale $[AC]$ :

  $$
  \begin{aligned}
  z_\Omega &= \frac{z_A + z_C}{2} \\
  &= \frac{2 + 2\mathrm{i}}{2} \\
  &= 1 + \mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : rayon.** Le centre d’un carré est à la même distance des quatre sommets :

  $$
  \begin{aligned}
  \Omega A &= |z_A - z_\Omega| \\
  &= |-2\mathrm{i}| \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** Le cercle $\mathcal{C}$ a pour centre $\Omega(1 + \mathrm{i})$ et pour rayon $2$.

  > **5. Démarche.** On écrit les deux vecteurs sous forme trigonométrique, puis l’angle orienté est la différence des arguments.

  **Étape 1 : formes trigonométriques.**

  $$
  \begin{aligned}
  z_A - z_\Omega &= -2\mathrm{i} \\
  &= 2\left(\cos\left(-\frac{\pi}{2}\right) + \mathrm{i}\sin\left(-\frac{\pi}{2}\right)\right) \\
  z_B - z_\Omega &= 2 \\
  &= 2\left(\cos 0 + \mathrm{i}\sin 0\right)
  \end{aligned}
  $$

  **Étape 2 : angle orienté.** C’est la différence des arguments :

  $$
  \left(\overrightarrow{\Omega A}, \overrightarrow{\Omega B}\right) = 0 - \left(-\frac{\pi}{2}\right) = \frac{\pi}{2}\;[2\pi].
  $$

  **Conclusion.** On retrouve que les diagonales d’un carré sont perpendiculaires.

  > **6. Démarche.** On calcule la distance $\Omega E$ et on la compare au rayon.

  $$
  \begin{aligned}
  \Omega E &= |z_E - z_\Omega| \\
  &= \left|\sqrt{3} + \mathrm{i}\right| \\
  &= \sqrt{3 + 1} \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** Cette distance est égale au rayon : $E$ appartient au cercle $\mathcal{C}$.

  **À retenir.** Pour identifier un quadrilatère : parallélogramme (égalité de vecteurs), puis angle droit (quotient imaginaire pur), puis côtés consécutifs égaux (quotient de module $1$). Un quotient égal à $\pm\mathrm{i}$ donne d’un coup l’angle droit et l’égalité des longueurs.
---
