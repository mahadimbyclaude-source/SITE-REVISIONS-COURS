---
titre: La méthode de la dérivée
type: application
notion: Suivi pH-métrique
difficulte: Moyen
ordre: 3

enonce: |
  Lors du titrage d’un vinaigre dilué par la soude, on relève, près de l’équivalence :

  | $V$ (mL) | $11,0$ | $11,5$ | $11,8$ | $12,0$ | $12,2$ | $12,5$ | $13,0$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | pH | $5,80$ | $6,12$ | $6,53$ | $8,75$ | $10,95$ | $11,35$ | $11,64$ |

  1. Calculer le taux de variation $\dfrac{\Delta\,\mathrm{pH}}{\Delta V}$ sur chaque intervalle.
  2. En déduire le volume équivalent.
  3. Quel est l’intérêt de cette méthode par rapport à celle des tangentes ?

indices:
  - |
    Sur l’intervalle $[11,0 \,;\, 11,5]$ : $\dfrac{6,12 - 5,80}{0,5}$.
  - |
    L’équivalence correspond au maximum de la dérivée.

correction: |
  > **1. Démarche.** $\dfrac{\Delta\,\mathrm{pH}}{\Delta V}$ pour chaque intervalle.

  | Intervalle (mL) | $[11,0 ; 11,5]$ | $[11,5 ; 11,8]$ | $[11,8 ; 12,0]$ | $[12,0 ; 12,2]$ | $[12,2 ; 12,5]$ | $[12,5 ; 13,0]$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $\dfrac{\Delta\,\mathrm{pH}}{\Delta V}$ (mL⁻¹) | $0,64$ | $1,4$ | $11,1$ | $11,0$ | $1,3$ | $0,58$ |

  > **2. Démarche.** On repère le maximum.

  Le taux de variation est maximal sur les deux intervalles qui entourent $12,0$ mL : $V_E \approx 12,0$ mL.

  > **3. Démarche.** On compare.

  La méthode de la dérivée est automatique (un tableur ou le logiciel d’acquisition la calcule) et ne dépend pas du tracé, à la main, de tangentes plus ou moins bien placées.

  **À retenir.** L’équivalence d’un titrage pH-métrique correspond au maximum de $\dfrac{\mathrm{d}\,\mathrm{pH}}{\mathrm{d}V}$.
---
