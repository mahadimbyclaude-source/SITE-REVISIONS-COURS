---
titre: Un train d’engrenages
type: application
notion: Engrenages
difficulte: Moyen
ordre: 8

enonce: |
  Un moteur tourne à $3\,000$ tr/min. Il entraîne un réducteur à deux étages :

  - premier engrenage : pignon moteur de $Z_1 = 12$ dents, roue de $Z_2 = 48$ dents ;
  - second engrenage, sur le même arbre que la roue $Z_2$ : pignon de $Z_3 = 15$ dents, roue de sortie de $Z_4 = 60$ dents.

  1. Calculer le rapport de transmission de chaque étage, puis le rapport global.
  2. Calculer la fréquence de rotation de l’arbre de sortie.
  3. L’arbre de sortie tourne-t-il dans le même sens que le moteur ? Justifier.
  4. On veut obtenir $125$ tr/min en sortie, en changeant seulement la roue $Z_4$. Combien de dents doit-elle avoir ?

indices:
  - |
    Pour un engrenage, $k = \dfrac{Z_\text{menante}}{Z_\text{menée}}$. Pour un train, on multiplie les rapports.
  - |
    Chaque engrenage extérieur inverse le sens de rotation.

correction: |
  > **1. Démarche.** $k = \dfrac{Z_\text{menante}}{Z_\text{menée}}$ pour chaque étage, puis le produit.

  $k_1 = \dfrac{12}{48} = \dfrac{1}{4}$, $k_2 = \dfrac{15}{60} = \dfrac{1}{4}$, et $k = k_1 \times k_2 = \dfrac{1}{16}$.

  > **2. Démarche.** $N_\text{sortie} = k \times N_\text{moteur}$.

  $N_\text{sortie} = \dfrac{3\,000}{16} = 187,5$ tr/min.

  > **3. Démarche.** On compte les inversions de sens.

  Chaque engrenage inverse le sens : deux inversions se compensent. L’arbre de sortie tourne dans le même sens que le moteur.

  > **4. Démarche.** On calcule le rapport global voulu, puis le rapport nécessaire au second étage.

  Il faut $k = \dfrac{125}{3\,000} = \dfrac{1}{24}$, donc $k_2 = \dfrac{k}{k_1} = \dfrac{4}{24} = \dfrac{1}{6}$. Avec $Z_3 = 15$ : $Z_4 = 6 \times 15 = 90$ dents.

  **À retenir.** Rapport d’un engrenage : $\dfrac{Z_\text{menante}}{Z_\text{menée}}$ ; rapport d’un train : produit des rapports ; le sens s’inverse à chaque engrenage extérieur.
---
