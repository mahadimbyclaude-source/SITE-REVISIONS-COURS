---
titre: Le capteur d’humidité
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - circuit-rc
  - Fonction logarithme (maths)
ordre: 3

enonce: |
  Un capteur d’humidité capacitif a une capacité qui dépend du taux d’humidité relative $H$ (en %) : $C = 180 + 0,30\,H$ (en pF). Un microcontrôleur le charge à travers une résistance $R = 1,0$ MΩ, sous une tension $E$, et mesure la durée $t_{\frac{1}{2}}$ nécessaire pour que $u_C$ atteigne $\dfrac{E}{2}$.

  **Partie A. Le principe**

  1. Pourquoi l’humidité modifie-t-elle la capacité ? (On rappelle que $C = \dfrac{\varepsilon\,S}{e}$.)
  2. Montrer que $t_{\frac{1}{2}} = R\,C \ln 2$.
  3. Calculer $t_{\frac{1}{2}}$ pour un air sec ($H = 0$) et pour $H = 50$ %.

  **Partie B. La mesure**

  4. Le microcontrôleur mesure $t_{\frac{1}{2}} = 139$ µs. Calculer $\tau$, $C$, puis le taux d’humidité.
  5. Le microcontrôleur mesure les durées à $1$ µs près. Calculer la plus petite variation de capacité, puis d’humidité, qu’il peut détecter.
  6. Proposer une modification du circuit pour améliorer la résolution. Calculer la nouvelle résolution.

indices:
  - |
    $E\left(1 - \mathrm{e}^{-\frac{t}{\tau}}\right) = \dfrac{E}{2} \iff \mathrm{e}^{-\frac{t}{\tau}} = \dfrac12$.
  - |
    $\Delta C = \dfrac{\Delta t_{\frac{1}{2}}}{R \ln 2}$.

correction: |
  > **1. Démarche.** Rôle de l’isolant.

  L’isolant du capteur absorbe la vapeur d’eau, ce qui modifie sa permittivité $\varepsilon$, donc la capacité.

  > **2. Démarche.** $\mathrm{e}^{-\frac{t}{\tau}} = \dfrac12$.

  $\dfrac{t}{\tau} = \ln 2$, donc $t_{\frac{1}{2}} = \tau \ln 2 = R\,C \ln 2$.

  > **3. Démarche.** $C = 180$ pF puis $195$ pF.

  $t_{\frac{1}{2}} = 10^{6} \times 180 \times 10^{-12} \times 0,693 \approx 125$ µs, puis $\approx 135$ µs.

  > **4. Démarche.** $\tau = \dfrac{t_{\frac{1}{2}}}{\ln 2}$.

  $\tau \approx 200$ µs ; $C = \dfrac{\tau}{R} \approx 200$ pF ; $H = \dfrac{200 - 180}{0,30} \approx 67$ %.

  > **5. Démarche.** $\Delta C = \dfrac{10^{-6}}{10^{6} \times 0,693}$.

  $\Delta C \approx 1,4$ pF, soit $\Delta H \approx \dfrac{1,44}{0,30} \approx 5$ % : résolution médiocre.

  > **6. Démarche.** Allonger les durées.

  Prendre $R = 10$ MΩ : les durées sont $10$ fois plus longues, et la résolution devient environ $0,5$ %.

  **À retenir.** Un capteur capacitif associé à un circuit RC transforme une grandeur physique en durée, facile à mesurer par un microcontrôleur.
---
