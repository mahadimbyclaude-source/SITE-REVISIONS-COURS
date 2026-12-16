---
titre: La caméra de surveillance
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - information-numerique
ordre: 4

enonce: |
  Une caméra de surveillance filme en $1\,280 \times 720$ pixels, chaque pixel étant codé sur $24$ bits, à $10$ images par seconde. Elle enregistre sur une carte mémoire de $64$ Go et peut transmettre les images par le réseau mobile, avec un débit montant de $2$ Mbit/s.

  **Partie A. Le flux brut**

  1. Calculer la taille d’une image non compressée, puis le débit du flux vidéo non compressé.
  2. Ce flux peut-il être envoyé sur le réseau mobile ?

  **Partie B. Compression et stockage**

  La caméra compresse la vidéo avec un taux de compression de $200$ (le débit est divisé par $200$).

  3. Calculer le débit compressé. Peut-on regarder la vidéo en direct à distance ?
  4. Calculer la quantité de données enregistrée en un jour, et la durée d’enregistrement que permet la carte mémoire.
  5. On active la détection de mouvement : la caméra n’enregistre que lorsque quelque chose bouge, ce qui représente $10$ % du temps. Quelle durée la carte couvre-t-elle maintenant ?

  **Partie C. Les réglages**

  6. Avec la même compression, quelle est la fréquence d’images maximale compatible avec une transmission en direct ?
  7. Le propriétaire veut $30$ jours d’enregistrement sur la carte, avec la détection de mouvement, à $10$ images par seconde. Quel taux de compression minimal faut-il ?
  8. Pour la question 7, on pourrait aussi réduire la définition à $854 \times 480$ pixels. Ce réglage suffit-il, avec le taux de compression de $200$ ? Quel est son inconvénient ?

indices:
  - |
    Débit brut $=$ nombre de pixels $\times$ $24$ bits $\times$ nombre d’images par seconde. Pour comparer, exprimer tout en bit/s.
  - |
    Durée $= \dfrac{\text{capacité en bits}}{\text{débit}}$. Question 7 : le débit compressé maximal est $\dfrac{64 \times 10^{9} \times 8}{30 \times 86\,400 \times 0,10}$ bit/s.

correction: |
  > **1. Démarche.** Pixels $\times$ bits par pixel, puis $\times$ images par seconde.

  Une image : $1\,280 \times 720 \times 24 = 22\,118\,400$ bits, soit environ $2,8$ Mo. Débit : $22\,118\,400 \times 10 \approx 2,21 \times 10^{8}$ bit/s $\approx 221$ Mbit/s.

  > **2. Démarche.** On compare au débit montant.

  $221$ Mbit/s, contre $2$ Mbit/s : plus de $100$ fois trop. Impossible sans compression.

  > **3. Démarche.** On divise par $200$ et on compare à $2$ Mbit/s.

  $\dfrac{221}{200} \approx 1,1$ Mbit/s $< 2$ Mbit/s : le direct est possible.

  > **4. Démarche.** Données d’un jour $= \dfrac{D \times 86\,400}{8}$, puis capacité divisée par ce volume.

  $\dfrac{1,106 \times 10^{6} \times 86\,400}{8} \approx 11,9 \times 10^{9}$ octets $\approx 11,9$ Go par jour, et $\dfrac{64}{11,9} \approx 5,4$ jours.

  > **5. Démarche.** On n’enregistre que $10$ % du temps : le volume quotidien est divisé par $10$.

  Environ $1,19$ Go par jour, donc $\dfrac{64}{1,19} \approx 54$ jours.

  > **6. Démarche.** Le débit compressé est proportionnel au nombre d’images par seconde : $0,1106$ Mbit/s par image/s.

  $\dfrac{2}{0,1106} \approx 18,1$ : au plus $18$ images par seconde.

  > **7. Démarche.** On calcule le débit compressé maximal permis par la carte, puis le taux $= \dfrac{\text{débit brut}}{\text{débit compressé}}$.

  Temps d’enregistrement : $30 \times 86\,400 \times 0,10 = 259\,200$ s. Débit maximal : $\dfrac{64 \times 10^{9} \times 8}{259\,200} \approx 1,98$ Mbit/s. Taux minimal : $\dfrac{221}{1,98} \approx 112$. Le taux de $200$ convient donc déjà (la question 5 donnait $54$ jours).

  > **8. Démarche.** On reprend le calcul avec le nouveau nombre de pixels.

  $854 \times 480 \times 24 \times 10 \approx 98,4$ Mbit/s, soit $0,49$ Mbit/s après compression par $200$ : environ $\dfrac{64 \times 10^{9} \times 8}{0,49 \times 10^{6} \times 8\,640} \approx 120$ jours avec la détection de mouvement. Ce réglage suffit largement, mais les images sont moins détaillées : un visage ou une plaque d’immatriculation peut devenir illisible. On choisit le réglage selon l’usage : définition pour identifier, compression et détection de mouvement pour la durée.

  **À retenir.** Le débit d’une vidéo vaut pixels $\times$ bits par pixel $\times$ images par seconde ; il faut le comparer aux débits des réseaux et aux capacités de stockage, toujours dans la même unité (bits ou octets). Définition, fréquence d’images et compression sont des compromis.
---
