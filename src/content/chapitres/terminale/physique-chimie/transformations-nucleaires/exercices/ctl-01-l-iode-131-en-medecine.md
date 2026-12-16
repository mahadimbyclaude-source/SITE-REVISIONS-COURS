---
titre: L’iode 131 en médecine
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - transformations-nucleaires
ordre: 1

enonce: |
  Pour traiter une hyperactivité de la thyroïde, on fait avaler à un patient une gélule d’iodure de sodium contenant de l’iode 131, d’activité $A_0 = 4,0 \times 10^{9}$ Bq. L’iode 131 est émetteur $\beta^-$, de demi-vie $8,0$ jours. Données : $\mathrm{Te}$ ($Z = 52$), $\mathrm{I}$ ($53$), $\mathrm{Xe}$ ($54$) ; $N_A = 6,02 \times 10^{23}$ mol⁻¹.

  **Partie A. La désintégration**

  1. Écrire l’équation de désintégration de l’iode 131 (${}^{131}_{\ 53}\mathrm{I}$).
  2. Le noyau fils est formé dans un état excité. Que se passe-t-il ensuite ?

  **Partie B. La gélule**

  3. Calculer la constante radioactive en s⁻¹, puis le nombre de noyaux d’iode 131 dans la gélule.
  4. En déduire la masse d’iode 131 ($M = 131$ g·mol⁻¹). Commenter.

  **Partie C. Après le traitement**

  5. Calculer l’activité au bout de $7$ jours (on néglige l’élimination naturelle).
  6. Le patient peut reprendre une vie normale quand l’activité est inférieure à $1,0 \times 10^{6}$ Bq. Combien de temps faut-il attendre ? En réalité, ce délai est beaucoup plus court : pourquoi ?

indices:
  - |
    $N_0 = \dfrac{A_0}{\lambda}$ ; $m = \dfrac{N_0}{N_A}\,M$.
  - |
    $t = \dfrac{1}{\lambda}\ln\dfrac{A_0}{A}$.

correction: |
  > **1. Démarche.** $\beta^-$ : $Z$ augmente de $1$.

  ${}^{131}_{\ 53}\mathrm{I} \longrightarrow {}^{131}_{\ 54}\mathrm{Xe} + {}^{\ 0}_{-1}\mathrm{e}$.

  > **2. Démarche.** Désexcitation.

  Il se désexcite en émettant un rayonnement $\gamma$ (photon très énergétique).

  > **3. Démarche.** $\lambda = \dfrac{\ln 2}{8,0 \times 86\,400}$, puis $N_0 = \dfrac{A_0}{\lambda}$.

  $\lambda \approx 1,0 \times 10^{-6}$ s⁻¹ et $N_0 \approx 4,0 \times 10^{15}$ noyaux.

  > **4. Démarche.** $m = \dfrac{N_0}{N_A}\,M$.

  $m \approx \dfrac{4,0 \times 10^{15}}{6,02 \times 10^{23}} \times 131 \approx 8,7 \times 10^{-7}$ g, moins d’un microgramme ! Une masse infime suffit pour une très grande activité.

  > **5. Démarche.** $A = A_0 \times 2^{-\frac{7}{8}}$.

  $A \approx 4,0 \times 10^{9} \times 0,55 \approx 2,2 \times 10^{9}$ Bq.

  > **6. Démarche.** $t = \dfrac{t_{\frac{1}{2}}}{\ln 2}\ln\dfrac{4,0 \times 10^{9}}{1,0 \times 10^{6}}$.

  $t \approx \dfrac{8,0}{0,693} \times \ln 4\,000 \approx 96$ jours. En réalité, une grande partie de l’iode, non fixée par la thyroïde, est éliminée par les urines en quelques jours : l’activité diminue beaucoup plus vite que par la seule désintégration.

  **À retenir.** $A = \lambda N$ et $A(t) = A_0\,\mathrm{e}^{-\lambda t}$ : la décroissance radioactive est indépendante de tout le reste, mais l’organisme peut aussi éliminer le nucléide.
---
