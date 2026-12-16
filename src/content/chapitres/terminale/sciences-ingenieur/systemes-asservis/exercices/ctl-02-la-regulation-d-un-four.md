---
titre: La régulation d’un four
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - systemes-asservis
ordre: 2

enonce: |
  Un four de cuisson est chauffé par des résistances dont on règle la puissance $u$ (en %, de $0$ à $100$). Il se comporte comme un système du premier ordre : l’élévation $\theta$ de la température au-dessus de l’ambiante ($20$ °C) a un gain statique $K = 2,5$ °C par % et une constante de temps $\tau = 10$ min. On veut cuire à $200$ °C.

  **Partie A. Boucle ouverte**

  1. Quelle élévation de température faut-il obtenir ? Quelle puissance $u$ faut-il appliquer en boucle ouverte ?
  2. Calculer le temps de réponse à $5$ % en boucle ouverte.

  **Partie B. Boucle fermée, correcteur proportionnel**

  On mesure la température avec une sonde, et on règle la puissance avec un correcteur proportionnel : $u = K_c\,(\theta_c - \theta)$, avec $K_c = 4$ % par °C ; $\theta_c = 180$ °C est l’élévation de consigne.

  3. Calculer l’élévation de température finale, la température finale du four et l’écart statique.
  4. Calculer la constante de temps et le temps de réponse en boucle fermée, si l’actionneur ne saturait pas.
  5. Calculer la puissance demandée au démarrage. Que se passe-t-il ? En admettant que le four chauffe à $100$ % jusqu’à $200$ °C, calculer la durée de la montée en température : $\theta(t) = 250\,\bigl(1 - \mathrm{e}^{-\frac{t}{\tau}}\bigr)$.

  **Partie C. Améliorer la précision**

  6. Quel gain $K_c$ faudrait-il pour un écart statique de $2$ °C au plus ? Quelle difficulté cela pose-t-il ?
  7. Proposer une autre solution pour obtenir une température exacte.

indices:
  - |
    Boucle ouverte : $\theta_\infty = K\,u$. Boucle fermée : $\theta = \dfrac{K_c K}{1 + K_c K}\,\theta_c$ et $\tau_\text{BF} = \dfrac{\tau}{1 + K_c K}$.
  - |
    Au démarrage, $\theta = 0$ : $u = K_c\,\theta_c$. Montée à $100$ % : on résout $250\,\bigl(1 - \mathrm{e}^{-\frac{t}{\tau}}\bigr) = 180$.

correction: |
  > **1. Démarche.** $\theta = 200 - 20$, puis $u = \dfrac{\theta}{K}$.

  $\theta = 180$ °C et $u = \dfrac{180}{2,5} = 72$ %.

  > **2. Démarche.** $t_{5\,\%} = 3\,\tau$.

  $t_{5\,\%} = 30$ min.

  > **3. Démarche.** $K_c K = 10$, puis formule de la boucle fermée.

  $\theta = \dfrac{10}{11} \times 180 \approx 164$ °C : le four atteint environ $184$ °C, soit un écart statique d’environ $16$ °C.

  > **4. Démarche.** $\tau_\text{BF} = \dfrac{\tau}{11}$.

  $\tau_\text{BF} = \dfrac{10}{11} \approx 0,91$ min $\approx 55$ s, et $t_{5\,\%} \approx 2,7$ min.

  > **5. Démarche.** $u = K_c\,\theta_c$ au démarrage ; puis on résout l’équation donnée.

  $u = 4 \times 180 = 720$ % : impossible, la puissance sature à $100$ %. Le four chauffe à pleine puissance ; l’élévation suit $250\,(1 - \mathrm{e}^{-\frac{t}{10}})$, qui atteint $180$ °C quand $\mathrm{e}^{-\frac{t}{10}} = 0,28$, soit $t = 10\,\ln\dfrac{1}{0,28} \approx 12,7$ min. La montée est plus rapide qu’en boucle ouverte ($30$ min), mais bien plus lente que ne le prévoit le modèle linéaire ($2,7$ min) : la puissance maximale limite la rapidité.

  > **6. Démarche.** $\dfrac{\theta_c}{1 + K_c K} \leq 2$.

  $1 + 2,5\,K_c \geq 90$, donc $K_c \geq 36$ % par °C. Le moindre écart d’un degré ferait passer la puissance de $0$ à $100$ % : le four fonctionnerait presque en tout-ou-rien, et le retard de la sonde provoquerait des oscillations de température.

  > **7. Démarche.** On cherche à annuler l’écart statique.

  Un correcteur avec action intégrale (PI) : la puissance augmente tant que la température est sous la consigne, et se stabilise exactement à la valeur qui donne $200$ °C (ici $72$ %).

  **À retenir.** Un correcteur proportionnel laisse un écart statique, que l’on réduit en augmentant le gain au prix d’oscillations ; la saturation de l’actionneur limite la rapidité réelle ; l’action intégrale annule l’écart.
---
