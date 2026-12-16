---
titre: Sont-ils dans le même réseau ?
type: application
notion: Masque de sous-réseau
difficulte: Moyen
ordre: 2

enonce: |
  1. Calculer l’adresse du réseau de `192.168.1.37/24`, puis son adresse de diffusion.
  2. Les appareils `192.168.1.37/24` et `192.168.2.5/24` peuvent-ils communiquer sans routeur ?
  3. Calculer l’adresse du réseau de `172.16.5.200/26` et celle de `172.16.5.130/26`. Ces deux appareils sont-ils dans le même réseau ?
  4. Écrire le masque $/26$ en décimal pointé.

indices:
  - |
    Avec $/24$, les trois premiers octets forment l’adresse du réseau. Avec $/26$, il faut faire le ET sur le dernier octet.
  - |
    Le masque $/26$ a $26$ bits à $1$ : $8 + 8 + 8 + 2$.

correction: |
  > **1. Démarche.** Masque `255.255.255.0` : on garde les trois premiers octets.

  Réseau : `192.168.1.0` ; diffusion : `192.168.1.255`.

  > **2. Démarche.** On compare les adresses de réseau.

  `192.168.1.0` et `192.168.2.0` sont différentes : les deux appareils doivent passer par un routeur.

  > **3. Démarche.** ET du dernier octet avec $192 = (1100\,0000)_2$.

  $200 = (1100\,1000)_2$ donne $(1100\,0000)_2 = 192$ ; $130 = (1000\,0010)_2$ donne $(1000\,0000)_2 = 128$. Réseaux `172.16.5.192` et `172.16.5.128` : ils sont différents.

  > **4. Démarche.** Le dernier octet a deux bits à $1$ : $(1100\,0000)_2 = 192$.

  `255.255.255.192`.

  **À retenir.** Deux appareils sont dans le même réseau si le ET de leur adresse avec le masque donne le même résultat.
---
