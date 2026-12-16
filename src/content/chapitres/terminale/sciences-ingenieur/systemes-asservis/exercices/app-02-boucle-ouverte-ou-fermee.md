---
titre: Boucle ouverte ou boucle fermée ?
type: application
notion: Structure d’un système asservi
difficulte: Facile
ordre: 2

enonce: |
  Pour chacun des systèmes suivants, dire s’il fonctionne en boucle ouverte ou en boucle fermée, en justifiant. Pour les boucles fermées, préciser le capteur.

  1. Un grille-pain qui chauffe pendant une durée réglée par une molette.
  2. Un radiateur muni d’un thermostat.
  3. Un lave-linge dont le programme dure toujours $2$ h.
  4. Un éclairage public qui s’allume quand la luminosité baisse.
  5. Le pilote automatique d’un avion qui maintient l’altitude.
  6. Un moteur pas à pas d’imprimante 3D commandé par un nombre de pas, sans capteur de position.

indices:
  - |
    Boucle fermée : la commande dépend d’une mesure de la grandeur que l’on veut maîtriser.
  - |
    Attention : mesurer une autre grandeur que celle que l’on veut maîtriser ne suffit pas.

correction: |
  > **Démarche.** Pour chaque système, on se demande si une mesure du résultat modifie la commande.

  1. Boucle ouverte : le grille-pain ne mesure pas la couleur du pain.
  2. Boucle fermée : le thermostat mesure la température de la pièce (capteur de température) et coupe ou rallume le chauffage.
  3. Boucle ouverte : la durée est fixée, quel que soit l’état du linge.
  4. Boucle ouverte : l’éclairage mesure la luminosité extérieure, mais il ne règle pas cette luminosité (il ne la mesure pas pour corriger son propre effet). C’est une commande automatique, pas un asservissement.
  5. Boucle fermée : l’altimètre mesure l’altitude, et le pilote automatique agit sur les gouvernes pour corriger l’écart.
  6. Boucle ouverte : on suppose que le moteur a bien fait tous ses pas ; s’il en saute (blocage), l’erreur n’est pas corrigée.

  **À retenir.** Un système n’est asservi que si la grandeur réglée elle-même est mesurée et comparée à la consigne.
---
