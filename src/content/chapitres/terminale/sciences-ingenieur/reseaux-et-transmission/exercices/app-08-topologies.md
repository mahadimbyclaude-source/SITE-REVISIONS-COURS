---
titre: Topologies et équipements
type: application
notion: Réseaux
difficulte: Facile
ordre: 8

enonce: |
  1. Dans un réseau en étoile, $10$ ordinateurs sont reliés à un commutateur. Combien de câbles faut-il ? Que se passe-t-il si un câble est coupé ? Si le commutateur tombe en panne ?
  2. Dans un réseau entièrement maillé, chaque appareil est relié directement à tous les autres. Montrer qu’il faut $\dfrac{n\,(n - 1)}{2}$ liaisons pour $n$ appareils. Calculer ce nombre pour $4$, $10$ et $50$ appareils.
  3. Pourquoi le cœur d’Internet est-il partiellement maillé, alors que les réseaux domestiques sont en étoile ?
  4. Quel équipement faut-il pour relier le réseau local d’une maison à Internet ? Pour ajouter des prises réseau dans une salle ?

indices:
  - |
    Chaque appareil a $n - 1$ liaisons, mais chaque liaison relie deux appareils.
  - |
    Le commutateur relie les appareils d’un même réseau ; le routeur relie des réseaux différents.

correction: |
  > **1. Démarche.** Un câble par ordinateur.

  $10$ câbles. Un câble coupé isole un seul ordinateur ; une panne du commutateur coupe tout le réseau.

  > **2. Démarche.** On compte les liaisons de chaque appareil, puis on divise par $2$.

  Chacun des $n$ appareils est relié aux $n - 1$ autres, ce qui fait $n\,(n - 1)$ extrémités de liaisons ; chaque liaison est comptée deux fois, d’où $\dfrac{n\,(n - 1)}{2}$. Pour $4$, $10$ et $50$ appareils : $6$, $45$ et $1\,225$ liaisons.

  > **3. Démarche.** On compare coût et fiabilité.

  Dans le cœur d’Internet, des chemins multiples permettent de contourner une panne : la fiabilité justifie le coût. Pour une maison, une étoile autour d’une box suffit et coûte peu.

  > **4. Démarche.** On associe chaque besoin à son équipement.

  Pour accéder à Internet : un routeur (la box). Pour ajouter des prises dans le même réseau : un commutateur.

  **À retenir.** La topologie en étoile est simple et économique ; le maillage apporte de la fiabilité au prix de nombreuses liaisons. Le commutateur relie des appareils, le routeur relie des réseaux.
---
