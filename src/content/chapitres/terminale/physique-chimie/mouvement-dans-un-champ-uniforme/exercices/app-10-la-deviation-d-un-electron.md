---
titre: La déviation d’un électron
type: application
notion: Champ électrique uniforme
difficulte: Moyen
ordre: 10

enonce: |
  Un électron entre avec une vitesse horizontale $v_0 = 2,0 \times 10^{7}$ m·s⁻¹ entre deux armatures horizontales de longueur $L = 5,0$ cm, où règne un champ électrique vertical vers le bas, $E = 1,0 \times 10^{4}$ V·m⁻¹. On néglige le poids. Données : $e = 1,60 \times 10^{-19}$ C ; $m_e = 9,11 \times 10^{-31}$ kg. Origine au point d’entrée, axe $Ox$ horizontal, axe $Oy$ vers le haut.

  1. Déterminer les coordonnées de l’accélération de l’électron.
  2. Établir les équations horaires $x(t)$ et $y(t)$, puis l’équation de la trajectoire.
  3. Calculer la durée de la traversée, puis la déviation verticale à la sortie.
  4. Calculer l’angle de la vitesse avec l’horizontale à la sortie.

indices:
  - |
    $\vec F = -e\,\vec E$ est vertical vers le haut : $a_y = \dfrac{e\,E}{m_e}$.
  - |
    $\tan\theta = \dfrac{v_y}{v_x}$ à la sortie.

correction: |
  > **1. Démarche.** $\vec a = \dfrac{-e\,\vec E}{m_e}$, avec $\vec E$ vers le bas.

  $a_x = 0$ et $a_y = \dfrac{1,60 \times 10^{-19} \times 1,0 \times 10^{4}}{9,11 \times 10^{-31}} \approx 1,76 \times 10^{15}$ m·s⁻².

  > **2. Démarche.** Primitives avec $\vec v_0 = (v_0\,;0)$.

  $x(t) = v_0\,t$ et $y(t) = \tfrac12\,a_y\,t^2$, d’où $y = \dfrac{a_y}{2\,v_0^2}\,x^2$ : parabole.

  > **3. Démarche.** $t = \dfrac{L}{v_0}$.

  $t = 2,5 \times 10^{-9}$ s ; $y = \tfrac12 \times 1,76 \times 10^{15} \times (2,5 \times 10^{-9})^2 \approx 5,5 \times 10^{-3}$ m, soit $5,5$ mm.

  > **4. Démarche.** $v_y = a_y\,t$.

  $v_y \approx 4,4 \times 10^{6}$ m·s⁻¹ ; $\tan\theta = \dfrac{4,4 \times 10^{6}}{2,0 \times 10^{7}} = 0,22$, soit $\theta \approx 12$°.

  **À retenir.** Une particule chargée entrant perpendiculairement à un champ électrique uniforme décrit une parabole, comme un projectile dans le champ de pesanteur.
---
