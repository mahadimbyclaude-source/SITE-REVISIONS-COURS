---
titre: L’intensité pendant la charge
type: application
notion: Circuit RC
difficulte: Moyen
ordre: 8

enonce: |
  Pendant la charge d’un condensateur ($E = 5,0$ V, $R = 10$ kΩ, $\tau = 1,0$ s), on a $u_C(t) = E\left(1 - \mathrm{e}^{-\frac{t}{\tau}}\right)$.

  1. Montrer que $i(t) = \dfrac{E}{R}\,\mathrm{e}^{-\frac{t}{\tau}}$.
  2. Calculer l’intensité juste après la fermeture de l’interrupteur, puis à $t = \tau$.
  3. L’intensité est-elle continue à $t = 0$ ? Comparer avec $u_C$.
  4. Justifier, sans calcul, la valeur de $i$ juste après la fermeture à l’aide de la loi des mailles.

indices:
  - |
    $i = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$ et $\tau = R\,C$.
  - |
    Juste après la fermeture, $u_C = 0$.

correction: |
  > **1. Démarche.** On dérive.

  $i = C \times \dfrac{E}{\tau}\,\mathrm{e}^{-\frac{t}{\tau}} = \dfrac{C\,E}{R\,C}\,\mathrm{e}^{-\frac{t}{\tau}} = \dfrac{E}{R}\,\mathrm{e}^{-\frac{t}{\tau}}$.

  > **2. Démarche.** $\dfrac{E}{R} = 5,0 \times 10^{-4}$ A.

  $i(0) = 0,50$ mA ; $i(\tau) \approx 0,50 \times 0,37 \approx 0,18$ mA.

  > **3. Démarche.** Avant la fermeture, $i = 0$.

  Non : elle passe brusquement de $0$ à $0,50$ mA. Au contraire, $u_C$ est continue.

  > **4. Démarche.** $E = R\,i + u_C$ avec $u_C = 0$.

  $i = \dfrac{E}{R}$ : au premier instant, le condensateur déchargé se comporte comme un fil.

  **À retenir.** L’intensité du circuit RC décroît exponentiellement pendant la charge ; elle peut être discontinue, contrairement à $u_C$.
---
