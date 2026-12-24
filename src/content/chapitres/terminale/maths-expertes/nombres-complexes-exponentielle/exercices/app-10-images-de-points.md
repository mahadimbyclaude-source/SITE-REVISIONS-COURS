---
titre: Images de points par une rotation ou une homothétie
type: application
notion: Transformations du plan
difficulte: Moyen
ordre: 10

enonce: |
  On note $\Omega$ le point d’affixe $1 + \mathrm{i}$.

  1. Déterminer l’affixe de l’image $A'$ du point $A(3 + \mathrm{i})$ par la rotation de centre $\Omega$ et d’angle $\dfrac{\pi}{2}$.
  2. Déterminer l’affixe de l’image $C'$ du point $C(2)$ par l’homothétie de centre $\Omega$ et de rapport $3$.
  3. Déterminer l’affixe de l’image $B'$ du point $B(2)$ par la rotation de centre $O$ et d’angle $\dfrac{\pi}{3}$. Quelle est la nature du triangle $OBB'$ ?
  4. Déterminer l’affixe du point $D$ dont l’image par la rotation de centre $\Omega$ et d’angle $\dfrac{\pi}{2}$ est le point $O$.

indices:
  - |
    Rotation de centre $\Omega(\omega)$ et d’angle $\theta$ : $z' - \omega = \mathrm{e}^{\mathrm{i}\theta}(z - \omega)$. Homothétie de centre $\Omega$ et de rapport $k$ : $z' - \omega = k(z - \omega)$.
  - |
    Pour la question 4, l’inconnue est $z_D$ : écris $0 - \omega = \mathrm{i}(z_D - \omega)$ et isole $z_D$ en divisant par $\mathrm{i}$.

correction: |
  > **1. Démarche.** On applique l’écriture complexe de la rotation avec $\mathrm{e}^{\mathrm{i}\frac{\pi}{2}} = \mathrm{i}$.

  L’écriture complexe de la rotation est $z' - \omega = \mathrm{i}(z - \omega)$, avec $\omega = 1 + \mathrm{i}$. On a $z_A - \omega = 3 + \mathrm{i} - 1 - \mathrm{i} = 2$ :

  $$
  \begin{aligned}
  z_{A'} &= \omega + \mathrm{i}(z_A - \omega) \\
  &= 1 + \mathrm{i} + 2\mathrm{i} \\
  &= 1 + 3\mathrm{i}.
  \end{aligned}
  $$

  > **2. Démarche.** On applique l’écriture complexe de l’homothétie.

  L’écriture complexe de l’homothétie est $z' - \omega = 3(z - \omega)$. On a $z_C - \omega = 2 - 1 - \mathrm{i} = 1 - \mathrm{i}$ :

  $$
  \begin{aligned}
  z_{C'} &= \omega + 3(z_C - \omega) \\
  &= 1 + \mathrm{i} + 3 - 3\mathrm{i} \\
  &= 4 - 2\mathrm{i}.
  \end{aligned}
  $$

  > **3. Démarche.** Rotation de centre $O$ : on multiplie par $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$. Pour la nature du triangle, on utilise la définition de la rotation.

  **Étape 1 : affixe de $B'$.** Pour une rotation de centre $O$, on multiplie par $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ :

  $$
  \begin{aligned}
  z_{B'} &= 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} \\
  &= 2\left(\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}\right) \\
  &= 1 + \mathrm{i}\sqrt{3}.
  \end{aligned}
  $$

  **Étape 2 : triangle.** Par définition de la rotation, $OB' = OB$ et $\left(\overrightarrow{OB}, \overrightarrow{OB'}\right) = \dfrac{\pi}{3}\;[2\pi]$. Le triangle $OBB'$ est isocèle en $O$, avec un angle de $\dfrac{\pi}{3}$ en $O$. Les deux autres angles sont égaux, et leur somme est $\pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$ : chacun mesure $\dfrac{\pi}{3}$.

  **Conclusion.** Le triangle $OBB'$ est équilatéral.

  *Vérification :* $BB' = \left|-1 + \mathrm{i}\sqrt{3}\right| = \sqrt{1 + 3} = 2 = OB$.

  > **4. Démarche.** Cette fois, on connaît l’image et on cherche le point de départ.

  **Étape 1 : équation.** L’image de $D$ est $O$, d’affixe $0$ : $0 - \omega = \mathrm{i}(z_D - \omega)$.

  **Étape 2 : résolution.** Comme $\dfrac{1}{\mathrm{i}} = -\mathrm{i}$ :

  $$
  \begin{aligned}
  z_D - \omega &= \frac{-\omega}{\mathrm{i}} = \mathrm{i}\omega \\
  z_D &= \omega + \mathrm{i}\omega = \omega(1 + \mathrm{i}) \\
  z_D &= (1 + \mathrm{i})^2 = 2\mathrm{i}
  \end{aligned}
  $$

  **Conclusion.** $z_D = 2\mathrm{i}$.

  *Vérification :* $\omega + \mathrm{i}(2\mathrm{i} - \omega) = 1 + \mathrm{i} + \mathrm{i}(-1 + \mathrm{i}) = 1 + \mathrm{i} - \mathrm{i} - 1 = 0$.

  **À retenir.** L’écriture complexe d’une rotation ou d’une homothétie se lit « à partir du centre » : on calcule $z - \omega$, on le multiplie par $\mathrm{e}^{\mathrm{i}\theta}$ ou par $k$, puis on rajoute $\omega$.
---
