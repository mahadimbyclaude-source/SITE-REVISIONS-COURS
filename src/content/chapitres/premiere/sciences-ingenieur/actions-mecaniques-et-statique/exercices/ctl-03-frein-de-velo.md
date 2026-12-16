---
titre: Le frein de vélo
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - actions-mecaniques-et-statique
  - mouvements-et-cinematique
ordre: 3

enonce: |
  Un frein de vélo à patins comporte trois éléments.

  - Le **levier** au guidon, articulé en $O$ : la main appuie à $6,0$ cm de $O$, perpendiculairement au levier, avec une force de $60$ N ; le câble est accroché à $2,0$ cm de $O$, perpendiculairement au levier.
  - L’**étrier**, qui transforme la tension $T_c$ du câble en une force $N = 1,5\,T_c$ avec laquelle chacun des deux patins presse la jante, perpendiculairement à celle-ci.
  - La **jante**, de rayon $0,30$ m ; le coefficient de frottement entre les patins et la jante vaut $f = 0,50$.

  **Partie A. Du levier aux patins**

  1. On isole le levier. Calculer la tension du câble.
  2. En déduire la force avec laquelle chaque patin presse la jante.
  3. La roue tourne : les patins glissent sur la jante. Calculer la force de frottement exercée par chaque patin sur la jante.

  **Partie B. Le couple de freinage**

  4. Les deux forces de frottement sont tangentes à la jante. Calculer leur moment total par rapport à l’axe de la roue, appelé couple de freinage.
  5. On admet que ce couple est compensé par l’action du sol sur le pneu, tangente à la roue de rayon $0,35$ m. Calculer cette force.

  **Partie C. La distance de freinage**

  6. On admet que le vélo (cycliste compris, $90$ kg) décélère alors de $a = \dfrac{F_\text{sol}}{m}$. Calculer cette décélération.
  7. Calculer la distance de freinage depuis $30$ km/h.
  8. Sous la pluie, le coefficient de frottement patin-jante tombe à $0,20$. Que devient la distance de freinage ?

indices:
  - |
    Levier : moments en $O$, $T_c \times 2,0 = 60 \times 6,0$. Frottement avec glissement : $T = f\,N$.
  - |
    Couple de freinage : $2 \times T \times 0,30$. Distance de freinage : $\dfrac{v_0^2}{2\,a}$. Toutes les forces sont proportionnelles à $f$.

correction: |
  > **1. Démarche.** Moments en $O$ : l’action de l’articulation disparaît.

  $T_c \times 2,0 = 60 \times 6,0$, donc $T_c = 180$ N.

  > **2. Démarche.** On applique la relation de l’étrier.

  $N = 1,5 \times 180 = 270$ N par patin.

  > **3. Démarche.** Glissement : loi de Coulomb $T = f\,N$.

  $T = 0,50 \times 270 = 135$ N par patin.

  > **4. Démarche.** Deux forces tangentes à la jante, de bras de levier $0,30$ m, qui tendent toutes les deux à freiner la roue.

  $C = 2 \times 135 \times 0,30 = 81$ N·m.

  > **5. Démarche.** Moment de la force du sol par rapport à l’axe : $F_\text{sol} \times 0,35 = C$.

  $F_\text{sol} = \dfrac{81}{0,35} \approx 231$ N.

  > **6. Démarche.** On applique la relation donnée.

  $a = \dfrac{231}{90} \approx 2,6$ m·s⁻².

  > **7. Démarche.** $v_0 = \dfrac{30}{3,6} \approx 8,33$ m·s⁻¹, puis $d = \dfrac{v_0^2}{2\,a}$.

  $d = \dfrac{8,33^2}{2 \times 2,57} \approx 13,5$ m.

  > **8. Démarche.** Le frottement, le couple, la force du sol et la décélération sont proportionnels à $f$ ; la distance de freinage est inversement proportionnelle à $a$.

  $f$ est divisé par $2,5$, donc $a$ aussi, et la distance de freinage est multipliée par $2,5$ : environ $34$ m. D’où la prudence sous la pluie.

  **À retenir.** Une chaîne de leviers multiplie l’effort de la main ; le frottement $T = f\,N$ transforme la force de serrage en couple de freinage. Toutes ces forces sont proportionnelles au coefficient de frottement.
---
