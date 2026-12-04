---
titre: Le cuivre d’un laiton
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - dosages
  - oxydo-reduction
  - quantite-de-matiere
ordre: 4

enonce: |
  Le laiton est un alliage de cuivre et de zinc. On dissout un échantillon de laiton de masse $m = 0,500$ g dans de l’acide nitrique, puis on complète à $V = 100,0$ mL avec de l’eau distillée. Le cuivre est alors sous forme d’ions $\mathrm{Cu^{2+}}$, bleus ; le zinc sous forme d’ions $\mathrm{Zn^{2+}}$, incolores.

  Données : $M(\mathrm{Cu}) = 63,5$ g·mol⁻¹ ; couples $\couple{Cu^{2+}}{Cu}$ et $\couple{NO_3^-}{NO}$ ; un laiton courant contient entre $60$ % et $70$ % de cuivre en masse.

  **Partie A. La dissolution**

  1. Écrire la demi-équation du couple $\couple{NO_3^-}{NO}$ en milieu acide.
  2. En déduire l’équation de l’oxydation du cuivre par les ions nitrate.

  **Partie B. Le dosage**

  À $800$ nm, des solutions étalons d’ions $\mathrm{Cu^{2+}}$ donnent une droite d’étalonnage d’équation $A = 0,0120 \times C$, avec $C$ en mmol·L⁻¹, valable jusqu’à $A = 0,80$. La solution obtenue à partir du laiton a une absorbance $A = 0,60$.

  3. Pourquoi les ions $\mathrm{Zn^{2+}}$ ne gênent-ils pas le dosage ?
  4. Pourquoi mesure-t-on à $800$ nm ?
  5. Calculer la concentration en ions $\mathrm{Cu^{2+}}$ de la solution, puis la quantité de cuivre dans l’échantillon.
  6. En déduire la masse de cuivre et le pourcentage massique de cuivre dans le laiton. Le résultat est-il cohérent ?

indices:
  - |
    $\mathrm{NO_3^-} + 4\,\mathrm{H^+} + 3\,\mathrm{e^-} = \mathrm{NO} + 2\,\mathrm{H_2O}$ : le cuivre cède $2$ électrons, l’ion nitrate en capte $3$ ; échange $6$ électrons.
  - |
    $C = \dfrac{A}{k}$ (en mmol·L⁻¹), puis $n = C \times V$ avec $V$ en litres, et enfin $m = n \times M$.

correction: |
  > **1. Démarche.** Méthode en milieu acide : azote ajusté, oxygène avec $\mathrm{H_2O}$, hydrogène avec $\mathrm{H^+}$, charges avec $\mathrm{e^-}$.

  $$
  \mathrm{NO_3^-} + 4\,\mathrm{H^+} + 3\,\mathrm{e^-} = \mathrm{NO} + 2\,\mathrm{H_2O}
  $$

  > **2. Démarche.** Le cuivre est oxydé ($2$ électrons), l’ion nitrate réduit ($3$ électrons) : on multiplie par $3$ et par $2$.

  $$
  \begin{aligned}
  \mathrm{Cu} &\to \mathrm{Cu^{2+}} + 2\,\mathrm{e^-} \qquad (\times 3) \\
  \mathrm{NO_3^-} + 4\,\mathrm{H^+} + 3\,\mathrm{e^-} &\to \mathrm{NO} + 2\,\mathrm{H_2O} \qquad (\times 2)
  \end{aligned}
  $$

  $$
  3\,\mathrm{Cu} + 2\,\mathrm{NO_3^-} + 8\,\mathrm{H^+} \to 3\,\mathrm{Cu^{2+}} + 2\,\mathrm{NO} + 4\,\mathrm{H_2O}
  $$

  Charges : $-2 + 8 = +6$ à gauche, $3 \times 2 = +6$ à droite.

  > **3. Démarche.** On se demande si les ions zinc absorbent la lumière.

  Les ions $\mathrm{Zn^{2+}}$ sont incolores : ils n’absorbent pas dans le visible et ne modifient pas l’absorbance mesurée. Seuls les ions $\mathrm{Cu^{2+}}$ contribuent à $A$.

  > **4. Démarche.** On relie la couleur des ions cuivre à la radiation qu’ils absorbent.

  Les ions $\mathrm{Cu^{2+}}$ sont bleus : ils absorbent le rouge, avec un maximum vers $800$ nm. C’est là que la mesure est la plus sensible.

  > **5. Démarche.** $A = 0,60$ est dans le domaine de validité : $C = \dfrac{A}{k}$, puis $n = C \times V$.

  $$
  C = \frac{0,60}{0,0120} = 50\ \text{mmol·L}^{-1} = 5,0 \times 10^{-2}\ \text{mol·L}^{-1}
  \qquad
  n(\mathrm{Cu}) = 5,0 \times 10^{-2} \times 0,1000 = 5,0 \times 10^{-3}\ \text{mol}.
  $$

  Tout le cuivre de l’échantillon est passé en solution sous forme d’ions $\mathrm{Cu^{2+}}$ : la quantité de cuivre dans le laiton est la même.

  > **6. Démarche.** $m = n \times M$, puis pourcentage $= \dfrac{m(\mathrm{Cu})}{m} \times 100$.

  $$
  m(\mathrm{Cu}) = 5,0 \times 10^{-3} \times 63,5 \approx 0,32\ \text{g}
  \qquad
  \frac{0,32}{0,500} \times 100 \approx 64\ \%.
  $$

  Le laiton contient environ $64$ % de cuivre en masse, une valeur comprise entre $60$ % et $70$ % : le résultat est cohérent.

  **À retenir.** Une espèce incolore ne gêne pas un dosage spectrophotométrique. On remonte de l’absorbance à la concentration, puis à la quantité et à la masse, pour finir par une composition en pourcentage.
---
