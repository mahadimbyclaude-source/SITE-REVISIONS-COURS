---
titre: La latence d’une liaison satellite
type: application
notion: Temps de propagation
difficulte: Moyen
ordre: 6

enonce: |
  Une connexion Internet par satellite passe par un satellite géostationnaire, à $36\,000$ km d’altitude. Les ondes radio se propagent à $3,0 \times 10^{8}$ m/s.

  1. Calculer la durée de propagation d’un message de l’utilisateur jusqu’à la station au sol, en passant par le satellite (on suppose les deux à la verticale du satellite).
  2. En déduire la durée minimale d’un aller-retour (ping) entre l’utilisateur et la station.
  3. Comparer avec une liaison par fibre optique de $500$ km ($v = 2,0 \times 10^{8}$ m/s).
  4. Le débit de la liaison satellite est de $100$ Mbit/s. Pourquoi convient-elle pour regarder une vidéo, mais mal pour un jeu en ligne ou une visioconférence ?

indices:
  - |
    Aller : utilisateur → satellite → station, soit $2 \times 36\,000$ km. Durée $= \dfrac{d}{v}$.
  - |
    Le ping comprend un aller et un retour.

correction: |
  > **1. Démarche.** $d = 72\,000$ km, puis $t = \dfrac{d}{v}$.

  $t = \dfrac{7,2 \times 10^{7}}{3,0 \times 10^{8}} = 0,24$ s.

  > **2. Démarche.** Aller et retour.

  $2 \times 0,24 = 0,48$ s, sans compter les traitements.

  > **3. Démarche.** Aller-retour sur $500$ km de fibre.

  $\dfrac{2 \times 5 \times 10^{5}}{2,0 \times 10^{8}} = 5$ ms, près de $100$ fois moins.

  > **4. Démarche.** On distingue débit et latence.

  Pour une vidéo, seul le débit compte : on peut charger les images à l’avance. Dans un jeu ou une conversation, chaque action attend une réponse : un retard d’une demi-seconde est très gênant. Un grand débit ne réduit pas la latence.

  **À retenir.** La latence dépend de la distance parcourue et de la vitesse de propagation, pas du débit.
---
