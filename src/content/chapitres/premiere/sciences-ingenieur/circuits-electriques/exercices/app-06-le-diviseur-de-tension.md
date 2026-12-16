---
titre: Le diviseur de tension
type: application
notion: Diviseur de tension
difficulte: Moyen
ordre: 6

enonce: |
  On veut obtenir une tension de $5,0$ V à partir d’une alimentation de $12$ V, avec un diviseur de tension dont la résistance $R_2$, aux bornes de laquelle on prend la sortie, vaut $10$ kΩ.

  1. Calculer la résistance $R_1$ nécessaire.
  2. Calculer le courant qui traverse le diviseur.
  3. On branche à la sortie un appareil de résistance $10$ kΩ. Calculer la nouvelle tension de sortie. Commenter.
  4. Quelle condition doit vérifier la résistance de l’appareil branché pour que la tension de sortie reste proche de $5,0$ V ?

indices:
  - |
    $U_2 = U \times \dfrac{R_2}{R_1 + R_2}$ : on isole $R_1$.
  - |
    L’appareil branché en sortie est en parallèle avec $R_2$ : on remplace $R_2$ par $\dfrac{R_2\,R_c}{R_2 + R_c}$.

correction: |
  > **1. Démarche.** On écrit la formule du diviseur et on isole $R_1$.

  $5,0 = 12 \times \dfrac{10}{R_1 + 10}$ (en kΩ), donc $R_1 + 10 = \dfrac{120}{5,0} = 24$ et $R_1 = 14$ kΩ.

  > **2. Démarche.** $I = \dfrac{U}{R_1 + R_2}$.

  $I = \dfrac{12}{24 \times 10^{3}} = 0,50$ mA.

  > **3. Démarche.** L’appareil est en parallèle avec $R_2$ : $\dfrac{10 \times 10}{20} = 5,0$ kΩ, puis formule du diviseur.

  $U_2 = 12 \times \dfrac{5,0}{14 + 5,0} \approx 3,2$ V. La tension chute fortement : l’appareil prélève du courant, et la formule du diviseur « à vide » ne s’applique plus.

  > **4. Démarche.** L’association en parallèle reste proche de $R_2$ si la résistance branchée est bien plus grande que $R_2$.

  Il faut que la résistance de l’appareil soit très grande devant $R_2$ (par exemple plus de $100$ fois, soit $1$ MΩ). C’est le cas d’un voltmètre ou d’une entrée de microcontrôleur, mais pas d’un moteur ou d’une lampe : un diviseur de tension ne sert pas à alimenter un appareil.

  **À retenir.** Le diviseur de tension donne $U \times \dfrac{R_2}{R_1 + R_2}$ seulement si la sortie ne débite pas de courant. Il sert à produire une tension de mesure, pas à alimenter.
---
