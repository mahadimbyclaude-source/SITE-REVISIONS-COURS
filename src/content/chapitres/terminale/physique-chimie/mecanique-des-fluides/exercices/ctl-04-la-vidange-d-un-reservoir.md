---
titre: La vidange d’un réservoir
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - mecanique-des-fluides
  - Équations différentielles (maths)
ordre: 4

enonce: |
  Un réservoir cylindrique vertical, de section $S = 0,50$ m², contient de l’eau sur une hauteur initiale $H = 1,0$ m. On ouvre à $t = 0$ un orifice de section $s = 2,0$ cm² au fond. On note $h(t)$ la hauteur d’eau. On admet la formule de Torricelli à chaque instant ; $g = 9,81$ N·kg⁻¹.

  **Partie A. Les premiers instants**

  1. Calculer la vitesse de sortie et le débit à $t = 0$.
  2. Si ce débit restait constant, combien de temps durerait la vidange ?

  **Partie B. Le modèle**

  3. Pendant $\mathrm{d}t$, le volume qui sort par l’orifice est égal à la diminution du volume du réservoir. Montrer que $\dfrac{\mathrm{d}h}{\mathrm{d}t} = -\dfrac{s}{S}\sqrt{2\,g\,h}$.
  4. On pose $u(t) = \sqrt{h(t)}$. Montrer que $\dfrac{\mathrm{d}u}{\mathrm{d}t} = -\dfrac{s}{S}\sqrt{\dfrac g2}$, constante.
  5. En déduire $h(t)$, puis la durée totale de vidange $T = \dfrac{S}{s}\sqrt{\dfrac{2H}{g}}$. La calculer et la comparer au résultat de la question 2.
  6. Combien de temps faut-il pour que la hauteur soit divisée par $2$ ? Commenter.

  **Partie C. Discussion**

  7. Pourquoi a-t-on pu utiliser la formule de Torricelli, établie pour un écoulement permanent, alors que la hauteur varie ?

indices:
  - |
    $S\,\mathrm{d}h = -s\,v\,\mathrm{d}t$ avec $v = \sqrt{2\,g\,h}$.
  - |
    $\dfrac{\mathrm{d}u}{\mathrm{d}t} = \dfrac{1}{2\sqrt h}\,\dfrac{\mathrm{d}h}{\mathrm{d}t}$.

correction: |
  > **1. Démarche.** $v_0 = \sqrt{2\,g\,H}$ ; $Q_0 = s\,v_0$.

  $v_0 \approx 4,4$ m·s⁻¹ ; $Q_0 \approx 2,0 \times 10^{-4} \times 4,43 \approx 8,9 \times 10^{-4}$ m³·s⁻¹.

  > **2. Démarche.** $\Delta t = \dfrac{S\,H}{Q_0}$.

  $\Delta t = \dfrac{0,50}{8,86 \times 10^{-4}} \approx 5,6 \times 10^{2}$ s.

  > **3. Démarche.** Bilan de volume.

  $S\,\mathrm{d}h = -s\,\sqrt{2\,g\,h}\,\mathrm{d}t$, d’où la relation.

  > **4. Démarche.** Dérivée d’une composée.

  $\dfrac{\mathrm{d}u}{\mathrm{d}t} = \dfrac{1}{2\sqrt h} \times \left(-\dfrac{s}{S}\sqrt{2\,g}\,\sqrt h\right) = -\dfrac{s}{S}\,\dfrac{\sqrt{2\,g}}{2} = -\dfrac{s}{S}\sqrt{\dfrac g2}$.

  > **5. Démarche.** $u$ est affine : $u(t) = \sqrt H - \dfrac{s}{S}\sqrt{\dfrac g2}\,t$.

  $h(t) = \left(\sqrt H - \dfrac{s}{S}\sqrt{\dfrac g2}\,t\right)^2$ ; $h = 0$ pour $T = \dfrac{\sqrt H}{\dfrac{s}{S}\sqrt{\frac{g}{2}}} = \dfrac{S}{s}\sqrt{\dfrac{2H}{g}}$. $T = 2\,500 \times 0,452 \approx 1,1 \times 10^{3}$ s, soit environ $19$ min : exactement le double de l’estimation à débit constant, car le débit diminue au cours de la vidange.

  > **6. Démarche.** $\sqrt{0,5} = \sqrt 1 - \dfrac{s}{S}\sqrt{\dfrac g2}\,t$.

  $t = \dfrac{1 - 0,707}{4 \times 10^{-4} \times 2,21} \approx 3,3 \times 10^{2}$ s : moins d’un tiers de la durée totale pour vider la moitié. La seconde moitié s’écoule plus lentement, sous une hauteur plus faible.

  > **7. Démarche.** Vitesse de la surface.

  La surface descend très lentement (sa vitesse est $\dfrac{s}{S} = 4 \times 10^{-4}$ fois celle du jet) : à chaque instant, l’écoulement est presque permanent (régime quasi stationnaire).

  **À retenir.** La formule de Torricelli et un bilan de volume conduisent à une équation différentielle ; le débit diminuant, la vidange dure deux fois plus longtemps qu’à débit constant.
---
