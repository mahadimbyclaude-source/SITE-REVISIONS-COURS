---
titre: La bouillie bordelaise
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - methodes-physiques-d-analyse
ordre: 1

enonce: |
  La bouillie bordelaise, utilisée pour traiter la vigne, contient du cuivre. Son étiquette annonce $20$ % de cuivre en masse. Pour le vérifier, on dissout $2,0$ g de bouillie dans de l’acide ; tout le cuivre passe en solution sous forme d’ions $\mathrm{Cu^{2+}}$, bleus. On complète à $100,0$ mL : c’est la solution $S$.

  **Partie A. L’étalonnage**

  On mesure l’absorbance de solutions étalons de sulfate de cuivre à $800$ nm :

  | $C$ (mmol·L⁻¹) | $10$ | $20$ | $30$ | $40$ | $50$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,12$ | $0,24$ | $0,36$ | $0,48$ | $0,60$ |

  1. Pourquoi mesure-t-on l’absorbance à $800$ nm, alors que la solution est bleue ?
  2. Montrer que la loi de Beer-Lambert est vérifiée et donner la valeur de $k$.

  **Partie B. La mesure**

  La solution $S$ est trop absorbante ; on la dilue $2$ fois. La solution obtenue a une absorbance de $0,37$.

  3. Calculer la concentration en ions $\mathrm{Cu^{2+}}$ de la solution $S$.
  4. En déduire la masse de cuivre dans l’échantillon ($M(\mathrm{Cu}) = 63,5$ g·mol⁻¹), puis le pourcentage massique de cuivre. Conclure.

  **Partie C. Les incertitudes**

  5. L’incertitude relative sur le résultat est estimée à $5$ %. Écrire le résultat sous la forme $p \pm u(p)$ et le comparer à la valeur annoncée.

indices:
  - |
    Une solution bleue absorbe dans le rouge et le proche infrarouge.
  - |
    $C_S = 2 \times \dfrac{A}{k}$ ; $n = C_S \times V$ ; $m = n \times M$.

correction: |
  > **1. Démarche.** Couleur perçue et couleur absorbée.

  Les ions $\mathrm{Cu^{2+}}$ paraissent bleus parce qu’ils absorbent le rouge : leur maximum d’absorption est vers $800$ nm, où la mesure est la plus sensible.

  > **2. Démarche.** Rapport $\dfrac{A}{C}$.

  $\dfrac{A}{C} = 0,012$ L·mmol⁻¹ pour tous les étalons : $A = k\,C$ avec $k = 0,012$ L·mmol⁻¹.

  > **3. Démarche.** $C = \dfrac{A}{k}$, puis $\times 2$.

  $C_\text{dil} = \dfrac{0,37}{0,012} \approx 30,8$ mmol·L⁻¹, donc $C_S \approx 61,7$ mmol·L⁻¹.

  > **4. Démarche.** $n = C_S\,V$, $m = n\,M$, puis $p = \dfrac{m}{2,0}$.

  $n = 61,7 \times 10^{-3} \times 0,1000 \approx 6,17 \times 10^{-3}$ mol, $m \approx 6,17 \times 10^{-3} \times 63,5 \approx 0,39$ g, et $p = \dfrac{0,39}{2,0} \approx 20$ %. L’indication de l’étiquette est vérifiée.

  > **5. Démarche.** $u(p) = 0,05 \times p$.

  $p = (19,6 \pm 1,0)$ % : la valeur annoncée ($20$ %) est dans l’intervalle.

  **À retenir.** Un dosage spectrophotométrique : étalonnage au maximum d’absorption, mesure dans le domaine des étalons (après dilution si besoin), puis retour à l’échantillon par les quantités de matière.
---
