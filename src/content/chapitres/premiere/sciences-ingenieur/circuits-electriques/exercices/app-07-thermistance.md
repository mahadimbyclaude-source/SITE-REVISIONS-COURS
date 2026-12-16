---
titre: Une thermistance dans un diviseur
type: application
notion: Diviseur de tension
difficulte: Moyen
ordre: 7

enonce: |
  Une thermistance CTN (dont la résistance diminue quand la température augmente) a les valeurs suivantes :

  | Température | $0$ °C | $25$ °C | $50$ °C |
  | --- | --- | --- | --- |
  | Résistance | $33,6$ kΩ | $10,0$ kΩ | $3,6$ kΩ |

  Elle est placée en position $R_2$ dans un diviseur de tension, avec $R_1 = 10$ kΩ, alimenté sous $5,0$ V. Un microcontrôleur mesure la tension $U_2$ aux bornes de la thermistance.

  1. Calculer $U_2$ pour chacune des trois températures.
  2. La tension $U_2$ augmente-t-elle ou diminue-t-elle quand la température augmente ?
  3. Le microcontrôleur déclenche un ventilateur quand $U_2$ descend sous $1,5$ V. Calculer la résistance de la thermistance à ce seuil. Entre quelles températures du tableau se situe-t-il ?

indices:
  - |
    $U_2 = 5,0 \times \dfrac{R_\text{CTN}}{10 + R_\text{CTN}}$, avec les résistances en kΩ.
  - |
    Au seuil, $\dfrac{R_2}{R_1 + R_2} = \dfrac{1,5}{5,0} = 0,30$.

correction: |
  > **1. Démarche.** Formule du diviseur, en kΩ.

  - $0$ °C : $U_2 = 5,0 \times \dfrac{33,6}{43,6} \approx 3,85$ V.
  - $25$ °C : $U_2 = 5,0 \times \dfrac{10}{20} = 2,50$ V.
  - $50$ °C : $U_2 = 5,0 \times \dfrac{3,6}{13,6} \approx 1,32$ V.

  > **2. Démarche.** On lit les résultats.

  $U_2$ diminue quand la température augmente, puisque la résistance de la CTN diminue.

  > **3. Démarche.** On résout $\dfrac{R_2}{10 + R_2} = 0,30$.

  $R_2 = 0,30\,(10 + R_2) \iff 0,70\,R_2 = 3,0 \iff R_2 \approx 4,3$ kΩ. Cette valeur est entre $10,0$ kΩ ($25$ °C) et $3,6$ kΩ ($50$ °C) : le seuil est entre $25$ et $50$ °C, plus près de $50$ °C.

  **À retenir.** Un capteur résistif placé dans un diviseur de tension transforme une grandeur physique en tension, que le microcontrôleur peut mesurer. On calcule le seuil en inversant la formule du diviseur.
---
