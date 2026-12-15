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

  $z_{A'} = \omega + \mathrm{i}(z_A - \omega) = 1 + \mathrm{i} + \mathrm{i} \times 2 = 1 + 3\mathrm{i}$.

  > **2. Démarche.** On applique l’écriture complexe de l’homothétie.

  $z_{C'} = \omega + 3(z_C - \omega) = 1 + \mathrm{i} + 3(1 - \mathrm{i}) = 4 - 2\mathrm{i}$.

  > **3. Démarche.** Rotation de centre $O$ : on multiplie par $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$. Pour la nature du triangle, on utilise la définition de la rotation.

  $z_{B'} = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} = 2\left(\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}\right) = 1 + \mathrm{i}\sqrt{3}$.

  Par définition de la rotation, $OB' = OB$ et $\left(\overrightarrow{OB}, \overrightarrow{OB'}\right) = \dfrac{\pi}{3}$ : le triangle $OBB'$ est isocèle en $O$ avec un angle principal de $\dfrac{\pi}{3}$, il est donc équilatéral. Vérification : $BB' = \left|-1 + \mathrm{i}\sqrt{3}\right| = 2 = OB$.

  > **4. Démarche.** Cette fois, on connaît l’image et on cherche le point de départ.

  $0 - \omega = \mathrm{i}(z_D - \omega) \iff z_D - \omega = \dfrac{-\omega}{\mathrm{i}} = \mathrm{i}\omega$ (car $\dfrac{1}{\mathrm{i}} = -\mathrm{i}$). Donc $z_D = \omega + \mathrm{i}\omega = (1 + \mathrm{i})^2 = 2\mathrm{i}$.

  Vérification : $\omega + \mathrm{i}(2\mathrm{i} - \omega) = 1 + \mathrm{i} + \mathrm{i}(-1 + \mathrm{i}) = 1 + \mathrm{i} - \mathrm{i} - 1 = 0$.

  Conclusion : $z_{A'} = 1 + 3\mathrm{i}$, $z_{C'} = 4 - 2\mathrm{i}$, $z_{B'} = 1 + \mathrm{i}\sqrt{3}$ (triangle $OBB'$ équilatéral) et $z_D = 2\mathrm{i}$.

  **À retenir.** L’écriture complexe d’une rotation ou d’une homothétie se lit « à partir du centre » : on calcule $z - \omega$, on le multiplie par $\mathrm{e}^{\mathrm{i}\theta}$ ou par $k$, puis on rajoute $\omega$.
---
