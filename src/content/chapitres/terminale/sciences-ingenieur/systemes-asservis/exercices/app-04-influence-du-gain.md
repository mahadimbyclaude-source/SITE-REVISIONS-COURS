---
titre: L’influence du gain
type: application
notion: Écart statique
difficulte: Moyen
ordre: 4

enonce: |
  Un système asservi à retour unitaire a un gain de chaîne directe $A = K_c \times 2$, où $K_c$ est le gain réglable du correcteur. Le cahier des charges impose un écart statique inférieur à $2$ %.

  1. Calculer le rapport $\dfrac{S}{C}$ et l’écart statique en % pour $K_c = 2$, $K_c = 4,5$ et $K_c = 49,5$.
  2. Quel gain minimal $K_c$ respecte le cahier des charges ?
  3. Pourquoi ne choisit-on pas un gain $K_c$ très grand, par exemple $10\,000$ ?

indices:
  - |
    Écart statique relatif : $\dfrac{\varepsilon}{C} = \dfrac{1}{1 + A}$.
  - |
    On résout $\dfrac{1}{1 + 2\,K_c} \leq 0,02$.

correction: |
  > **1. Démarche.** $A = 2\,K_c$, puis $\dfrac{S}{C} = \dfrac{A}{1 + A}$ et $\dfrac{\varepsilon}{C} = \dfrac{1}{1 + A}$.

  | $K_c$ | $A$ | $\dfrac{S}{C}$ | Écart statique |
  | --- | --- | --- | --- |
  | $2$ | $4$ | $0,80$ | $20$ % |
  | $4,5$ | $9$ | $0,90$ | $10$ % |
  | $49,5$ | $99$ | $0,99$ | $1$ % |

  > **2. Démarche.** On résout l’inéquation.

  $1 + 2\,K_c \geq 50$, donc $K_c \geq 24,5$.

  > **3. Démarche.** On pense au comportement réel du système.

  Un très grand gain demanderait des commandes énormes au moindre écart (l’actionneur sature) et, pour un système réel, provoquerait des dépassements et des oscillations, voire l’instabilité. On choisit le plus petit gain qui satisfait la précision, ou on ajoute une action intégrale.

  **À retenir.** Avec un correcteur proportionnel, l’écart statique vaut $\dfrac{C}{1 + A}$ : augmenter le gain améliore la précision, dans la limite de la stabilité.
---
