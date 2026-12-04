---
titre: Des satellites autour de la Terre
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - interactions-et-champs
ordre: 3

enonce: |
  La Station spatiale internationale (ISS), de masse $m = 4,2 \times 10^{5}$ kg, tourne autour de la Terre à l’altitude $h = 400$ km. Un satellite géostationnaire de télécommunications, de masse $m' = 3,0$ t, est placé à l’altitude $h' = 35\,800$ km.

  Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $M_\mathrm{T} = 5,97 \times 10^{24}$ kg ; $R_\mathrm{T} = 6,37 \times 10^{3}$ km ; $M_\mathrm{L} = 7,35 \times 10^{22}$ kg.

  **Partie A. La Station spatiale internationale**

  1. Donner l’expression de la valeur de la force d’attraction gravitationnelle exercée par la Terre sur l’ISS, en fonction de $G$, $M_\mathrm{T}$, $m$, $R_\mathrm{T}$ et $h$.
  2. Calculer sa valeur.
  3. Calculer la valeur du champ de gravitation terrestre à l’altitude de l’ISS. Retrouver la valeur de la force de la question 2.
  4. Quel serait le poids de l’ISS au sol ($g = 9,81$ N·kg⁻¹) ? Comparer.

  **Partie B. Le satellite géostationnaire**

  5. Calculer la valeur du champ de gravitation terrestre à l’altitude du satellite géostationnaire, puis la force exercée par la Terre sur ce satellite.
  6. Par combien le champ est-il divisé entre le sol et l’orbite géostationnaire ? Retrouver ce résultat en comparant les distances au centre de la Terre.

  **Partie C. L’influence de la Lune**

  7. Quand l’ISS se trouve entre la Terre et la Lune, elle est à environ $3,77 \times 10^{8}$ m du centre de la Lune. Calculer la force exercée par la Lune sur l’ISS. Peut-on la négliger devant celle de la Terre ?

indices:
  - |
    La distance à prendre en compte est la distance entre les **centres**, $d = R_\mathrm{T} + h$, en mètres.
  - |
    $F = m\,\mathcal{G}$ : la force est le produit de la masse par la valeur du champ.

correction: |
  > **1. Démarche.** On applique la loi de la gravitation avec la distance entre le centre de la Terre et l’ISS.

  $$
  F = G\,\frac{M_\mathrm{T}\,m}{(R_\mathrm{T} + h)^2}
  $$

  > **2. Démarche.** On calcule la distance au centre en mètres, puis la force.

  $d = 6,37 \times 10^{6} + 4,00 \times 10^{5} = 6,77 \times 10^{6}$ m.

  $$
  F = 6,67 \times 10^{-11} \times \frac{5,97 \times 10^{24} \times 4,2 \times 10^{5}}{(6,77 \times 10^{6})^2} \approx 3,6 \times 10^{6}\ \text{N}
  $$

  > **3. Démarche.** On calcule le champ à cette distance, puis on le multiplie par la masse.

  $$
  \mathcal{G} = G\,\frac{M_\mathrm{T}}{d^2} = 6,67 \times 10^{-11} \times \frac{5,97 \times 10^{24}}{(6,77 \times 10^{6})^2} \approx 8,69\ \text{N·kg}^{-1}
  $$

  $F = m\,\mathcal{G} \approx 4,2 \times 10^{5} \times 8,69 \approx 3,6 \times 10^{6}$ N : on retrouve la même valeur.

  > **4. Démarche.** On calcule $P = mg$ et on compare.

  $P = 4,2 \times 10^{5} \times 9,81 \approx 4,1 \times 10^{6}$ N. En orbite, la force d’attraction de la Terre vaut encore environ $\dfrac{8,69}{9,81} \approx 89$ % du poids au sol : l’ISS est loin d’échapper à la gravitation terrestre.

  > **5. Démarche.** Même méthode, avec $d' = R_\mathrm{T} + h'$.

  $d' = 6,37 \times 10^{6} + 3,58 \times 10^{7} \approx 4,22 \times 10^{7}$ m.

  $$
  \mathcal{G}' = 6,67 \times 10^{-11} \times \frac{5,97 \times 10^{24}}{(4,22 \times 10^{7})^2} \approx 0,224\ \text{N·kg}^{-1}
  $$

  $F' = m'\,\mathcal{G}' \approx 3,0 \times 10^{3} \times 0,224 \approx 6,7 \times 10^{2}$ N.

  > **6. Démarche.** On divise les deux valeurs du champ, puis on compare au carré du rapport des distances.

  $\dfrac{9,81}{0,224} \approx 44$ : le champ est divisé par environ $44$. Or la distance au centre est multipliée par $\dfrac{4,22 \times 10^{7}}{6,37 \times 10^{6}} \approx 6,6$, et $6,6^2 \approx 44$ : le champ varie bien comme l’inverse du carré de la distance.

  > **7. Démarche.** On applique la loi de la gravitation entre la Lune et l’ISS, puis on compare à la force exercée par la Terre.

  $$
  F_\mathrm{L} = 6,67 \times 10^{-11} \times \frac{7,35 \times 10^{22} \times 4,2 \times 10^{5}}{(3,77 \times 10^{8})^2} \approx 14\ \text{N}
  $$

  C’est environ $2,5 \times 10^{5}$ fois moins que la force exercée par la Terre : on peut la négliger.

  **À retenir.** Dans la loi de la gravitation, la distance est celle entre les centres. Le champ de gravitation d’un astre diminue avec l’altitude, comme l’inverse du carré de la distance au centre, mais il reste important en orbite basse.
---
