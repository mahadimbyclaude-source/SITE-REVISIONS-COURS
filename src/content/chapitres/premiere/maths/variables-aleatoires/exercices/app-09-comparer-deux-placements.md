---
titre: Comparer deux placements
type: application
notion: Variance et écart-type
difficulte: Moyen
ordre: 9

enonce: |
  Une banque propose deux placements pour une somme de $1\,000$ € bloquée pendant un an. Le gain $A$ (en euros) du placement prudent et le gain $B$ du placement dynamique dépendent de la conjoncture économique :

  | Conjoncture | mauvaise | moyenne | bonne |
  | --- | --- | --- | --- |
  | Gain $A$ (€) | $-50$ | $30$ | $60$ |
  | Probabilité | $0,1$ | $0,6$ | $0,3$ |

  | Conjoncture | mauvaise | moyenne | bonne |
  | --- | --- | --- | --- |
  | Gain $B$ (€) | $-200$ | $40$ | $170$ |
  | Probabilité | $0,2$ | $0,5$ | $0,3$ |

  1. Calculer $E(A)$ et $E(B)$. Peut-on départager les deux placements avec l’espérance ?
  2. Calculer $V(A)$ et $V(B)$, puis les écarts-types, arrondis à l’euro.
  3. Quel placement conseiller à une personne qui ne veut pas prendre de risque ? Calculer aussi, pour chaque placement, la probabilité de perdre de l’argent.

indices:
  - |
    Les deux espérances sont égales : c’est l’écart-type qui fera la différence. Utilise $V = E\left(X^2\right) - E(X)^2$.
  - |
    $E\left(A^2\right) = 0,1 \times 2\,500 + 0,6 \times 900 + 0,3 \times 3\,600$. Plus l’écart-type est grand, plus le gain est dispersé, donc incertain.

correction: |
  > **1. Démarche.** On calcule les deux espérances, qui donnent le gain moyen de chaque placement à long terme.

  $$
  E(A) = 0,1 \times (-50) + 0,6 \times 30 + 0,3 \times 60 = -5 + 18 + 18 = 31,
  $$

  $$
  E(B) = 0,2 \times (-200) + 0,5 \times 40 + 0,3 \times 170 = -40 + 20 + 51 = 31.
  $$

  Les deux placements rapportent en moyenne $31$ € : l’espérance ne permet pas de les départager.

  > **2. Démarche.** On mesure la dispersion des gains avec la formule de König-Huygens, puis on prend les racines carrées.

  $E\left(A^2\right) = 0,1 \times 2\,500 + 0,6 \times 900 + 0,3 \times 3\,600 = 250 + 540 + 1\,080 = 1\,870$, donc $V(A) = 1\,870 - 31^2 = 1\,870 - 961 = 909$ et $\sigma(A) = \sqrt{909} \approx 30$ €.

  $E\left(B^2\right) = 0,2 \times 40\,000 + 0,5 \times 1\,600 + 0,3 \times 28\,900 = 8\,000 + 800 + 8\,670 = 17\,470$, donc $V(B) = 17\,470 - 961 = 16\,509$ et $\sigma(B) = \sqrt{16\,509} \approx 128$ €.

  > **3. Démarche.** À espérance égale, le placement le moins risqué est celui dont l’écart-type est le plus petit. On complète avec la probabilité d’un gain négatif.

  L’écart-type de $B$ est environ quatre fois plus grand que celui de $A$ : les gains de $B$ s’écartent beaucoup plus de la moyenne, dans les deux sens. On conseille le placement $A$ à une personne prudente.

  De plus, $P(A < 0) = 0,1$ (perte de $50$ € au plus) et $P(B < 0) = 0,2$ (perte de $200$ €) : le placement $B$ fait perdre de l’argent deux fois plus souvent, et beaucoup plus.

  **À retenir.** L’espérance donne le gain moyen, l’écart-type mesure le risque. Deux variables de même espérance se comparent par leurs écarts-types : le plus petit correspond aux valeurs les moins dispersées.
---
