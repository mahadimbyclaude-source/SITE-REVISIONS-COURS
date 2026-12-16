---
titre: Moteur et réducteur
type: application
notion: Puissance et couple
difficulte: Moyen
ordre: 9

enonce: |
  Un moteur fournit une puissance de $1,5$ kW à $1\,450$ tr/min. Il entraîne un réducteur de rapport $k = \dfrac{1}{10}$ et de rendement $\eta = 0,95$.

  1. Calculer le couple du moteur.
  2. Calculer la fréquence de rotation et la puissance en sortie du réducteur.
  3. Calculer le couple en sortie du réducteur. Comparer au couple du moteur.
  4. Pourquoi utilise-t-on un réducteur plutôt qu’un moteur plus lent qui fournirait directement ce couple ?

indices:
  - |
    $P = C\,\omega$, avec $\omega = \dfrac{2\pi N}{60}$.
  - |
    $P_s = \eta\,P_m$ et $C_s = \dfrac{P_s}{\omega_s}$.

correction: |
  > **1. Démarche.** $C = \dfrac{P}{\omega}$.

  $\omega_m = \dfrac{2\pi \times 1\,450}{60} \approx 152$ rad·s⁻¹, donc $C_m = \dfrac{1\,500}{152} \approx 9,9$ N·m.

  > **2. Démarche.** $N_s = k\,N_m$ et $P_s = \eta\,P_m$.

  $N_s = 145$ tr/min et $P_s = 0,95 \times 1\,500 = 1\,425$ W.

  > **3. Démarche.** $C_s = \dfrac{P_s}{\omega_s}$, avec $\omega_s = 15,2$ rad·s⁻¹.

  $C_s = \dfrac{1\,425}{15,2} \approx 94$ N·m, soit $\dfrac{\eta}{k} = 9,5$ fois le couple du moteur.

  > **4. Démarche.** On compare la taille des moteurs.

  La taille (et le prix) d’un moteur dépend surtout de son couple. Un petit moteur rapide associé à un réducteur est plus compact, plus léger et moins cher qu’un gros moteur lent de même puissance.

  **À retenir.** Un réducteur divise la vitesse par $\dfrac{1}{k}$ et multiplie le couple par $\dfrac{\eta}{k}$ : la puissance se conserve, aux pertes près.
---
