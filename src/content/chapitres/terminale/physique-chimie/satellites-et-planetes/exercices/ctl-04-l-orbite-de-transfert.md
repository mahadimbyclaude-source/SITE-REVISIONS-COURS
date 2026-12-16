---
titre: L’orbite de transfert
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - satellites-et-planetes
ordre: 4

enonce: |
  Pour placer un satellite sur l’orbite géostationnaire (rayon $r_2 = 4,216 \times 10^{7}$ m), on le lance d’abord sur une orbite circulaire basse de rayon $r_1 = 6,67 \times 10^{6}$ m. Un premier allumage du moteur le place sur une **orbite de transfert** elliptique, dont le périgée est sur l’orbite basse et l’apogée sur l’orbite géostationnaire. Un second allumage, à l’apogée, le place sur l’orbite géostationnaire. Données : $G\,M_T = 3,98 \times 10^{14}$ m³·s⁻².

  **Partie A. Les orbites circulaires**

  1. Calculer la vitesse du satellite sur l’orbite basse et sur l’orbite géostationnaire.

  **Partie B. L’orbite de transfert**

  2. Exprimer le demi-grand axe $a$ de l’orbite de transfert en fonction de $r_1$ et $r_2$. Le calculer.
  3. En utilisant la troisième loi de Kepler (valable pour les ellipses), calculer la période de l’orbite de transfert, puis la durée du trajet du périgée à l’apogée.
  4. Au périgée et à l’apogée, la vitesse est perpendiculaire au rayon. Pendant une durée très courte $\Delta t$, le segment Terre-satellite balaie un triangle d’aire $\tfrac12\,r\,v\,\Delta t$. En déduire, avec la loi des aires, que $r_1\,v_P = r_2\,v_A$.
  5. La vitesse au périgée vaut $v_P = 10,15$ km·s⁻¹. Calculer la vitesse à l’apogée.

  **Partie C. Les manœuvres**

  6. De combien faut-il augmenter la vitesse au premier allumage ? Au second ?
  7. Pourquoi faut-il un second allumage ? Que se passerait-il sans lui ?

indices:
  - |
    Le grand axe de l’ellipse va du périgée à l’apogée : $2a = r_1 + r_2$.
  - |
    $\dfrac{T^2}{a^3} = \dfrac{4\pi^2}{G\,M_T}$.

correction: |
  > **1. Démarche.** $v = \sqrt{\dfrac{G\,M_T}{r}}$.

  Orbite basse : $v_1 \approx 7,73$ km·s⁻¹ ; orbite géostationnaire : $v_2 \approx 3,07$ km·s⁻¹.

  > **2. Démarche.** $a = \dfrac{r_1 + r_2}{2}$.

  $a \approx 2,44 \times 10^{7}$ m.

  > **3. Démarche.** $T = 2\pi\sqrt{\dfrac{a^3}{G\,M_T}}$.

  $T \approx 3,80 \times 10^{4}$ s ; le trajet du périgée à l’apogée dure une demi-période, $1,90 \times 10^{4}$ s, soit environ $5,3$ h.

  > **4. Démarche.** Aires égales pendant la même durée $\Delta t$.

  $\tfrac12\,r_1\,v_P\,\Delta t = \tfrac12\,r_2\,v_A\,\Delta t$, d’où $r_1\,v_P = r_2\,v_A$.

  > **5. Démarche.** $v_A = v_P\,\dfrac{r_1}{r_2}$.

  $v_A = 10,15 \times \dfrac{6,67}{42,16} \approx 1,61$ km·s⁻¹.

  > **6. Démarche.** Écarts de vitesse.

  Premier allumage : $10,15 - 7,73 \approx 2,4$ km·s⁻¹. Second : $3,07 - 1,61 \approx 1,5$ km·s⁻¹.

  > **7. Démarche.** À l’apogée, la vitesse est trop faible pour une orbite circulaire de rayon $r_2$.

  Sans le second allumage, le satellite resterait sur l’orbite de transfert et redescendrait vers le périgée. Le second allumage « circularise » l’orbite.

  **À retenir.** Les lois de Kepler s’appliquent aux orbites elliptiques : la troisième donne la durée d’un transfert, la deuxième relie les vitesses au périgée et à l’apogée.
---
