---
titre: La taille d’une image
type: application
notion: Échantillonnage et débit
difficulte: Facile
ordre: 7

enonce: |
  Une image d’écran Full HD compte $1\,920 \times 1\,080$ pixels ; chaque pixel est codé sur $3$ octets (rouge, vert, bleu).

  1. Combien de couleurs différentes un pixel peut-il prendre ?
  2. Calculer la taille de l’image non compressée, en octets, puis en Mo.
  3. Combien de temps faut-il pour la transmettre par une liaison de $100$ Mbit/s ?
  4. Une vidéo affiche $25$ images par seconde. Calculer le débit nécessaire sans compression. Commenter.

indices:
  - |
    $3$ octets $= 24$ bits, donc $2^{24}$ couleurs. Taille $=$ nombre de pixels $\times$ $3$ octets.
  - |
    Durée $= \dfrac{\text{taille en bits}}{\text{débit}}$ ; penser à multiplier les octets par $8$.

correction: |
  > **1. Démarche.** $24$ bits : $2^{24}$ combinaisons.

  $2^{24} = 16\,777\,216$, soit environ $16,8$ millions de couleurs.

  > **2. Démarche.** Nombre de pixels multiplié par $3$ octets.

  $1\,920 \times 1\,080 \times 3 = 6\,220\,800$ octets $\approx 6,2$ Mo.

  > **3. Démarche.** On convertit en bits, puis $\Delta t = \dfrac{Q}{D}$.

  $\Delta t = \dfrac{6\,220\,800 \times 8}{100 \times 10^{6}} \approx 0,50$ s.

  > **4. Démarche.** $25$ images par seconde.

  $25 \times 6,22 \times 8 \approx 1\,240$ Mbit/s, soit environ $1,2$ Gbit/s : bien plus que la plupart des connexions. Les vidéos sont donc toujours **compressées** (on élimine les informations redondantes ou peu visibles), ce qui réduit le débit d’un facteur $100$ ou plus.

  **À retenir.** Taille d’une image $=$ nombre de pixels $\times$ bits par pixel. Bits et octets diffèrent d’un facteur $8$ : les débits sont en bit/s, les tailles de fichiers en octets.
---
