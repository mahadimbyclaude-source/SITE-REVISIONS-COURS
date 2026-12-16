---
titre: Une liaison série
type: application
notion: Transmission de l’information
difficulte: Moyen
ordre: 9

enonce: |
  Un microcontrôleur envoie des données à un ordinateur par une liaison série à $9\,600$ bit/s. Chaque octet est envoyé dans une trame de $10$ bits : un bit de start, $8$ bits de données, un bit de stop.

  1. Combien d’octets de données la liaison transmet-elle par seconde ? Quelle fraction des bits transmis est utile ?
  2. Combien de temps faut-il pour envoyer un fichier de $1\,000$ octets ?
  3. On ajoute un bit de parité paire dans chaque trame. Que devient la durée de la question 2 ?
  4. Déterminer le bit de parité paire pour l’octet $(0100\,0001)_2$, puis pour $(0110\,0001)_2$.
  5. Le récepteur reçoit les données $(0100\,0101)_2$ avec le bit de parité $0$. Que peut-il en conclure ?

indices:
  - |
    Avec des trames de $10$ bits, on transmet $\dfrac{9\,600}{10}$ octets par seconde.
  - |
    Parité paire : on compte les $1$ des données ; le bit de parité vaut $1$ si ce nombre est impair, $0$ s’il est pair.

correction: |
  > **1. Démarche.** Chaque octet occupe $10$ bits sur la ligne.

  $\dfrac{9\,600}{10} = 960$ octets par seconde ; $\dfrac{8}{10} = 80$ % des bits sont des données.

  > **2. Démarche.** $\Delta t = \dfrac{\text{nombre d’octets}}{\text{octets par seconde}}$.

  $\Delta t = \dfrac{1\,000}{960} \approx 1,04$ s.

  > **3. Démarche.** Les trames font maintenant $11$ bits.

  $\dfrac{9\,600}{11} \approx 873$ octets par seconde, donc $\Delta t = \dfrac{1\,000}{873} \approx 1,15$ s.

  > **4. Démarche.** On compte les $1$ de l’octet.

  $(0100\,0001)_2$ contient deux $1$ : parité $0$. $(0110\,0001)_2$ contient trois $1$ : parité $1$.

  > **5. Démarche.** On compte les $1$ reçus, parité comprise.

  $(0100\,0101)_2$ contient trois $1$, et la parité vaut $0$ : le total est impair. Le récepteur sait qu’une erreur s’est produite (un bit a changé), sans savoir lequel ; il demande de renvoyer l’octet.

  **À retenir.** Une trame ajoute des bits de service (start, stop, parité) qui ralentissent la transmission des données. Le bit de parité permet de détecter une erreur portant sur un bit.
---
