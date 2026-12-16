---
titre: Identifier les éléments d’une boucle
type: application
notion: Structure d’un système asservi
difficulte: Facile
ordre: 1

enonce: |
  Le régulateur de vitesse d’une voiture fonctionne ainsi : le conducteur choisit une vitesse ; un capteur placé sur la boîte de vitesses mesure en permanence la vitesse réelle ; un calculateur compare les deux et commande l’ouverture du papillon d’admission du moteur, qui fait varier le couple moteur.

  1. Identifier la consigne, la grandeur réglée, le capteur, le correcteur (calculateur) et l’actionneur.
  2. Citer deux perturbations.
  3. Tracer le schéma-bloc du système, en nommant les grandeurs sur chaque flèche.
  4. S’agit-il d’une boucle ouverte ou fermée ? Que se passerait-il, dans une côte, si le système ne mesurait pas la vitesse ?

indices:
  - |
    La consigne est ce que l’on veut obtenir ; la grandeur réglée est ce que l’on mesure et que l’on veut maîtriser.
  - |
    Une perturbation est une grandeur qui agit sur le système sans qu’on la commande.

correction: |
  > **1. Démarche.** On associe chaque élément à son rôle.

  - Consigne : la vitesse choisie par le conducteur.
  - Grandeur réglée : la vitesse réelle de la voiture.
  - Capteur : le capteur de vitesse sur la boîte de vitesses.
  - Correcteur : le calculateur, qui élabore la commande à partir de l’écart.
  - Actionneur : le papillon d’admission (et le moteur), qui produit le couple.

  > **2. Démarche.** On cherche ce qui modifie la vitesse sans être commandé.

  La pente de la route, le vent, la charge du véhicule (passagers, remorque).

  > **3. Démarche.** On enchaîne comparateur, correcteur, actionneur, véhicule, et on boucle par le capteur.

  Consigne $C$ → comparateur → écart $\varepsilon$ → calculateur → commande → papillon et moteur → couple → véhicule (avec la pente comme perturbation) → vitesse $S$ ; la vitesse est mesurée par le capteur, dont la mesure $M$ revient au comparateur (signe $-$).

  > **4. Démarche.** On regarde si la commande dépend de la mesure.

  C’est une boucle fermée. Sans mesure, le papillon resterait dans la même position : dans une côte, la voiture ralentirait sans que rien ne le compense.

  **À retenir.** Un système asservi compare en permanence la consigne à la mesure de la grandeur réglée, ce qui lui permet de compenser les perturbations.
---
