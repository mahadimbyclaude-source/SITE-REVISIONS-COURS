---
titre: Exploiter une chronophotographie
type: application
notion: Chronophotographie
difficulte: Moyen
ordre: 2

enonce: |
  Un palet glisse en ligne droite sur une table inclinée. On repère ses positions toutes les $\tau = 40$ ms :

  | Position | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $x$ (cm) | $0$ | $1,2$ | $2,6$ | $4,2$ | $6,0$ | $8,0$ |

  1. Le mouvement est-il uniforme ? Justifier sans calcul de vitesse.
  2. Calculer les vitesses $v_1$, $v_2$, $v_3$ et $v_4$.
  3. Calculer l’accélération. Le mouvement est-il uniformément accéléré ?
  4. Vérifier que les écarts entre positions successives augmentent de $a\,\tau^2$ à chaque intervalle.

indices:
  - |
    $v_i = \dfrac{x_{i+1} - x_{i-1}}{2\tau}$.
  - |
    $a \approx \dfrac{v_{i+1} - v_i}{\tau}$.

correction: |
  > **1. Démarche.** Écarts successifs : $1,2$ ; $1,4$ ; $1,6$ ; $1,8$ ; $2,0$ cm.

  Les distances parcourues pendant des durées égales augmentent : le mouvement est accéléré, pas uniforme.

  > **2. Démarche.** $2\tau = 0,080$ s.

  $v_1 = \dfrac{2,6}{0,080} = 32,5$ cm·s⁻¹ ; $v_2 = \dfrac{3,0}{0,080} = 37,5$ cm·s⁻¹ ; $v_3 = \dfrac{3,4}{0,080} = 42,5$ cm·s⁻¹ ; $v_4 = \dfrac{3,8}{0,080} = 47,5$ cm·s⁻¹.

  > **3. Démarche.** La vitesse augmente de $5,0$ cm·s⁻¹ toutes les $40$ ms.

  $a = \dfrac{5,0}{0,040} = 125$ cm·s⁻² $= 1,25$ m·s⁻², constante : le mouvement est rectiligne uniformément accéléré.

  > **4. Démarche.** $a\,\tau^2 = 1,25 \times 0,040^2$.

  $a\,\tau^2 = 2,0 \times 10^{-3}$ m $= 0,20$ cm : c’est bien l’augmentation des écarts.

  **À retenir.** Sur une chronophotographie, la vitesse en un point se calcule avec les positions qui l’encadrent ; un mouvement uniformément accéléré a des écarts qui croissent régulièrement.
---
