---
titre: La Lune
type: application
notion: Orbite circulaire
difficulte: Moyen
ordre: 9

enonce: |
  On assimile l’orbite de la Lune à un cercle de rayon $r = 3,84 \times 10^{5}$ km, centré sur la Terre. Données : $G = 6,67 \times 10^{-11}$ SI ; $M_T = 5,97 \times 10^{24}$ kg.

  1. Calculer la période de révolution de la Lune, en jours.
  2. Calculer sa vitesse et son accélération.
  3. Comparer cette accélération à $g_0 = 9,8$ m·s⁻². Newton a fait ce calcul : en quoi confirme-t-il la loi en $\dfrac{1}{r^2}$ ? (Rayon terrestre : $6\,370$ km.)

indices:
  - |
    $T = 2\pi\sqrt{\dfrac{r^3}{G\,M_T}}$.
  - |
    Comparer $\dfrac{a}{g_0}$ à $\left(\dfrac{R_T}{r}\right)^2$.

correction: |
  > **1. Démarche.** $r = 3,84 \times 10^{8}$ m.

  $T \approx 2,37 \times 10^{6}$ s, soit environ $27,4$ jours.

  > **2. Démarche.** $v = \dfrac{2\pi r}{T}$ ; $a = \dfrac{v^2}{r}$.

  $v \approx 1,02 \times 10^{3}$ m·s⁻¹ ; $a \approx 2,7 \times 10^{-3}$ m·s⁻².

  > **3. Démarche.** $\dfrac{a}{g_0} \approx 2,8 \times 10^{-4}$ et $\left(\dfrac{6\,370}{384\,000}\right)^2 \approx 2,75 \times 10^{-4}$.

  Les deux rapports sont égaux : la même force qui fait tomber une pomme retient la Lune, et elle diminue comme $\dfrac{1}{r^2}$.

  **À retenir.** L’accélération de la Lune est celle de la pesanteur terrestre, diminuée comme l’inverse du carré de la distance : c’est l’argument de Newton pour la gravitation universelle.
---
