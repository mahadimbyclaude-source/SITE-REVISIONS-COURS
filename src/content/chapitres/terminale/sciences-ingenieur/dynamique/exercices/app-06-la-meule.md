---
titre: Le démarrage d’une meule
type: application
notion: PFD en rotation
difficulte: Moyen
ordre: 6

enonce: |
  Une meule a un moment d’inertie $J = 0,050$ kg·m². Elle atteint $3\,000$ tr/min en $2,0$ s, avec une accélération angulaire constante. Un frottement exerce un couple résistant constant de $0,50$ N·m.

  1. Calculer la vitesse angulaire finale en rad·s⁻¹, puis l’accélération angulaire.
  2. Calculer le couple que doit fournir le moteur pendant le démarrage.
  3. On coupe le moteur. Calculer la décélération angulaire et la durée de l’arrêt.
  4. Combien de tours la meule fait-elle pendant cet arrêt ?

indices:
  - |
    $\omega = \dfrac{2\pi N}{60}$ et $\alpha = \dfrac{\Delta\omega}{\Delta t}$. PFD : $C_m - C_r = J\,\alpha$.
  - |
    Sans moteur : $-C_r = J\,\alpha$. Angle parcouru : $\theta = \dfrac{\omega_0\,\Delta t}{2}$ (en rad).

correction: |
  > **1. Démarche.** Conversion en rad·s⁻¹, puis $\alpha = \dfrac{\Delta\omega}{\Delta t}$.

  $\omega = \dfrac{2\pi \times 3\,000}{60} \approx 314$ rad·s⁻¹ et $\alpha = \dfrac{314}{2,0} = 157$ rad·s⁻².

  > **2. Démarche.** PFD en rotation : $C_m = J\,\alpha + C_r$.

  $C_m = 0,050 \times 157 + 0,50 \approx 7,85 + 0,50 \approx 8,4$ N·m.

  > **3. Démarche.** $J\,\alpha = -C_r$, puis $\Delta t = \dfrac{\omega_0}{|\alpha|}$.

  $\alpha = -\dfrac{0,50}{0,050} = -10$ rad·s⁻², et $\Delta t = \dfrac{314}{10} \approx 31$ s.

  > **4. Démarche.** Décélération constante : angle $= $ vitesse moyenne $\times$ durée.

  $\theta = \dfrac{314 \times 31,4}{2} \approx 4\,930$ rad, soit $\dfrac{4\,930}{2\pi} \approx 785$ tours.

  **À retenir.** En rotation, le PFD s’écrit $\sum C = J\,\alpha$ : le moteur fournit le couple d’accélération $J\,\alpha$ en plus du couple résistant.
---
