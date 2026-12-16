---
titre: Adresse MAC et adresse IP
type: application
notion: Adressage
difficulte: Facile
ordre: 10

enonce: |
  La carte Wi-Fi d’un ordinateur porté par un élève a l’adresse MAC `3C:52:82:1A:F0:07`. Au lycée, l’ordinateur reçoit l’adresse IP `10.20.4.57` ; chez lui, `192.168.1.12`.

  1. Combien de bits et d’octets compte l’adresse MAC ? Combien d’adresses MAC différentes existe-t-il ?
  2. Écrire en binaire le dernier octet de l’adresse MAC.
  3. Pourquoi l’adresse MAC ne change-t-elle pas, alors que l’adresse IP change ?
  4. À quelle couche du modèle TCP/IP chaque adresse est-elle utilisée ?

indices:
  - |
    Six groupes de deux chiffres hexadécimaux ; chaque chiffre hexadécimal vaut $4$ bits.
  - |
    L’adresse MAC identifie la carte ; l’adresse IP situe l’appareil dans un réseau.

correction: |
  > **1. Démarche.** $6$ octets de $8$ bits.

  $48$ bits, soit $2^{48} \approx 2,8 \times 10^{14}$ adresses.

  > **2. Démarche.** $(07)_{16} = 7$.

  $(0000\,0111)_2$.

  > **3. Démarche.** On compare les rôles des deux adresses.

  L’adresse MAC est attribuée par le fabricant à la carte réseau : elle l’identifie, où qu’elle soit. L’adresse IP dépend du réseau auquel l’appareil est connecté (sa partie réseau doit être celle du réseau) : elle est attribuée par le réseau du lycée ou par la box de la maison.

  > **4. Démarche.** On associe chaque adresse à sa couche.

  L’adresse MAC sert à la couche d’accès au réseau (Ethernet, Wi-Fi), à l’intérieur d’un réseau local ; l’adresse IP sert à la couche internet, pour acheminer les paquets d’un réseau à l’autre.

  **À retenir.** L’adresse MAC identifie la carte réseau ; l’adresse IP situe l’appareil dans un réseau et permet le routage entre réseaux.
---
