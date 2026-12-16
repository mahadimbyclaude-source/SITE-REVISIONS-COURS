---
titre: Écrire une adresse IP
type: application
notion: Adressage IPv4
difficulte: Facile
ordre: 1

enonce: |
  1. Écrire en binaire l’adresse IPv4 `192.168.10.5`.
  2. Combien d’octets et de bits compte une adresse IPv4 ? Combien d’adresses différentes existe-t-il ?
  3. L’adresse `192.168.300.4` est-elle valide ? Justifier.
  4. Une adresse IPv6 compte $128$ bits. Combien de fois y a-t-il plus d’adresses IPv6 que d’adresses IPv4 ?

indices:
  - |
    Chaque nombre de la notation décimale pointée est un octet, compris entre $0$ et $255$.
  - |
    Le rapport vaut $\dfrac{2^{128}}{2^{32}} = 2^{96}$.

correction: |
  > **1. Démarche.** On convertit chaque octet en binaire, sur $8$ bits.

  $192 = (1100\,0000)_2$, $168 = (1010\,1000)_2$, $10 = (0000\,1010)_2$, $5 = (0000\,0101)_2$ : l’adresse s’écrit `11000000.10101000.00001010.00000101`.

  > **2. Démarche.** Quatre octets de $8$ bits.

  $4$ octets, soit $32$ bits, donc $2^{32} \approx 4,3 \times 10^{9}$ adresses (environ $4,3$ milliards, moins que le nombre d’appareils connectés).

  > **3. Démarche.** Un octet ne dépasse pas $255$.

  Non : $300 > 255$ ne tient pas sur un octet.

  > **4. Démarche.** Rapport des nombres d’adresses.

  $2^{96} \approx 7,9 \times 10^{28}$ fois plus.

  **À retenir.** Une adresse IPv4 est formée de $4$ octets ($32$ bits), chacun écrit en décimal entre $0$ et $255$.
---
