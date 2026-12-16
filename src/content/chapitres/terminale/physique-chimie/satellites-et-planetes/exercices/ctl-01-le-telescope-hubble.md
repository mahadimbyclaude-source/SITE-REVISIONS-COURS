---
titre: Le télescope spatial Hubble
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - satellites-et-planetes
  - decrire-un-mouvement
ordre: 1

enonce: |
  Le télescope Hubble, de masse $m = 11$ t, décrit une orbite circulaire à l’altitude $h = 540$ km. Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $M_T = 5,97 \times 10^{24}$ kg ; $R_T = 6\,370$ km.

  **Partie A. La force**

  1. Exprimer et calculer la force de gravitation exercée par la Terre sur Hubble.
  2. Représenter, sur un schéma, la Terre, l’orbite, Hubble, la force et le vecteur vitesse.

  **Partie B. Le mouvement**

  3. Appliquer la deuxième loi de Newton dans le repère de Frenet. Montrer que le mouvement est uniforme et établir l’expression de la vitesse.
  4. Calculer la vitesse et la période de Hubble. Combien de tours fait-il par jour ?
  5. Montrer que $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G\,M_T}$. Comment s’appelle cette loi ?
  6. L’ISS orbite à $400$ km d’altitude, en $92$ min. Vérifier la cohérence avec la question précédente.

indices:
  - |
    $r = R_T + h = 6,91 \times 10^{6}$ m.
  - |
    Il suffit de vérifier que $\dfrac{T^2}{r^3}$ est le même pour Hubble et l’ISS.

correction: |
  > **1. Démarche.** $F = \dfrac{G\,M_T\,m}{r^2}$.

  $F = \dfrac{6,67 \times 10^{-11} \times 5,97 \times 10^{24} \times 1,1 \times 10^{4}}{(6,91 \times 10^{6})^2} \approx 9,2 \times 10^{4}$ N.

  > **2. Démarche.** Force vers le centre, vitesse tangente.

  La force part de Hubble et pointe vers le centre de la Terre ; la vitesse est tangente au cercle, perpendiculaire à la force.

  > **3. Démarche.** $m\,\vec a = \vec F$.

  Selon $\vec t$ : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$ (uniforme). Selon $\vec n$ : $\dfrac{v^2}{r} = \dfrac{G\,M_T}{r^2}$, donc $v = \sqrt{\dfrac{G\,M_T}{r}}$.

  > **4. Démarche.** Calcul, puis $T = \dfrac{2\pi r}{v}$.

  $v \approx 7,6$ km·s⁻¹ ; $T \approx 5,7 \times 10^{3}$ s $\approx 95$ min, soit environ $15$ tours par jour.

  > **5. Démarche.** $T^2 = \dfrac{4\pi^2 r^2}{v^2} = \dfrac{4\pi^2 r^3}{G\,M_T}$.

  C’est la troisième loi de Kepler.

  > **6. Démarche.** Hubble : $\dfrac{(5\,719)^2}{(6,91 \times 10^{6})^3}$ ; ISS : $\dfrac{(5\,520)^2}{(6,77 \times 10^{6})^3}$.

  On trouve $9,9 \times 10^{-14}$ et $9,8 \times 10^{-14}$ s²·m⁻³ : égaux aux arrondis près, et voisins de $\dfrac{4\pi^2}{G\,M_T} \approx 9,9 \times 10^{-14}$ s²·m⁻³. C’est cohérent.

  **À retenir.** Pour tous les satellites d’un même astre, $\dfrac{T^2}{r^3}$ a la même valeur, $\dfrac{4\pi^2}{G\,M}$.
---
