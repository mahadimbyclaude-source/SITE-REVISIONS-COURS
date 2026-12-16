---
titre: L’encapsulation
type: application
notion: Modèle en couches
difficulte: Moyen
ordre: 4

enonce: |
  Un message est envoyé avec TCP ($20$ octets d’en-tête), IP ($20$ octets) et Ethernet ($18$ octets, en-tête et code de contrôle compris).

  1. Dans quel ordre les en-têtes sont-ils ajoutés à l’émission ? Lequel est retiré en premier à la réception ?
  2. Calculer le nombre total d’octets transmis et l’efficacité pour $1\,000$ octets de données.
  3. Même question pour $100$ octets, puis pour $1\,460$ octets (taille maximale des données dans une trame Ethernet avec TCP).
  4. Un capteur envoie une mesure de $4$ octets dans une trame complète. Calculer l’efficacité. Que proposer pour l’améliorer ?

indices:
  - |
    En-têtes ajoutés : $20 + 20 + 18 = 58$ octets.
  - |
    $\eta = \dfrac{\text{données}}{\text{données} + 58}$.

correction: |
  > **1. Démarche.** On descend les couches à l’émission, on les remonte à la réception.

  À l’émission : TCP, puis IP, puis Ethernet. À la réception, Ethernet est retiré en premier (c’est la couche la plus basse).

  > **2. Démarche.** $1\,000 + 58 = 1\,058$ octets.

  $\eta = \dfrac{1\,000}{1\,058} \approx 94,5$ %.

  > **3. Démarche.** Même calcul.

  $100$ octets : $\eta = \dfrac{100}{158} \approx 63$ %. $1\,460$ octets : $\eta = \dfrac{1\,460}{1\,518} \approx 96$ %.

  > **4. Démarche.** $\eta = \dfrac{4}{62}$.

  $\eta \approx 6,5$ % : l’essentiel de la trame est fait d’en-têtes. On peut regrouper plusieurs mesures dans un même message, ou utiliser des protocoles plus légers (UDP, réseaux dédiés aux objets connectés).

  **À retenir.** Chaque couche ajoute un en-tête ; l’efficacité est bonne pour de gros paquets, mauvaise pour de petits messages.
---
