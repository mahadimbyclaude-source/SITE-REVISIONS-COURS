---
titre: La vidéosurveillance d’un parking
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - reseaux-et-transmission
  - Information et numérique (Première)
ordre: 2

enonce: |
  Un parking est surveillé par $8$ caméras IP. Chacune produit un flux vidéo compressé de $4$ Mbit/s. Les caméras sont reliées par des câbles Ethernet à un commutateur ($100$ Mbit/s par port), lui-même relié à un enregistreur. L’efficacité des trames est de $90$ %.

  **Partie A. Le réseau local**

  1. Calculer le débit total (données vidéo) qui arrive à l’enregistreur, puis le débit réellement transmis, en-têtes compris.
  2. Le lien entre le commutateur et l’enregistreur est-il suffisant à $100$ Mbit/s ? Combien de caméras au maximum pourrait-il recevoir ?
  3. Les caméras ont les adresses `192.168.50.11` à `192.168.50.18`, avec un masque $/24$. L’enregistreur peut-il avoir l’adresse `192.168.50.2` ? Et `192.168.51.2` ?

  **Partie B. Le stockage**

  4. Calculer la quantité de données vidéo enregistrées en un jour, en Go.
  5. La réglementation impose de conserver les images $30$ jours. Quelle capacité de disque faut-il, au minimum ?

  **Partie C. L’accès à distance**

  6. Le gardien veut regarder les caméras depuis son téléphone, par une connexion 4G dont le débit montant (depuis le parking) est de $10$ Mbit/s. Combien de caméras peut-il voir en même temps, en pleine qualité ?
  7. Le parking est à $15$ km du centre de surveillance, relié par fibre ($v = 2,0 \times 10^{8}$ m/s). Calculer la durée de propagation. Est-elle gênante ?

indices:
  - |
    Débit transmis $= \dfrac{\text{débit de données}}{\eta}$.
  - |
    Taille d’un jour $= \dfrac{D \times 86\,400}{8}$ octets.

correction: |
  > **1. Démarche.** On additionne les flux, puis on divise par l’efficacité.

  Données : $8 \times 4 = 32$ Mbit/s ; débit transmis : $\dfrac{32}{0,90} \approx 35,6$ Mbit/s.

  > **2. Démarche.** On compare à $100$ Mbit/s.

  $35,6 < 100$ Mbit/s : le lien suffit. Chaque caméra occupe $\dfrac{4}{0,90} \approx 4,44$ Mbit/s, donc au plus $\dfrac{100}{4,44} = 22,5$, soit $22$ caméras.

  > **3. Démarche.** On compare les adresses de réseau.

  `192.168.50.2` est dans le réseau `192.168.50.0/24`, comme les caméras : elle convient (si aucun autre appareil ne l’utilise). `192.168.51.2` est dans un autre réseau : l’enregistreur ne pourrait pas communiquer avec les caméras sans routeur.

  > **4. Démarche.** $32$ Mbit/s pendant $86\,400$ s, divisé par $8$.

  $\dfrac{32 \times 10^{6} \times 86\,400}{8} \approx 3,46 \times 10^{11}$ octets $\approx 346$ Go par jour.

  > **5. Démarche.** On multiplie par $30$.

  $346 \times 30 \approx 10\,400$ Go, soit environ $10,4$ To : un disque de $12$ To, par exemple.

  > **6. Démarche.** Débit utile de la 4G, divisé par le débit d’une caméra.

  $\dfrac{0,90 \times 10}{4} = 2,25$ : deux caméras en pleine qualité. Les enregistreurs proposent pour cela un flux secondaire, de qualité réduite.

  > **7. Démarche.** $t = \dfrac{d}{v}$.

  $t = \dfrac{15 \times 10^{3}}{2,0 \times 10^{8}} = 7,5 \times 10^{-5}$ s $= 75$ µs : négligeable devant la durée d’une image vidéo ($40$ ms à $25$ images par seconde).

  **À retenir.** Dimensionner un réseau, c’est comparer les débits à transmettre (en-têtes compris) aux débits des liaisons, et les quantités de données aux capacités de stockage.
---
