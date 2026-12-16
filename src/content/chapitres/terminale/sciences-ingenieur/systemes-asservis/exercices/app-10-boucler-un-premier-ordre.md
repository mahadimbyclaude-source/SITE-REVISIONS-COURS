---
titre: Boucler un premier ordre
type: application
notion: Système du premier ordre
difficulte: Moyen
ordre: 10

enonce: |
  Un système du premier ordre a un gain $K = 4$ et une constante de temps $\tau = 10$ s. On l’asservit avec un correcteur proportionnel de gain $K_c$ et un retour unitaire.

  1. Calculer le temps de réponse à $5$ % en boucle ouverte.
  2. Pour $K_c = 1$, calculer le gain statique et la constante de temps en boucle fermée, puis l’écart statique en % et le temps de réponse.
  3. Même question pour $K_c = 5$.
  4. Quel est l’effet de l’augmentation du gain ? Quelle limite pratique rencontre-t-on ?

indices:
  - |
    $K_\text{BF} = \dfrac{K_c K}{1 + K_c K}$ et $\tau_\text{BF} = \dfrac{\tau}{1 + K_c K}$.
  - |
    Écart statique relatif $= 1 - K_\text{BF}$ ; $t_{5\,\%} = 3\,\tau_\text{BF}$.

correction: |
  > **1. Démarche.** $t_{5\,\%} = 3\,\tau$.

  $t_{5\,\%} = 30$ s.

  > **2. Démarche.** $K_c K = 4$.

  $K_\text{BF} = \dfrac{4}{5} = 0,80$ (écart statique de $20$ %), $\tau_\text{BF} = \dfrac{10}{5} = 2,0$ s et $t_{5\,\%} = 6,0$ s.

  > **3. Démarche.** $K_c K = 20$.

  $K_\text{BF} = \dfrac{20}{21} \approx 0,95$ (écart d’environ $5$ %), $\tau_\text{BF} = \dfrac{10}{21} \approx 0,48$ s et $t_{5\,\%} \approx 1,4$ s.

  > **4. Démarche.** On compare les résultats.

  Augmenter le gain rend le système plus précis et plus rapide. En pratique, la commande devient très grande au démarrage (l’actionneur sature : il ne peut pas fournir plus que sa puissance maximale), et les retards non modélisés du système réel provoquent des oscillations.

  **À retenir.** La boucle fermée avec un correcteur proportionnel divise la constante de temps par $1 + K_c K$ : le système devient plus rapide et plus précis.
---
