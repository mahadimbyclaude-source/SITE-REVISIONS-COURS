---
titre: L’incertitude sur un titrage
type: application
notion: Équivalence
difficulte: Moyen
ordre: 9

enonce: |
  On titre $V_A = 10,00$ mL d’une solution d’acide par la soude à $c_B = 0,100$ mol·L⁻¹ ; $V_E = 12,0$ mL. Les incertitudes-types sont : $u(V_A) = 0,02$ mL (pipette jaugée), $u(c_B) = 0,001$ mol·L⁻¹, $u(V_E) = 0,1$ mL.

  1. Calculer $c_A$.
  2. L’incertitude relative sur $c_A$ s’obtient par $\dfrac{u(c_A)}{c_A} = \sqrt{\left(\dfrac{u(V_E)}{V_E}\right)^2 + \left(\dfrac{u(c_B)}{c_B}\right)^2 + \left(\dfrac{u(V_A)}{V_A}\right)^2}$. La calculer.
  3. Écrire le résultat avec son incertitude. Quel terme pèse le plus ? Comment réduire l’incertitude ?

indices:
  - |
    Calculer séparément les trois rapports.
  - |
    On arrondit l’incertitude à un ou deux chiffres significatifs, puis le résultat à la même décimale.

correction: |
  > **1. Démarche.** $c_A = \dfrac{c_B\,V_E}{V_A}$.

  $c_A = \dfrac{0,100 \times 12,0}{10,00} = 0,120$ mol·L⁻¹.

  > **2. Démarche.** Trois rapports : $\dfrac{0,1}{12,0} \approx 0,83$ % ; $\dfrac{0,001}{0,100} = 1,0$ % ; $\dfrac{0,02}{10,00} = 0,2$ %.

  $\dfrac{u(c_A)}{c_A} = \sqrt{0,83^2 + 1,0^2 + 0,2^2} \approx 1,3$ %.

  > **3. Démarche.** $u(c_A) = 0,013 \times 0,120$.

  $u(c_A) \approx 0,002$ mol·L⁻¹, donc $c_A = (0,120 \pm 0,002)$ mol·L⁻¹. La concentration de la soude pèse le plus, puis la lecture de $V_E$ : on peut utiliser une soude mieux connue (elle-même titrée), et un volume équivalent plus grand (en prélevant plus de solution titrée), pour réduire l’incertitude relative sur $V_E$.

  **À retenir.** Les incertitudes relatives se combinent « en quadrature » ; c’est la plus grande qui fixe la précision du résultat.
---
