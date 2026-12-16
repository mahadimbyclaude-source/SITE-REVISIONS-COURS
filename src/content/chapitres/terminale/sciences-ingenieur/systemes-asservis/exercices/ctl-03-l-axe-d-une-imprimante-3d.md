---
titre: L’axe d’une imprimante 3D
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - systemes-asservis
  - Information et numérique (Première)
ordre: 3

enonce: |
  La tête d’une imprimante 3D est déplacée par une courroie crantée, entraînée par une poulie de $20$ dents au pas de $2$ mm, montée sur un moteur à courant continu. Un codeur incrémental de $1\,000$ points par tour, fixé sur le moteur, mesure la position. La position est asservie par un correcteur proportionnel de gain réglable.

  **Partie A. La mesure**

  1. Calculer le déplacement de la tête pour un tour de poulie.
  2. Calculer la résolution de la mesure de position (déplacement correspondant à un point du codeur).
  3. Le compteur du microcontrôleur est codé sur $16$ bits. Quelle course maximale peut-il mesurer ? Est-ce suffisant pour un plateau de $220$ mm ?

  **Partie B. Le réglage du correcteur**

  On impose un déplacement de $50$ mm pour trois réglages du gain, et on relève :

  | Réglage | Position maximale | Position finale | Temps de réponse à 5 % |
  | --- | --- | --- | --- |
  | Gain faible | $50,0$ mm | $50,0$ mm | $0,42$ s |
  | Gain moyen | $54,0$ mm | $50,0$ mm | $0,18$ s |
  | Gain fort | $67,5$ mm | $50,0$ mm | $0,55$ s |

  4. Calculer le dépassement pour chaque réglage.
  5. Le cahier des charges impose un dépassement inférieur à $10$ % et un temps de réponse inférieur à $0,25$ s. Quel réglage choisir ?
  6. Pourquoi le gain fort donne-t-il un temps de réponse plus long que le gain moyen, alors qu’il est plus « énergique » ?
  7. Les trois réglages donnent un écart statique nul. Pourtant, le correcteur est seulement proportionnel. Expliquer : que se passe-t-il quand le moteur reçoit une commande constante non nulle ?
  8. Pourquoi un dépassement est-il particulièrement gênant pour une imprimante 3D ?

indices:
  - |
    Un tour de poulie fait défiler $20$ dents de $2$ mm. Le compteur de $16$ bits va jusqu’à $2^{16} - 1$.
  - |
    $D = \dfrac{x_\text{max} - x_\infty}{x_\infty}$. Une position est l’accumulation (l’intégrale) de la vitesse.

correction: |
  > **1. Démarche.** Nombre de dents multiplié par le pas.

  $20 \times 2 = 40$ mm par tour.

  > **2. Démarche.** On partage un tour en $1\,000$ points.

  $\dfrac{40}{1\,000} = 0,04$ mm par point.

  > **3. Démarche.** Nombre de points maximal multiplié par la résolution.

  $65\,535 \times 0,04 \approx 2\,620$ mm : largement suffisant pour $220$ mm.

  > **4. Démarche.** $D = \dfrac{x_\text{max} - 50}{50}$.

  Gain faible : $0$ % ; gain moyen : $\dfrac{4}{50} = 8$ % ; gain fort : $\dfrac{17,5}{50} = 35$ %.

  > **5. Démarche.** On élimine les réglages qui ne respectent pas une des deux exigences.

  Le gain faible est trop lent ($0,42$ s), le gain fort dépasse trop ($35$ %) et reste lent. Le gain moyen ($8$ %, $0,18$ s) convient.

  > **6. Démarche.** On regarde comment la position entre dans la bande à $5$ %.

  Avec un gain fort, la position atteint vite la consigne, mais la dépasse largement et oscille : elle met du temps à rester dans la bande à $\pm 5$ %. La stabilité médiocre dégrade la rapidité.

  > **7. Démarche.** On relie la position à la vitesse.

  Une commande constante non nulle fait tourner le moteur à vitesse constante : la position augmente sans fin. La position ne peut donc se stabiliser que lorsque la commande est nulle, c’est-à-dire lorsque l’écart est nul. Le système contient lui-même une intégration (la position est l’intégrale de la vitesse), qui joue le rôle d’une action intégrale.

  > **8. Démarche.** On pense à la qualité de l’impression.

  La buse dépose du plastique en se déplaçant : un dépassement produit des bavures, des angles arrondis ou des surépaisseurs aux changements de direction. On préfère une réponse sans dépassement, ou avec un dépassement très faible.

  **À retenir.** Le réglage du gain est un compromis entre rapidité et stabilité ; une boucle de position contient naturellement une intégration qui annule l’écart statique.
---
