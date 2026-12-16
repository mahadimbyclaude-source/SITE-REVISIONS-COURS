---
titre: Les capteurs d’un bâtiment connecté
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - reseaux-et-transmission
ordre: 3

enonce: |
  Un bâtiment de bureaux compte $400$ capteurs (température, présence, qualité de l’air). Chaque capteur envoie toutes les $30$ s une mesure de $4$ octets. Deux solutions sont étudiées.

  **Solution 1 : le Wi-Fi.** Chaque mesure est envoyée dans un paquet UDP ($8$ octets d’en-tête), IP ($20$ octets) et Wi-Fi ($34$ octets d’en-tête et de contrôle). Le débit du Wi-Fi est de $54$ Mbit/s.

  1. Calculer la taille d’une trame et son efficacité.
  2. Calculer le débit moyen (en bit/s) produit par l’ensemble des capteurs. Est-il important pour le réseau Wi-Fi ?
  3. Un capteur sur pile consomme $200$ mA quand son module Wi-Fi est actif. Il doit rester actif $50$ ms pour chaque envoi (connexion, émission, accusé de réception). Calculer la charge consommée par jour, en mAh. Avec une pile de $2\,400$ mAh, quelle est l’autonomie (sans compter la veille) ?

  **Solution 2 : un réseau dédié aux objets connectés.** La trame ne contient que $13$ octets d’en-tête, mais le débit n’est que de $5\,000$ bit/s ; le module consomme $40$ mA et reste actif le temps d’émettre la trame, plus $10$ ms.

  4. Calculer l’efficacité, la durée d’émission d’une trame et la durée d’activité du module.
  5. Calculer la charge consommée par jour et l’autonomie. Comparer les deux solutions.

  **Partie C. La fiabilité**

  6. Chaque trame contient un code de contrôle. Expliquer comment il est utilisé à la réception.
  7. Le serveur reçoit une mesure de température de $85$ °C, alors que les autres capteurs de la pièce indiquent $21$ °C. Le code de contrôle était correct. Proposer une explication et une parade.

indices:
  - |
    Trame Wi-Fi : $4 + 8 + 20 + 34$ octets. Nombre d’envois par jour : $\dfrac{86\,400}{30} = 2\,880$.
  - |
    Charge (mAh) $=$ intensité (mA) $\times$ durée (h). Solution 2 : durée d’émission $= \dfrac{(4 + 13) \times 8}{5\,000}$.

correction: |
  > **1. Démarche.** On additionne les en-têtes.

  $4 + 8 + 20 + 34 = 66$ octets, et $\eta = \dfrac{4}{66} \approx 6$ %.

  > **2. Démarche.** Bits envoyés par seconde, tous capteurs confondus.

  $400 \times \dfrac{66 \times 8}{30} \approx 7\,000$ bit/s $= 7$ kbit/s, négligeable devant $54$ Mbit/s.

  > **3. Démarche.** $2\,880$ envois de $50$ ms par jour.

  Durée d’activité : $2\,880 \times 0,050 = 144$ s $= 0,040$ h. Charge : $200 \times 0,040 = 8,0$ mAh par jour, donc une autonomie de $\dfrac{2\,400}{8,0} = 300$ jours (moins en réalité, avec la veille).

  > **4. Démarche.** Trame de $17$ octets.

  $\eta = \dfrac{4}{17} \approx 24$ %. Durée d’émission : $\dfrac{17 \times 8}{5\,000} \approx 27$ ms ; activité : $27 + 10 = 37$ ms.

  > **5. Démarche.** Même méthode avec $40$ mA.

  $2\,880 \times 0,037 \approx 107$ s $\approx 0,030$ h, soit $40 \times 0,030 \approx 1,2$ mAh par jour, et une autonomie d’environ $\dfrac{2\,400}{1,2} = 2\,000$ jours, plus de $5$ ans. Malgré un débit $10\,000$ fois plus faible, le réseau dédié est bien mieux adapté : les messages sont minuscules, et c’est la consommation, non le débit, qui compte.

  > **6. Démarche.** On rappelle le principe de la détection.

  Le récepteur recalcule le code à partir des données reçues et le compare au code transmis ; s’ils diffèrent, la trame est rejetée (et éventuellement redemandée).

  > **7. Démarche.** Le code garantit la transmission, pas la mesure.

  La transmission est correcte : c’est la mesure elle-même qui est fausse (capteur défaillant, placé près d’une source de chaleur, mal étalonné). Le serveur peut vérifier la cohérence des mesures (valeurs plausibles, comparaison avec les capteurs voisins) et signaler le capteur suspect.

  **À retenir.** Pour les objets connectés, le choix du réseau dépend surtout de la consommation et de l’efficacité des trames ; les codes de contrôle détectent les erreurs de transmission, pas les erreurs de mesure.
---
