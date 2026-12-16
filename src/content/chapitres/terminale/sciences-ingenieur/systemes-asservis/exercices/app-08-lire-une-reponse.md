---
titre: Lire les performances d’une réponse
type: application
notion: Performances
difficulte: Moyen
ordre: 8

enonce: |
  On impose à un asservissement de position une consigne de $200$ mm. La position mesurée évolue ainsi :

  | $t$ (s) | $0$ | $0,1$ | $0,2$ | $0,3$ | $0,4$ | $0,5$ | $0,6$ | $0,8$ | $1,0$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $x$ (mm) | $0$ | $120$ | $205$ | $222$ | $206$ | $192$ | $196$ | $199$ | $198$ |

  La valeur finale vaut $198$ mm.

  1. Calculer l’écart statique, en mm et en %.
  2. Calculer le dépassement en %.
  3. Calculer les limites de la bande à $\pm 5$ % de la valeur finale. Estimer le temps de réponse à $5$ %.
  4. Le cahier des charges impose : écart statique inférieur à $2$ %, dépassement inférieur à $10$ %, temps de réponse inférieur à $0,5$ s. Est-il respecté ?

indices:
  - |
    $D = \dfrac{x_\text{max} - x_\infty}{x_\infty}$.
  - |
    Bande : $[0,95\,x_\infty\ ;\ 1,05\,x_\infty]$ ; le temps de réponse est l’instant à partir duquel $x$ y reste définitivement.

correction: |
  > **1. Démarche.** Consigne moins valeur finale.

  $\varepsilon_s = 200 - 198 = 2$ mm, soit $1$ %.

  > **2. Démarche.** On repère le maximum, $222$ mm à $0,3$ s.

  $D = \dfrac{222 - 198}{198} \approx 0,12$, soit $12$ %.

  > **3. Démarche.** $0,95 \times 198 \approx 188$ mm et $1,05 \times 198 \approx 208$ mm.

  La position est dans la bande à $0,2$ s ($205$ mm), en sort à $0,3$ s ($222$ mm), et y revient à $0,4$ s ($206$ mm) pour ne plus en sortir : $t_{5\,\%} \approx 0,4$ s (entre $0,3$ et $0,4$ s).

  > **4. Démarche.** On compare chaque performance au cahier des charges.

  Écart ($1$ % $< 2$ %) et temps de réponse ($0,4$ s $< 0,5$ s) conviennent, mais le dépassement ($12$ % $> 10$ %) est trop grand : le cahier des charges n’est pas respecté. Il faudrait réduire un peu le gain du correcteur.

  **À retenir.** On lit sur une réponse indicielle l’écart statique (précision), le dépassement (stabilité) et le temps de réponse à $5$ % (rapidité).
---
