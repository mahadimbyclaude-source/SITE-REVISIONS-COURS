---
titre: Lire une constante de temps
type: application
notion: Système du premier ordre
difficulte: Facile
ordre: 6

enonce: |
  Un moteur à courant continu reçoit brusquement une tension de $12$ V. Sa vitesse augmente sans dépassement et se stabilise à $3\,000$ tr/min. On relève :

  | $t$ (s) | $0$ | $0,25$ | $0,50$ | $1,0$ | $1,5$ | $2,0$ | $3,0$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $N$ (tr/min) | $0$ | $1\,180$ | $1\,900$ | $2\,590$ | $2\,850$ | $2\,945$ | $2\,990$ |

  1. Calculer le gain statique $K$ du moteur (en tr/min par volt).
  2. Calculer $63$ % de la vitesse finale. En déduire la constante de temps $\tau$.
  3. En déduire le temps de réponse à $5$ %, et le vérifier avec le tableau.
  4. Quelle vitesse prévoit le modèle à $t = 1,0$ s ? Comparer à la mesure.

indices:
  - |
    $K = \dfrac{\text{valeur finale}}{\text{amplitude de l’échelon}}$.
  - |
    $N(t) = 3\,000\,\bigl(1 - \mathrm{e}^{-\frac{t}{\tau}}\bigr)$ ; $t_{5\,\%} = 3\,\tau$.

correction: |
  > **1. Démarche.** Rapport de la valeur finale à l’échelon.

  $K = \dfrac{3\,000}{12} = 250$ tr/min par volt.

  > **2. Démarche.** On cherche l’instant où $N = 0,63 \times 3\,000$.

  $0,63 \times 3\,000 = 1\,890$ tr/min, atteint à $t \approx 0,50$ s : $\tau \approx 0,50$ s.

  > **3. Démarche.** $t_{5\,\%} = 3\,\tau$ ; $95$ % de la valeur finale vaut $2\,850$ tr/min.

  $t_{5\,\%} = 1,5$ s, et le tableau donne bien $2\,850$ tr/min à $1,5$ s.

  > **4. Démarche.** On applique le modèle avec $t = 2\,\tau$.

  $N = 3\,000\,(1 - \mathrm{e}^{-2}) \approx 2\,590$ tr/min, conforme à la mesure.

  **À retenir.** Pour un premier ordre, la constante de temps se lit à $63$ % de la valeur finale, et le temps de réponse à $5$ % vaut $3\,\tau$.
---
