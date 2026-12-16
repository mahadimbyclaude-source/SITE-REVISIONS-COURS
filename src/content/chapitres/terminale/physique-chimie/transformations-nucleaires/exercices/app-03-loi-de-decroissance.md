---
titre: La loi de décroissance
type: application
notion: Décroissance radioactive
difficulte: Facile
ordre: 3

enonce: |
  L’iode 131 a une demi-vie de $8,0$ jours. Un échantillon contient $N_0 = 4,0 \times 10^{15}$ noyaux d’iode 131.

  1. Combien de noyaux reste-t-il au bout de $8,0$ jours ? $16$ jours ? $24$ jours ?
  2. Calculer la constante radioactive $\lambda$ en jour⁻¹, puis écrire $N(t)$.
  3. Combien de noyaux reste-t-il au bout de $10$ jours ?
  4. Au bout de combien de temps reste-t-il $1$ % des noyaux ?

indices:
  - |
    À chaque demi-vie, le nombre de noyaux est divisé par $2$.
  - |
    $N(t) = N_0\,\mathrm{e}^{-\lambda t}$ ; $\dfrac{N}{N_0} = 0,01$ donne $t = \dfrac{\ln 100}{\lambda}$.

correction: |
  > **1. Démarche.** Divisions par $2$.

  $2,0 \times 10^{15}$ ; $1,0 \times 10^{15}$ ; $5,0 \times 10^{14}$.

  > **2. Démarche.** $\lambda = \dfrac{\ln 2}{t_{\frac{1}{2}}}$.

  $\lambda = \dfrac{0,693}{8,0} \approx 8,7 \times 10^{-2}$ jour⁻¹ et $N(t) = 4,0 \times 10^{15}\,\mathrm{e}^{-0,087\,t}$ ($t$ en jours).

  > **3. Démarche.** On remplace $t = 10$.

  $N(10) \approx 4,0 \times 10^{15} \times \mathrm{e}^{-0,87} \approx 1,7 \times 10^{15}$.

  > **4. Démarche.** $t = \dfrac{\ln 100}{\lambda}$.

  $t \approx \dfrac{4,61}{0,087} \approx 53$ jours (environ $6,6$ demi-vies).

  **À retenir.** $N(t) = N_0\,\mathrm{e}^{-\lambda t}$ avec $\lambda = \dfrac{\ln 2}{t_{\frac{1}{2}}}$ ; au bout de $n$ demi-vies, il reste $\dfrac{N_0}{2^n}$ noyaux.
---
