---
titre: La réponse d’un four
type: application
notion: Système du premier ordre
difficulte: Moyen
ordre: 7

enonce: |
  Un four, modélisé par un système du premier ordre de gain $K = 2$ °C par % de puissance et de constante de temps $\tau = 3$ min, reçoit brusquement une puissance de $5$ % (à partir de la température ambiante). On note $\theta(t)$ l’élévation de température.

  1. Calculer l’élévation finale de température.
  2. Calculer l’élévation à $t = 1,5$ min, $3$ min et $9$ min.
  3. Au bout de combien de temps l’élévation atteint-elle $95$ % de sa valeur finale ?
  4. Calculer la pente de la tangente à l’origine. Vérifier qu’elle coupe l’asymptote à $t = \tau$.

indices:
  - |
    $\theta(t) = K\,E_0\,\bigl(1 - \mathrm{e}^{-\frac{t}{\tau}}\bigr)$, avec $K\,E_0 = 10$ °C.
  - |
    La tangente à l’origine a pour pente $\dfrac{K\,E_0}{\tau}$.

correction: |
  > **1. Démarche.** Valeur finale $= K\,E_0$.

  $\theta_\infty = 2 \times 5 = 10$ °C.

  > **2. Démarche.** On applique le modèle.

  - $t = 1,5$ min : $\theta = 10\,(1 - \mathrm{e}^{-0,5}) \approx 3,9$ °C.
  - $t = 3$ min : $\theta = 10\,(1 - \mathrm{e}^{-1}) \approx 6,3$ °C.
  - $t = 9$ min : $\theta = 10\,(1 - \mathrm{e}^{-3}) \approx 9,5$ °C.

  > **3. Démarche.** $t_{5\,\%} = 3\,\tau$.

  $9$ min, comme le montre le calcul précédent.

  > **4. Démarche.** On dérive $\theta(t)$ en $0$.

  $\theta'(t) = \dfrac{K\,E_0}{\tau}\,\mathrm{e}^{-\frac{t}{\tau}}$, donc $\theta'(0) = \dfrac{10}{3} \approx 3,3$ °C/min. La tangente $y = \dfrac{10}{3}\,t$ atteint $10$ °C pour $t = 3$ min $= \tau$.

  **À retenir.** Réponse du premier ordre : $63$ % à $\tau$, $95$ % à $3\,\tau$, et la tangente à l’origine atteint la valeur finale à l’instant $\tau$.
---
