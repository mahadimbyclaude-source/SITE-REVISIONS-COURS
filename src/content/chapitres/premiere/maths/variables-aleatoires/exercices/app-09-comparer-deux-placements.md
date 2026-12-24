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

  **Étape 1 : espérance de $A$.**

  $$
  \begin{aligned}
  E(A) &= -50 \times 0{,}1 + 30 \times 0{,}6 + 60 \times 0{,}3 \\
  &= -5 + 18 + 18 \\
  &= 31.
  \end{aligned}
  $$

  **Étape 2 : espérance de $B$.**

  $$
  \begin{aligned}
  E(B) &= -200 \times 0{,}2 + 40 \times 0{,}5 + 170 \times 0{,}3 \\
  &= -40 + 20 + 51 \\
  &= 31.
  \end{aligned}
  $$

  **Conclusion.** Les deux placements rapportent en moyenne $31$ € : l’espérance ne permet pas de les départager.

  > **2. Démarche.** On mesure la dispersion des gains avec la formule de König-Huygens, puis on prend les racines carrées.

  **Étape 1 : variance de $A$.** On calcule d’abord la moyenne pondérée des carrés :

  $$
  \begin{aligned}
  E\left(A^2\right) &= (-50)^2 \times 0{,}1 + 30^2 \times 0{,}6 + 60^2 \times 0{,}3 \\
  &= 2\,500 \times 0{,}1 + 900 \times 0{,}6 + 3\,600 \times 0{,}3 \\
  &= 250 + 540 + 1\,080 \\
  &= 1\,870.
  \end{aligned}
  $$

  Donc, d’après la formule de König-Huygens :

  $$
  \begin{aligned}
  V(A) &= E\left(A^2\right) - \left(E(A)\right)^2 \\
  &= 1\,870 - 31^2 \\
  &= 1\,870 - 961 \\
  &= 909.
  \end{aligned}
  $$

  **Étape 2 : variance de $B$.** De la même façon :

  $$
  \begin{aligned}
  E\left(B^2\right) &= (-200)^2 \times 0{,}2 + 40^2 \times 0{,}5 + 170^2 \times 0{,}3 \\
  &= 40\,000 \times 0{,}2 + 1\,600 \times 0{,}5 + 28\,900 \times 0{,}3 \\
  &= 8\,000 + 800 + 8\,670 \\
  &= 17\,470,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  V(B) &= 17\,470 - 31^2 \\
  &= 17\,470 - 961 \\
  &= 16\,509.
  \end{aligned}
  $$

  **Étape 3 : écarts-types.** On prend les racines carrées :

  $$
  \sigma(A) = \sqrt{909} \approx 30
  $$

  et

  $$
  \sigma(B) = \sqrt{16\,509} \approx 128.
  $$

  **Conclusion.** L’écart-type est d’environ $30$ € pour le placement $A$ et d’environ $128$ € pour le placement $B$.

  > **3. Démarche.** À espérance égale, le placement le moins risqué est celui dont l’écart-type est le plus petit. On complète avec la probabilité d’un gain négatif.

  **Étape 1 : comparaison des écarts-types.** Celui de $B$ est environ quatre fois plus grand que celui de $A$ : les gains de $B$ s’écartent beaucoup plus de la moyenne ($31$ €), dans les deux sens.

  **Étape 2 : probabilité de perdre de l’argent.** On perd de l’argent quand le gain est négatif, ce qui n’arrive que si la conjoncture est mauvaise :

  - $P(A < 0) = P(A = -50) = 0{,}1$, et la perte est alors de $50$ € ;
  - $P(B < 0) = P(B = -200) = 0{,}2$, et la perte est alors de $200$ €.

  Le placement $B$ fait perdre de l’argent deux fois plus souvent, et quatre fois plus à chaque fois.

  **Conclusion.** À une personne qui ne veut pas prendre de risque, on conseille le placement $A$ : il rapporte autant en moyenne, avec un risque bien plus faible.

  **À retenir.** L’espérance donne le gain moyen, l’écart-type mesure le risque. Deux variables de même espérance se comparent par leurs écarts-types : le plus petit correspond aux valeurs les moins dispersées.
---
