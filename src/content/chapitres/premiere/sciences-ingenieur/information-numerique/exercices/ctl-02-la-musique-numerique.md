---
titre: La musique numérique
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - information-numerique
ordre: 2

enonce: |
  **Partie A. Le CD audio**

  Le son d’un CD est échantillonné à $44,1$ kHz, chaque échantillon étant codé sur $16$ bits, en stéréo.

  1. L’oreille humaine perçoit les sons jusqu’à environ $20$ kHz. La fréquence d’échantillonnage du CD est-elle adaptée ?
  2. Le convertisseur code sur $16$ bits une tension comprise entre $0$ et $2,0$ V. Calculer son quantum.
  3. Calculer le débit binaire du CD, puis la taille d’une heure de musique, en Mo.
  4. Un CD contient $700$ Mo. Calculer la durée de musique qu’il peut contenir.

  **Partie B. La musique en ligne**

  5. Un service de musique en ligne diffuse au format MP3, à $320$ kbit/s. Calculer le taux de compression par rapport au CD et la taille d’une heure de musique.
  6. Un forfait mobile permet de télécharger $100$ Go par mois. Combien d’heures de musique en MP3 peut-on écouter ?
  7. Un service « haute résolution » propose une qualité de $96$ kHz, $24$ bits, stéréo, sans compression. Calculer son débit. Combien d’heures d’écoute le forfait permet-il alors ?

  **Partie C. Un choix d’ingénieur**

  8. Le MP3 supprime les sons que l’oreille ne perçoit pas (sons très aigus, sons faibles masqués par des sons forts). Expliquer pourquoi la plupart des auditeurs ne font pas la différence avec le CD, alors que le fichier est plus de quatre fois plus petit.

indices:
  - |
    $f_e > 2\,f_\text{max}$ ; $q = \dfrac{U_\text{réf}}{2^n}$ ; $D = f_e \times n \times k$.
  - |
    Taille (en octets) $= \dfrac{D \times \Delta t}{8}$ ; durée $= \dfrac{\text{taille en bits}}{D}$.

correction: |
  > **1. Démarche.** On vérifie $f_e > 2\,f_\text{max}$.

  $2 \times 20 = 40$ kHz $< 44,1$ kHz : la condition est respectée, tous les sons audibles sont conservés.

  > **2. Démarche.** $q = \dfrac{U_\text{réf}}{2^n}$.

  $q = \dfrac{2,0}{65\,536} \approx 3,1 \times 10^{-5}$ V $\approx 31$ µV.

  > **3. Démarche.** $D = f_e \times n \times k$, puis taille $= \dfrac{D \times 3\,600}{8}$.

  $D = 44\,100 \times 16 \times 2 = 1\,411\,200$ bit/s $\approx 1,41$ Mbit/s, et une heure occupe $\dfrac{1\,411\,200 \times 3\,600}{8} \approx 635 \times 10^{6}$ octets $\approx 635$ Mo.

  > **4. Démarche.** $\Delta t = \dfrac{\text{taille en bits}}{D}$.

  $\Delta t = \dfrac{700 \times 10^{6} \times 8}{1\,411\,200} \approx 3\,970$ s, soit environ $66$ min.

  > **5. Démarche.** Rapport des débits, puis taille d’une heure.

  Taux de compression : $\dfrac{1\,411}{320} \approx 4,4$. Une heure : $\dfrac{320\,000 \times 3\,600}{8} = 144 \times 10^{6}$ octets $= 144$ Mo.

  > **6. Démarche.** Durée $= \dfrac{\text{nombre de bits}}{\text{débit}}$.

  $\dfrac{100 \times 10^{9} \times 8}{320\,000} = 2,5 \times 10^{6}$ s, soit environ $694$ h.

  > **7. Démarche.** Même méthode avec $D = 96\,000 \times 24 \times 2$.

  $D = 4\,608\,000$ bit/s $\approx 4,6$ Mbit/s, et $\dfrac{100 \times 10^{9} \times 8}{4\,608\,000} \approx 174\,000$ s, soit environ $48$ h : $14$ fois moins qu’en MP3.

  > **8. Démarche.** On relie la compression aux limites de l’audition.

  Le MP3 n’enlève que des informations que l’oreille ne perçoit pas, ou très peu : l’essentiel des $1,4$ Mbit/s du CD décrit des détails inaudibles. Le signal est donc perçu presque à l’identique, pour un débit plus de quatre fois plus faible. C’est une compression **avec pertes** : on ne peut pas retrouver exactement le signal d’origine.

  **À retenir.** Le débit d’un son numérique vaut $f_e \times n \times k$ ; la qualité (fréquence d’échantillonnage, nombre de bits) se paie en débit et en taille. La compression avec pertes réduit fortement le débit en exploitant les limites de nos sens.
---
