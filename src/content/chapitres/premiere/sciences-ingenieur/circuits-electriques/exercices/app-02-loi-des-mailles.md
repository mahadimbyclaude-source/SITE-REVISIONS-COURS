---
titre: La loi des mailles
type: application
notion: Lois des circuits
difficulte: Facile
ordre: 2

enonce: |
  1. Un générateur de $12$ V alimente une résistance et une lampe en série. On mesure $4,5$ V aux bornes de la résistance. Calculer la tension aux bornes de la lampe.
  2. On branche maintenant la lampe et un moteur **en dérivation** aux bornes du générateur de $12$ V. Quelles sont les tensions aux bornes de la lampe et du moteur ?
  3. Dans une maille, on rencontre successivement, en tournant dans le sens horaire : un générateur dont la flèche de tension ($9,0$ V) est dans le sens du parcours, puis trois récepteurs dont les flèches sont opposées au sens du parcours, avec $U_1 = 2,0$ V, $U_2$ inconnue et $U_3 = 3,5$ V. Écrire la loi des mailles et calculer $U_2$.

indices:
  - |
    En série, les tensions des récepteurs s’ajoutent pour donner celle du générateur.
  - |
    Loi des mailles : on compte $+U$ si la flèche est dans le sens du parcours, $-U$ sinon, et la somme est nulle.

correction: |
  > **1. Démarche.** Loi des mailles : $U_G = U_R + U_\text{lampe}$.

  $U_\text{lampe} = 12 - 4,5 = 7,5$ V.

  > **2. Démarche.** Des dipôles en dérivation entre les mêmes points ont la même tension.

  La lampe et le moteur sont tous les deux sous $12$ V.

  > **3. Démarche.** On parcourt la maille en comptant chaque tension avec son signe.

  $9,0 - 2,0 - U_2 - 3,5 = 0$, donc $U_2 = 3,5$ V.

  **À retenir.** La loi des mailles traduit le fait que la tension entre un point et lui-même est nulle : en série, les tensions des récepteurs s’additionnent ; en dérivation, elles sont égales.
---
