---
titre: Liaisons et degrés de liberté
type: application
notion: Liaisons
difficulte: Facile
ordre: 10

enonce: |
  1. Pour chacun des couples de pièces suivants, nommer la liaison et donner son nombre de degrés de liberté :
     - **a.** une porte et son encadrement (gonds) ;
     - **b.** un tiroir et sa commode ;
     - **c.** le piston d’une seringue et son corps (le piston peut tourner sur lui-même) ;
     - **d.** la boule d’attelage d’une voiture et la remorque ;
     - **e.** un verre posé sur une table (sans le soulever) ;
     - **f.** le bouchon d’une bouteille et son goulot, pendant qu’on le visse.
  2. Une paire de ciseaux est formée de deux lames réunies par une vis. Combien de classes d’équivalence compte-t-elle ? Quelle est la liaison entre elles ?

indices:
  - |
    Pour chaque cas, se demander quels mouvements sont possibles : translations (glisser) et rotations (tourner), selon chaque direction.
  - |
    Une classe d’équivalence regroupe les pièces immobiles les unes par rapport aux autres (une lame et ce qui y est fixé).

correction: |
  > **1. Démarche.** On liste les mouvements relatifs possibles, puis on reconnaît la liaison dans le tableau du cours.

  - **a.** La porte ne peut que tourner autour de l’axe des gonds : **pivot**, $1$ degré de liberté.
  - **b.** Le tiroir ne peut que glisser : **glissière**, $1$ degré de liberté.
  - **c.** Le piston peut glisser et tourner autour du même axe : **pivot glissant**, $2$ degrés de liberté.
  - **d.** La remorque peut tourner dans tous les sens autour du centre de la boule : **rotule**, $3$ degrés de liberté.
  - **e.** Le verre peut glisser dans deux directions et tourner autour de l’axe vertical : **appui plan**, $3$ degrés de liberté.
  - **f.** Le bouchon tourne et avance en même temps, les deux mouvements étant liés par le pas du filetage : **hélicoïdale**, $1$ degré de liberté.

  > **2. Démarche.** On regroupe les pièces immobiles les unes par rapport aux autres.

  Il y a deux classes d’équivalence : chaque lame (avec sa poignée), la vis étant fixée à l’une d’elles. Les lames tournent l’une par rapport à l’autre autour de l’axe de la vis : liaison **pivot**.

  **À retenir.** Une liaison se reconnaît aux mouvements relatifs qu’elle autorise ; son nombre de degrés de liberté est le nombre de mouvements indépendants possibles. Une liaison hélicoïdale n’a qu’un degré de liberté, car la translation est imposée par la rotation.
---
