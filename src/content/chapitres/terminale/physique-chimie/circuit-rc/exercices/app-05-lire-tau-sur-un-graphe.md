---
titre: Mesurer une capacité
type: application
notion: Temps caractéristique
difficulte: Moyen
ordre: 5

enonce: |
  On charge un condensateur de capacité inconnue à travers une résistance $R$, sous une tension $E = 6,0$ V. L’enregistrement montre que $u_C$ atteint $3,8$ V à $t = 22$ ms.

  1. Vérifier que $3,8$ V correspond à $63$ % de $E$. En déduire $\tau$.
  2. La capacité vaut en réalité $4,7$ µF. Calculer $R$.
  3. Quelle autre méthode graphique permet de déterminer $\tau$ ?

indices:
  - |
    $u_C(\tau) = 0,63\,E$.
  - |
    $R = \dfrac{\tau}{C}$.

correction: |
  > **1. Démarche.** $0,63 \times 6,0$.

  $3,8$ V : c’est bien $u_C(\tau)$, donc $\tau = 22$ ms.

  > **2. Démarche.** $R = \dfrac{22 \times 10^{-3}}{4,7 \times 10^{-6}}$.

  $R \approx 4,7 \times 10^{3}$ Ω, soit $4,7$ kΩ.

  > **3. Démarche.** Tangente.

  La tangente à l’origine coupe l’asymptote $u = E$ à $t = \tau$.

  **À retenir.** Pour lire $\tau$ sur une courbe de charge, on cherche la date où $u_C = 0,63\,E$.
---
