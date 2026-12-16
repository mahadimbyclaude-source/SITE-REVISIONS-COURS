---
titre: La durée d’un téléchargement
type: application
notion: Débit
difficulte: Facile
ordre: 5

enonce: |
  1. Combien de temps faut-il pour télécharger un fichier de $10$ Mo avec une connexion de $100$ Mbit/s, en négligeant les en-têtes ?
  2. Reprendre le calcul en tenant compte d’une efficacité de $94,5$ %.
  3. Un film de $4$ Go est téléchargé avec une connexion de $20$ Mbit/s. Calculer la durée, en minutes.
  4. Un fournisseur annonce « $1$ Gb/s ». Un utilisateur s’attend à télécharger $1$ Go par seconde. A-t-il raison ?

indices:
  - |
    $1$ octet $= 8$ bits : $10$ Mo $= 80$ Mbit.
  - |
    Avec une efficacité $\eta$, le débit utile vaut $\eta\,D$.

correction: |
  > **1. Démarche.** $t = \dfrac{Q}{D}$, en bits.

  $t = \dfrac{10 \times 10^{6} \times 8}{100 \times 10^{6}} = 0,80$ s.

  > **2. Démarche.** Débit utile $= 0,945 \times 100 = 94,5$ Mbit/s.

  $t = \dfrac{80}{94,5} \approx 0,85$ s.

  > **3. Démarche.** $4$ Go $= 32 \times 10^{9}$ bits.

  $t = \dfrac{32 \times 10^{9}}{20 \times 10^{6}} = 1\,600$ s, soit environ $27$ min.

  > **4. Démarche.** « Gb » désigne des gigabits.

  Non : $1$ Gbit/s correspond à $\dfrac{1}{8} = 0,125$ Go par seconde au mieux, un peu moins avec les en-têtes. Il faut environ $8,5$ s pour $1$ Go.

  **À retenir.** Les débits s’expriment en bits par seconde, les tailles en octets : on divise par $8$ pour passer des uns aux autres.
---
