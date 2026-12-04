---
titre: Les interactions dans l’atome d’hydrogène
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - interactions-et-champs
ordre: 1

enonce: |
  Dans le modèle simple de l’atome d’hydrogène, l’électron se trouve à une distance $d = 5,3 \times 10^{-11}$ m du proton.

  Données : $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $e = 1,6 \times 10^{-19}$ C ; $m_e = 9,11 \times 10^{-31}$ kg ; $m_p = 1,67 \times 10^{-27}$ kg.

  **Partie A. Deux interactions**

  1. Quelles interactions fondamentales s’exercent entre le proton et l’électron ?
  2. Calculer la valeur de la force électrostatique exercée par le proton sur l’électron. Préciser sa direction et son sens.
  3. Calculer la valeur de la force gravitationnelle entre ces deux particules.
  4. Calculer le quotient des deux forces. Quelle interaction peut-on négliger à l’échelle de l’atome ?

  **Partie B. Le point de vue du champ**

  5. Calculer la valeur du champ électrostatique créé par le proton à l’endroit où se trouve l’électron. Représenter ce champ par un vecteur, ainsi que la force subie par l’électron.
  6. Retrouver la valeur de la force de la question 2 à partir de ce champ.
  7. Comparer ce champ à celui qui règne dans un condensateur plan de laboratoire ($U = 200$ V, $d = 2,0$ cm).

  **Partie C. Un état excité**

  8. Dans un état excité de l’atome, l’électron se trouve à une distance $4\,d$ du proton. Par combien la force électrostatique est-elle divisée ? Justifier sans calcul détaillé.

indices:
  - |
    Le proton et l’électron ont une masse et une charge : deux interactions s’exercent.
  - |
    $E = k\,\dfrac{e}{d^2}$ et $F = e\,E$ ; pour l’électron, la force est de sens opposé au champ.

correction: |
  > **1. Démarche.** On regarde les propriétés des deux particules : masse et charge.

  Les deux particules ont une masse : elles sont soumises à l’interaction **gravitationnelle**. Elles sont chargées : elles sont soumises à l’interaction **électrostatique** (électromagnétique).

  > **2. Démarche.** On applique la loi de Coulomb avec des charges $+e$ et $-e$.

  $$
  F_\text{é} = k\,\frac{e^2}{d^2} = 9,0 \times 10^{9} \times \frac{(1,6 \times 10^{-19})^2}{(5,3 \times 10^{-11})^2} = 9,0 \times 10^{9} \times \frac{2,56 \times 10^{-38}}{2,81 \times 10^{-21}} \approx 8,2 \times 10^{-8}\ \text{N}
  $$

  La force a pour direction la droite proton-électron ; elle est **attractive** (charges de signes contraires), donc dirigée de l’électron vers le proton.

  > **3. Démarche.** On applique la loi de la gravitation universelle.

  $$
  F_\text{g} = G\,\frac{m_e\,m_p}{d^2} = 6,67 \times 10^{-11} \times \frac{9,11 \times 10^{-31} \times 1,67 \times 10^{-27}}{2,81 \times 10^{-21}} \approx 3,6 \times 10^{-47}\ \text{N}
  $$

  > **4. Démarche.** On divise la force électrostatique par la force gravitationnelle.

  $$
  \frac{F_\text{é}}{F_\text{g}} \approx \frac{8,2 \times 10^{-8}}{3,6 \times 10^{-47}} \approx 2,3 \times 10^{39}
  $$

  L’interaction gravitationnelle est totalement négligeable à l’échelle de l’atome : seule compte l’interaction électrostatique.

  > **5. Démarche.** On applique l’expression du champ d’une charge ponctuelle $Q = +e$.

  $$
  E = k\,\frac{e}{d^2} = 9,0 \times 10^{9} \times \frac{1,6 \times 10^{-19}}{2,81 \times 10^{-21}} \approx 5,1 \times 10^{11}\ \text{V·m}^{-1}
  $$

  Le champ, au point où est l’électron, est radial et dirigé vers l’extérieur (du proton vers l’électron), puisque le proton est positif. La force sur l’électron, de charge négative, est de sens opposé : de l’électron vers le proton.

  > **6. Démarche.** On applique $F = |q|\,E$ avec $q = -e$.

  $$
  F = e\,E \approx 1,6 \times 10^{-19} \times 5,1 \times 10^{11} \approx 8,2 \times 10^{-8}\ \text{N}
  $$

  On retrouve bien la valeur de la question 2.

  > **7. Démarche.** On calcule le champ du condensateur avec $E = \dfrac{U}{d}$, puis on compare.

  $E_\text{cond} = \dfrac{200}{2,0 \times 10^{-2}} = 1,0 \times 10^{4}$ V·m⁻¹. Le champ dans l’atome est environ $5 \times 10^{7}$ fois plus intense.

  > **8. Démarche.** La force varie comme l’inverse du carré de la distance.

  La distance est multipliée par $4$ : la force est divisée par $4^2 = 16$.

  **À retenir.** À l’échelle de l’atome, l’interaction électrostatique domine de très loin la gravitation. Les points de vue « force » et « champ » donnent le même résultat : $F = |q|\,E$.
---
