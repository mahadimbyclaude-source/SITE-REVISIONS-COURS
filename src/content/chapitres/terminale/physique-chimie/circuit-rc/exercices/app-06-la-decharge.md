---
titre: La décharge d’un condensateur
type: application
notion: Décharge
difficulte: Moyen
ordre: 6

enonce: |
  Un condensateur de $1\,000$ µF, chargé sous $9,0$ V, se décharge à $t = 0$ dans un conducteur ohmique de $2,2$ kΩ. On admet que $u_C(t) = E\,\mathrm{e}^{-\frac{t}{\tau}}$.

  1. Calculer $\tau$.
  2. Calculer la tension au bout de $5,0$ s.
  3. Au bout de combien de temps la tension a-t-elle diminué de moitié ?
  4. Quelle fraction de $E$ reste-t-il à $t = \tau$ ?

indices:
  - |
    $\mathrm{e}^{-\frac{t}{\tau}} = \dfrac12 \iff t = \tau \ln 2$.
  - |
    $\mathrm{e}^{-1} \approx 0,37$.

correction: |
  > **1. Démarche.** $\tau = 2,2 \times 10^{3} \times 1\,000 \times 10^{-6}$.

  $\tau = 2,2$ s.

  > **2. Démarche.** $u_C = 9,0\,\mathrm{e}^{-\frac{5,0}{2,2}}$.

  $u_C \approx 0,93$ V.

  > **3. Démarche.** $t = \tau \ln 2$.

  $t \approx 1,5$ s.

  > **4. Démarche.** $\mathrm{e}^{-1}$.

  Environ $37$ %.

  **À retenir.** Lors d’une décharge, la tension décroît exponentiellement ; à $t = \tau$, il reste $37$ % de la tension initiale.
---
