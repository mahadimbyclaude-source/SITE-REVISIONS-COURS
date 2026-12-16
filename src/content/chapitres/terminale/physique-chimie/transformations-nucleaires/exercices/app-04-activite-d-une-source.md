---
titre: L’activité d’une source
type: application
notion: Activité
difficulte: Moyen
ordre: 4

enonce: |
  Une source de cobalt 60, utilisée en radiothérapie industrielle, contient $1,0$ µg de cobalt 60 ($M = 60$ g·mol⁻¹). Demi-vie : $5,27$ ans ; $1$ an $= 3,156 \times 10^{7}$ s ; $N_A = 6,02 \times 10^{23}$ mol⁻¹.

  1. Calculer le nombre de noyaux de cobalt 60.
  2. Calculer la constante radioactive en s⁻¹.
  3. En déduire l’activité de la source.
  4. Quelle sera son activité dans $10$ ans ? Au bout de combien de temps faut-il la remplacer, si elle n’est plus utilisable en dessous du quart de son activité initiale ?

indices:
  - |
    $N = \dfrac{m}{M}\,N_A$, avec $m$ en g.
  - |
    $A = \lambda N$, avec $\lambda$ en s⁻¹ pour obtenir des becquerels.

correction: |
  > **1. Démarche.** $N = \dfrac{m}{M}\,N_A$.

  $N = \dfrac{1,0 \times 10^{-6}}{60} \times 6,02 \times 10^{23} \approx 1,0 \times 10^{16}$ noyaux.

  > **2. Démarche.** $\lambda = \dfrac{\ln 2}{t_{\frac{1}{2}}}$, avec $t_{\frac{1}{2}}$ en secondes.

  $\lambda = \dfrac{0,693}{5,27 \times 3,156 \times 10^{7}} \approx 4,2 \times 10^{-9}$ s⁻¹.

  > **3. Démarche.** $A = \lambda N$.

  $A \approx 4,2 \times 10^{-9} \times 1,0 \times 10^{16} \approx 4,2 \times 10^{7}$ Bq.

  > **4. Démarche.** $A = A_0 \times 2^{-\frac{t}{t_{\frac{1}{2}}}}$.

  Dans $10$ ans : $A \approx 4,2 \times 10^{7} \times 2^{-\frac{10}{5,27}} \approx 1,1 \times 10^{7}$ Bq. Le quart de l’activité est atteint au bout de deux demi-vies, soit environ $10,5$ ans.

  **À retenir.** $A = \lambda N$ : une masse infime d’un nucléide radioactif peut avoir une activité considérable.
---
