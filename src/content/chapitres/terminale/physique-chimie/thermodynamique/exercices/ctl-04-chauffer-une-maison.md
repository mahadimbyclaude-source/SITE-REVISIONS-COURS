---
titre: Chauffer une maison
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - thermodynamique
  - Équations différentielles (maths)
ordre: 4

enonce: |
  On modélise une maison par un système de capacité thermique $C = 1,0 \times 10^{7}$ J·K⁻¹, de température uniforme $T(t)$. Elle perd vers l’extérieur, à $T_e = 5$ °C, un flux thermique $\Phi = \dfrac{T - T_e}{R_\text{th}}$ avec $R_\text{th} = 5,0 \times 10^{-3}$ K·W⁻¹. Un chauffage fournit une puissance $P$.

  **Partie A. Le modèle**

  1. Appliquer le premier principe à la maison pendant $\mathrm{d}t$ et montrer que $C\,\dfrac{\mathrm{d}T}{\mathrm{d}t} + \dfrac{T}{R_\text{th}} = P + \dfrac{T_e}{R_\text{th}}$.
  2. Quelle est la température d’équilibre $T_\infty$ ? Calculer la puissance nécessaire pour maintenir $20$ °C.
  3. Résoudre l’équation pour une température initiale $T_0$ et exprimer $\tau$. Calculer $\tau$ en heures.

  **Partie B. La nuit**

  4. On coupe le chauffage pendant $8$ h, la maison étant à $20$ °C. Calculer la température au matin.
  5. On rallume le chauffage avec $P = 3,0$ kW. Combien de temps faut-il pour revenir à $19$ °C ?
  6. Avec un chauffage d’appoint, $P = 6,0$ kW. Calculer la nouvelle température d’équilibre, puis la durée pour revenir à $19$ °C.
  7. Est-il intéressant, du point de vue énergétique, de couper le chauffage la nuit ? Justifier à l’aide du modèle.

indices:
  - |
    $C\,\mathrm{d}T = P\,\mathrm{d}t - \Phi\,\mathrm{d}t$.
  - |
    $T(t) = T_\infty + (T_0 - T_\infty)\,\mathrm{e}^{-\frac{t}{\tau}}$ avec $T_\infty = T_e + R_\text{th}\,P$ et $\tau = R_\text{th}\,C$.

correction: |
  > **1. Démarche.** Énergie reçue moins énergie perdue.

  $C\,\mathrm{d}T = P\,\mathrm{d}t - \dfrac{T - T_e}{R_\text{th}}\,\mathrm{d}t$ ; en divisant par $\mathrm{d}t$ et en réorganisant, on obtient l’équation.

  > **2. Démarche.** À l’équilibre, $\dfrac{\mathrm{d}T}{\mathrm{d}t} = 0$.

  $T_\infty = T_e + R_\text{th}\,P$. Pour $20$ °C : $P = \dfrac{15}{5,0 \times 10^{-3}} = 3,0 \times 10^{3}$ W.

  > **3. Démarche.** Équation $y' = a\,y + b$.

  $T(t) = T_\infty + (T_0 - T_\infty)\,\mathrm{e}^{-\frac{t}{\tau}}$ avec $\tau = R_\text{th}\,C = 5,0 \times 10^{4}$ s $\approx 13,9$ h.

  > **4. Démarche.** $P = 0$ : $T_\infty = 5$ °C.

  $T = 5 + 15\,\mathrm{e}^{-\frac{8}{13,9}} \approx 13,4$ °C.

  > **5. Démarche.** $T_\infty = 20$ °C ; $20 - 1 = (20 - 13,4)\,\mathrm{e}^{-\frac{t}{\tau}}$.

  $t = \tau \ln\dfrac{6,6}{1} \approx 26$ h : beaucoup trop long, car on vise une température très proche de l’équilibre.

  > **6. Démarche.** $T_\infty = 5 + 5,0 \times 10^{-3} \times 6\,000 = 35$ °C.

  $t = \tau \ln\dfrac{35 - 13,4}{35 - 19} \approx 0,30\,\tau \approx 4,2$ h.

  > **7. Démarche.** Les pertes sont proportionnelles à $T - T_e$.

  Oui : pendant la nuit, la maison est plus froide, donc elle perd moins d’énergie ; l’énergie dépensée pour la réchauffer est inférieure à celle qu’on aurait dépensée à la maintenir à $20$ °C. Il faut seulement un chauffage assez puissant pour remonter vite.

  **À retenir.** Une maison se comporte comme un système du premier ordre : température d’équilibre $T_e + R_\text{th}\,P$ et temps caractéristique $R_\text{th}\,C$.
---
