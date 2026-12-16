---
titre: L’axe d’une chape
type: application
notion: Cisaillement
difficulte: Moyen
ordre: 6

enonce: |
  Un vérin est relié à son support par une chape (pièce en U) traversée par un axe d’acier de diamètre $10$ mm. Le vérin exerce un effort de $12$ kN, perpendiculaire à l’axe. L’acier a une limite élastique $R_e = 235$ MPa, et sa limite élastique au cisaillement vaut $R_g = 0,5\,R_e$.

  1. Combien de sections de l’axe sont cisaillées ? Quel effort chacune supporte-t-elle ?
  2. Calculer la contrainte de cisaillement.
  3. Calculer le coefficient de sécurité.
  4. On impose un coefficient de sécurité de $3$. Calculer le diamètre minimal de l’axe.

indices:
  - |
    L’axe passe dans les deux branches de la chape : il est cisaillé entre chaque branche et la tige du vérin.
  - |
    $\tau = \dfrac{T}{S}$ avec $T = \dfrac{F}{2}$ ; $s = \dfrac{R_g}{\tau}$.

correction: |
  > **1. Démarche.** On repère les plans de glissement.

  Deux sections sont cisaillées (double cisaillement) ; chacune supporte $T = \dfrac{12\,000}{2} = 6\,000$ N.

  > **2. Démarche.** $\tau = \dfrac{T}{S}$, avec $S = \dfrac{\pi \times 10^2}{4} \approx 78,5$ mm².

  $\tau = \dfrac{6\,000}{78,5} \approx 76$ MPa.

  > **3. Démarche.** $R_g = 117,5$ MPa, puis $s = \dfrac{R_g}{\tau}$.

  $s = \dfrac{117,5}{76} \approx 1,5$.

  > **4. Démarche.** $\tau \leq \dfrac{R_g}{3}$, donc $S \geq \dfrac{3\,T}{R_g}$.

  $S \geq \dfrac{3 \times 6\,000}{117,5} \approx 153$ mm², d’où $d \geq \sqrt{\dfrac{4 \times 153}{\pi}} \approx 14$ mm.

  **À retenir.** Au cisaillement, $\tau = \dfrac{T}{S}$ ; un axe dans une chape travaille en double cisaillement, ce qui divise l’effort par deux.
---
