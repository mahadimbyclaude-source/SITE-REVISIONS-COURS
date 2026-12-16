---
titre: Échantillonner la voix
type: application
notion: Échantillonnage et débit
difficulte: Moyen
ordre: 6

enonce: |
  Pour le téléphone, on considère que la voix ne contient pas de fréquences utiles au-delà de $3,4$ kHz.

  1. Quelle condition doit vérifier la fréquence d’échantillonnage ? La fréquence choisie pour le téléphone, $8$ kHz, convient-elle ?
  2. Calculer la durée entre deux échantillons.
  3. Chaque échantillon est codé sur $8$ bits, sur une seule voie. Calculer le débit binaire produit.
  4. Calculer la taille, en ko, d’un message vocal d’une minute.
  5. Pourquoi la musique, qui contient des fréquences jusqu’à $20$ kHz, ne peut-elle pas être échantillonnée à $8$ kHz ?

indices:
  - |
    Condition : $f_e > 2\,f_\text{max}$. Durée entre deux échantillons : $T_e = \dfrac{1}{f_e}$.
  - |
    $D = f_e \times n \times k$ ; taille $= D \times \Delta t$, à diviser par $8$ pour des octets.

correction: |
  > **1. Démarche.** $f_e > 2\,f_\text{max}$.

  Il faut $f_e > 2 \times 3,4 = 6,8$ kHz : $8$ kHz convient.

  > **2. Démarche.** $T_e = \dfrac{1}{f_e}$.

  $T_e = \dfrac{1}{8\,000} = 1,25 \times 10^{-4}$ s $= 125$ µs.

  > **3. Démarche.** $D = f_e \times n \times k$.

  $D = 8\,000 \times 8 \times 1 = 64\,000$ bit/s $= 64$ kbit/s.

  > **4. Démarche.** Nombre de bits en $60$ s, divisé par $8$.

  $\dfrac{64\,000 \times 60}{8} = 480\,000$ octets $= 480$ ko.

  > **5. Démarche.** On applique la condition à $f_\text{max} = 20$ kHz.

  Il faudrait $f_e > 40$ kHz. À $8$ kHz, les sons aigus seraient mal reconstruits (déformés) : c’est pourquoi le son du téléphone paraît « étouffé », et pourquoi le CD utilise $44,1$ kHz.

  **À retenir.** La fréquence d’échantillonnage doit dépasser le double de la plus grande fréquence du signal ; le débit vaut $f_e \times n \times k$.
---
