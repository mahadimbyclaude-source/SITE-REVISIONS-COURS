---
titre: Une station météo connectée
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - information-numerique
  - puissances-et-energies
ordre: 1

enonce: |
  Une station météo isolée, alimentée par une pile, mesure toutes les $10$ minutes quatre grandeurs (température, humidité, pression, vent). Elle envoie ses mesures par radio, avec une liaison à faible débit ($250$ bit/s) mais de très longue portée.

  **Partie A. Coder les mesures**

  1. La température est mesurée de $-40$ °C à $+60$ °C, au dixième de degré. Combien de valeurs différentes faut-il coder ? Combien de bits au minimum ?
  2. Chaque grandeur est stockée sur $2$ octets, et chaque série de mesures est accompagnée d’une date codée sur $4$ octets. Calculer la taille d’une série de mesures, puis la quantité de données produite en un jour et en un an.

  **Partie B. Transmettre**

  Chaque message radio contient les données ($12$ octets pour une série) et un en-tête de $13$ octets (adresse, contrôle d’erreurs…).

  3. Calculer la durée d’émission d’un message, puis la durée totale d’émission par jour.
  4. Quelle fraction des octets émis est utile ?

  **Partie C. L’autonomie**

  L’émetteur consomme $40$ mA pendant l’émission ; le reste du temps, la station est en veille et consomme $5$ µA. La pile a une capacité de $2\,000$ mAh.

  5. Calculer la charge consommée en un jour (en mAh) pendant les émissions, puis pendant la veille.
  6. Calculer l’autonomie de la station, en jours puis en années.
  7. On décide de regrouper les $6$ séries de mesures d’une heure dans un seul message, envoyé une fois par heure (même en-tête de $13$ octets). Calculer la nouvelle autonomie. Quel est l’inconvénient de ce choix ?

indices:
  - |
    De $-40$ à $+60$ au dixième près : $100 \times 10 + 1$ valeurs. Il faut $n$ bits avec $2^n$ au moins égal à ce nombre.
  - |
    Durée d’émission $= \dfrac{\text{nombre de bits}}{250}$. Charge (en mAh) $=$ intensité (en mA) $\times$ durée (en h).

correction: |
  > **1. Démarche.** On compte les valeurs, puis on cherche la plus petite puissance de $2$ suffisante.

  $100$ °C au dixième près : $1\,001$ valeurs. $2^9 = 512$ ne suffit pas, $2^{10} = 1\,024$ suffit : $10$ bits (stockés en pratique sur $2$ octets).

  > **2. Démarche.** Taille d’une série, multipliée par le nombre de séries ($6$ par heure, $144$ par jour).

  Une série : $4 \times 2 + 4 = 12$ octets. Par jour : $144 \times 12 = 1\,728$ octets ; par an : $1\,728 \times 365 \approx 631\,000$ octets $\approx 631$ ko, une quantité très faible.

  > **3. Démarche.** $\Delta t = \dfrac{Q}{D}$, avec $Q = (12 + 13) \times 8 = 200$ bits.

  $\Delta t = \dfrac{200}{250} = 0,80$ s par message, soit $144 \times 0,80 \approx 115$ s d’émission par jour.

  > **4. Démarche.** Octets utiles sur octets émis.

  $\dfrac{12}{25} = 0,48$ : moins de la moitié des octets émis sont des mesures.

  > **5. Démarche.** Charge $=$ intensité $\times$ durée, en convertissant les durées en heures.

  Émission : $40 \times \dfrac{115,2}{3\,600} \approx 1,28$ mAh par jour. Veille : $0,005 \times 24 = 0,12$ mAh par jour.

  > **6. Démarche.** Capacité divisée par la consommation journalière.

  $\dfrac{2\,000}{1,28 + 0,12} = \dfrac{2\,000}{1,40} \approx 1\,430$ jours, soit environ $3,9$ ans.

  > **7. Démarche.** Un message par heure, de $6 \times 12 + 13 = 85$ octets.

  Durée d’un message : $\dfrac{85 \times 8}{250} = 2,72$ s, soit $24 \times 2,72 \approx 65$ s par jour. Émission : $40 \times \dfrac{65,3}{3\,600} \approx 0,73$ mAh par jour ; avec la veille, $0,85$ mAh par jour. Autonomie : $\dfrac{2\,000}{0,85} \approx 2\,370$ jours, soit environ $6,5$ ans. L’en-tête n’est plus envoyé que $24$ fois par jour au lieu de $144$. Inconvénient : les mesures arrivent avec jusqu’à une heure de retard, ce qui gêne pour une alerte (tempête, gel).

  **À retenir.** Pour un objet connecté sur pile, l’émission radio domine la consommation : on réduit la quantité de bits émis (en-têtes compris) et la durée d’émission, quitte à envoyer les données moins souvent.
---
