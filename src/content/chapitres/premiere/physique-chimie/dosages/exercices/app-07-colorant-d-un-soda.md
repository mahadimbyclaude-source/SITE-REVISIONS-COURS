---
titre: Le colorant d’un soda
type: application
notion: Dosage par étalonnage
difficulte: Moyen
ordre: 7

enonce: |
  Un soda bleu contient du bleu patenté (E131). À $640$ nm, la droite d’étalonnage obtenue avec des solutions de ce colorant a pour équation $A = 1,0 \times 10^{5} \times C$, avec $C$ en mol·L⁻¹. Le soda, dégazé, a une absorbance $A = 0,55$ (il est dans le domaine des étalons).

  Données : $M(\text{E131}) = 1\,159$ g·mol⁻¹ ; dose journalière admissible (DJA) : $5$ mg par kilogramme de masse corporelle et par jour ; une canette contient $33$ cL.

  1. Pourquoi a-t-on choisi la longueur d’onde de $640$ nm ?
  2. Calculer la concentration en quantité de matière du colorant dans le soda.
  3. En déduire sa concentration en masse, en mg·L⁻¹.
  4. Quelle masse de colorant contient une canette ?
  5. Combien de canettes une personne de $60$ kg devrait-elle boire en une journée pour atteindre la DJA ? Conclure.

indices:
  - |
    Le soda est bleu : il absorbe surtout l’orangé-rouge, vers $640$ nm. Puis $C = \dfrac{A}{k}$.
  - |
    $C_\mathrm{m} = C \times M$. La DJA de la personne vaut $5 \times 60$ mg par jour.

correction: |
  > **1. Démarche.** On relie la couleur du soda à la couleur qu’il absorbe.

  Le soda est bleu : il absorbe surtout l’orangé-rouge, vers $640$ nm. C’est la longueur d’onde $\lambda_{\max}$ du colorant, où la mesure est la plus sensible.

  > **2. Démarche.** On isole $C$ dans la loi de Beer-Lambert.

  $$
  C = \frac{A}{k} = \frac{0,55}{1,0 \times 10^{5}} = 5,5 \times 10^{-6}\ \text{mol·L}^{-1}.
  $$

  > **3. Démarche.** On multiplie par la masse molaire : $C_\mathrm{m} = C \times M$.

  $$
  C_\mathrm{m} = 5,5 \times 10^{-6} \times 1\,159 \approx 6,4 \times 10^{-3}\ \text{g·L}^{-1} = 6,4\ \text{mg·L}^{-1}.
  $$

  > **4. Démarche.** $m = C_\mathrm{m} \times V$, avec $V = 0,33$ L.

  $$
  m = 6,4 \times 0,33 \approx 2,1\ \text{mg}.
  $$

  > **5. Démarche.** On calcule la DJA de la personne, puis on la divise par la masse de colorant d’une canette.

  $$
  \text{DJA} = 5 \times 60 = 300\ \text{mg par jour}
  \qquad
  \frac{300}{2,1} \approx 1,4 \times 10^{2}\ \text{canettes}.
  $$

  Il faudrait boire environ $140$ canettes par jour : le colorant ne présente aucun risque dans une consommation normale (le sucre du soda pose bien plus de problèmes).

  **À retenir.** Le dosage par étalonnage permet de mesurer des concentrations très faibles (quelques micromoles par litre) sans détruire l’échantillon. On convertit ensuite la concentration en quantité de matière en concentration en masse avec $C_\mathrm{m} = C \times M$.
---
