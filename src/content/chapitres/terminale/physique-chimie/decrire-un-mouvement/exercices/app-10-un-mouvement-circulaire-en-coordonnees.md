---
titre: Un mouvement circulaire en coordonnées
type: application
notion: Mouvement circulaire
difficulte: Moyen
ordre: 10

enonce: |
  Un point $M$ a pour coordonnées $x(t) = 4,0\cos(\pi t)$ et $y(t) = 4,0\sin(\pi t)$ (en mètres, $t$ en secondes).

  1. Montrer que la trajectoire est un cercle dont on précisera le centre et le rayon.
  2. Calculer les coordonnées du vecteur vitesse et montrer que sa norme est constante. La calculer.
  3. Calculer les coordonnées du vecteur accélération. Montrer que $\vec a = -\pi^2\,\overrightarrow{OM}$. Interpréter.
  4. Vérifier que $a = \dfrac{v^2}{R}$ et calculer la période du mouvement.

indices:
  - |
    $\cos^2 + \sin^2 = 1$.
  - |
    $(\cos u(t))' = -u'(t)\sin u(t)$.

correction: |
  > **1. Démarche.** $x^2 + y^2$.

  $x^2 + y^2 = 16$ : cercle de centre $O$ et de rayon $R = 4,0$ m.

  > **2. Démarche.** On dérive.

  $v_x = -4,0\pi\sin(\pi t)$ et $v_y = 4,0\pi\cos(\pi t)$, donc $v = 4,0\pi \approx 12,6$ m·s⁻¹, constante : le mouvement est uniforme.

  > **3. Démarche.** On dérive encore.

  $a_x = -4,0\pi^2\cos(\pi t) = -\pi^2 x$ et $a_y = -\pi^2 y$ : $\vec a = -\pi^2\,\overrightarrow{OM}$. L’accélération est dirigée de $M$ vers $O$ : elle est centripète.

  > **4. Démarche.** $a = \pi^2 \times 4,0$ et $\dfrac{v^2}{R} = \dfrac{16\pi^2}{4,0}$.

  Les deux valent $4,0\pi^2 \approx 39$ m·s⁻². Période : $T = \dfrac{2\pi R}{v} = \dfrac{2\pi \times 4,0}{4,0\pi} = 2,0$ s.

  **À retenir.** Le mouvement circulaire uniforme a une vitesse de norme constante et une accélération centripète de valeur $\dfrac{v^2}{R}$.
---
