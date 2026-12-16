---
titre: Les lunes de Galilée
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - satellites-et-planetes
ordre: 2

enonce: |
  En 1610, Galilée découvre quatre satellites de Jupiter. On donne le rayon $r$ de leur orbite, supposée circulaire, et leur période $T$ :

  | Satellite | Io | Europe | Ganymède | Callisto |
  | --- | --- | --- | --- | --- |
  | $r$ ($10^{8}$ m) | $4,22$ | $6,71$ | $10,7$ | $18,8$ |
  | $T$ (jours) | $1,77$ | $3,55$ | $7,15$ | $16,69$ |

  $G = 6,67 \times 10^{-11}$ N·m²·kg⁻².

  **Partie A. La troisième loi de Kepler**

  1. Dans quel référentiel étudie-t-on ces mouvements ?
  2. Calculer $\dfrac{T^2}{r^3}$ pour chaque satellite (avec $T$ en secondes). Conclure.
  3. Établir la relation $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G\,M_J}$ et en déduire la masse de Jupiter.

  **Partie B. Comparaisons**

  4. La constante $\dfrac{T^2}{r^3}$ pour les satellites de la Terre vaut $9,9 \times 10^{-14}$ s²·m⁻³. Retrouver le rapport des masses de Jupiter et de la Terre.
  5. Calculer la vitesse d’Io sur son orbite.
  6. Galilée a vu ces satellites tourner autour de Jupiter. Pourquoi cette observation était-elle un argument contre le modèle géocentrique, selon lequel tout tourne autour de la Terre ?

indices:
  - |
    $1$ jour $= 86\,400$ s.
  - |
    $\dfrac{M_J}{M_T} = \dfrac{\left(\frac{T^2}{r^3}\right)_\text{Terre}}{\left(\frac{T^2}{r^3}\right)_\text{Jupiter}}$.

correction: |
  > **1. Démarche.** Centré sur Jupiter.

  Un référentiel « jupiterocentrique », centré sur Jupiter et dont les axes pointent vers des étoiles lointaines, supposé galiléen.

  > **2. Démarche.** On calcule.

  Io : $\dfrac{(1,53 \times 10^{5})^2}{(4,22 \times 10^{8})^3} \approx 3,11 \times 10^{-16}$ ; Europe : $3,11 \times 10^{-16}$ ; Ganymède : $3,12 \times 10^{-16}$ ; Callisto : $3,13 \times 10^{-16}$ s²·m⁻³. Le rapport est constant : la troisième loi de Kepler est vérifiée.

  > **3. Démarche.** $T = 2\pi\sqrt{\dfrac{r^3}{G\,M_J}}$.

  $M_J = \dfrac{4\pi^2}{G \times 3,11 \times 10^{-16}} \approx 1,9 \times 10^{27}$ kg.

  > **4. Démarche.** Rapport des constantes.

  $\dfrac{M_J}{M_T} = \dfrac{9,9 \times 10^{-14}}{3,11 \times 10^{-16}} \approx 3,2 \times 10^{2}$ : Jupiter est environ $320$ fois plus massive que la Terre.

  > **5. Démarche.** $v = \dfrac{2\pi r}{T}$.

  $v = \dfrac{2\pi \times 4,22 \times 10^{8}}{1,53 \times 10^{5}} \approx 1,7 \times 10^{4}$ m·s⁻¹.

  > **6. Démarche.** Un contre-exemple.

  Ces satellites tournent autour d’un autre astre que la Terre : tout ne tourne donc pas autour de la Terre.

  **À retenir.** La troisième loi de Kepler s’applique à tout système de satellites ; sa constante permet de mesurer la masse de l’astre central.
---
