---
titre: Le monte-charge
type: application
notion: Stockage de l’énergie et autonomie
difficulte: Moyen
ordre: 12

enonce: |
  Un monte-charge élève une charge de $300$ kg d’une hauteur de $9$ m en $15$ s, à vitesse constante. On prend $g = 9,81$ N·kg⁻¹.

  1. Calculer l’énergie potentielle de pesanteur gagnée par la charge.
  2. En déduire la puissance utile du monte-charge.
  3. Calculer la vitesse de la charge, puis retrouver la puissance utile avec $P = F \times v$.
  4. Le rendement global du monte-charge (moteur, réducteur, câble) vaut $0,60$. Calculer la puissance électrique absorbée, puis l’énergie électrique consommée par une montée, en Wh.
  5. Le monte-charge fait $80$ montées de ce type par jour. Calculer sa consommation journalière en kWh.

indices:
  - |
    $E_{pp} = m\,g\,h$. La puissance utile est l’énergie fournie divisée par la durée : $P_u = \dfrac{E_{pp}}{\Delta t}$.
  - |
    $v = \dfrac{h}{\Delta t}$ et, à vitesse constante, $F = m\,g$. Puis $P_a = \dfrac{P_u}{\eta}$ et $E = P_a \times \Delta t$.

correction: |
  > **1. Démarche.** La charge monte de $h = 9$ m : elle gagne l’énergie potentielle de pesanteur $E_{pp} = m\,g\,h$.

  $E_{pp} = 300 \times 9,81 \times 9 = 26\,487$ J $\approx 26,5$ kJ.

  > **2. Démarche.** Cette énergie est fournie en $15$ s : la puissance utile est l’énergie divisée par la durée.

  $P_u = \dfrac{26\,487}{15} \approx 1\,766$ W, soit environ $1,77$ kW.

  > **3. Démarche.** À vitesse constante, la force du câble est égale au poids ; la vitesse est la hauteur divisée par la durée.

  $v = \dfrac{9}{15} = 0,6$ m·s⁻¹ et $F = m\,g = 300 \times 9,81 = 2\,943$ N, donc $P_u = F \times v = 2\,943 \times 0,6 \approx 1\,766$ W. On retrouve bien le même résultat.

  > **4. Démarche.** On remonte la chaîne avec le rendement global, puis on calcule l’énergie absorbée pendant les $15$ s de la montée.

  $P_a = \dfrac{1\,766}{0,60} \approx 2\,943$ W. Énergie par montée : $E = 2\,943 \times 15 \approx 44\,145$ J, soit $\dfrac{44\,145}{3\,600} \approx 12,3$ Wh.

  > **5. Démarche.** On multiplie l’énergie d’une montée par le nombre de montées.

  $80 \times 12,3 \approx 981$ Wh, soit environ $0,98$ kWh par jour.

  **À retenir.** Soulever une masse $m$ d’une hauteur $h$ demande au moins l’énergie $m\,g\,h$. À vitesse constante, la puissance utile vaut $m\,g\,v$ ; la puissance absorbée est plus grande, car il faut diviser par le rendement.
---
