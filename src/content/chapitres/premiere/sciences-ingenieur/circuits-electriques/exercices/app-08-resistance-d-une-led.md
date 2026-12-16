---
titre: Résistance de protection d’une LED
type: application
notion: Loi d’Ohm
difficulte: Facile
ordre: 8

enonce: |
  1. Une LED rouge ($2,0$ V, $20$ mA) est alimentée par une sortie de microcontrôleur de $5,0$ V. Calculer la résistance de protection.
  2. Une LED blanche ($3,2$ V) doit être parcourue par $15$ mA sous $5,0$ V. Calculer la résistance, puis la puissance qu’elle dissipe.
  3. On branche trois LED blanches **en série** avec une seule résistance, sous $12$ V, à $15$ mA. Calculer la résistance nécessaire.
  4. Pourquoi ne peut-on pas brancher directement une LED sur l’alimentation, sans résistance ?

indices:
  - |
    Loi des mailles : $U_\text{alim} = U_\text{LED} + R\,I$, donc $R = \dfrac{U_\text{alim} - U_\text{LED}}{I}$.
  - |
    Trois LED en série : leurs tensions s’ajoutent.

correction: |
  > **1. Démarche.** $R = \dfrac{U_\text{alim} - U_\text{LED}}{I}$.

  $R = \dfrac{5,0 - 2,0}{0,020} = 150$ Ω.

  > **2. Démarche.** Même formule, puis $P = R\,I^2$ (ou $U_R \times I$).

  $R = \dfrac{5,0 - 3,2}{0,015} = 120$ Ω, et $P = 1,8 \times 0,015 = 0,027$ W $= 27$ mW.

  > **3. Démarche.** Tension des trois LED : $3 \times 3,2 = 9,6$ V.

  $R = \dfrac{12 - 9,6}{0,015} = 160$ Ω.

  > **4. Démarche.** La tension d’une LED reste presque constante : rien ne limiterait le courant.

  Sans résistance, la tension imposée par l’alimentation serait supérieure à la tension de la LED ; le courant deviendrait très grand et détruirait la LED. La résistance absorbe la différence de tension et fixe le courant.

  **À retenir.** Une LED se branche toujours avec une résistance en série : $R = \dfrac{U_\text{alim} - U_\text{LED}}{I}$.
---
