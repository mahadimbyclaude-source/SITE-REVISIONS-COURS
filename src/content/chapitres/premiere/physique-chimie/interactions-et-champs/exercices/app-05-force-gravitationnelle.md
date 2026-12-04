---
titre: Calculer une force gravitationnelle
type: application
notion: Gravitation universelle
difficulte: Facile
ordre: 5

enonce: |
  Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; masse de la Terre $M_\mathrm{T} = 5,97 \times 10^{24}$ kg ; rayon de la Terre $R_\mathrm{T} = 6,37 \times 10^{3}$ km ; masse du Soleil $M_\mathrm{S} = 1,99 \times 10^{30}$ kg ; distance Terre-Soleil $d_\mathrm{TS} = 1,50 \times 10^{8}$ km.

  1. Calculer la force d’attraction gravitationnelle exercée par le Soleil sur la Terre.
  2. Calculer la force exercée par la Terre sur un élève de $60$ kg situé à sa surface. Comparer à son poids, $P = mg$ avec $g = 9,81$ N·kg⁻¹.
  3. Deux élèves de $60$ kg sont assis à $1,0$ m l’un de l’autre. Calculer la force gravitationnelle qu’ils exercent l’un sur l’autre. Pourquoi ne la ressentent-ils pas ?

indices:
  - |
    $F = G\,\dfrac{m_\mathrm{A}\,m_\mathrm{B}}{d^2}$, avec $d$ la distance entre les **centres**, en mètres.
  - |
    Pour un élève à la surface de la Terre, $d = R_\mathrm{T}$.

correction: |
  > **1. Démarche.** On convertit la distance en mètres, puis on applique la loi de la gravitation.

  $d_\mathrm{TS} = 1,50 \times 10^{8}$ km $= 1,50 \times 10^{11}$ m.

  $$
  F = G\,\frac{M_\mathrm{S}\,M_\mathrm{T}}{d_\mathrm{TS}^2} = 6,67 \times 10^{-11} \times \frac{1,99 \times 10^{30} \times 5,97 \times 10^{24}}{(1,50 \times 10^{11})^2} \approx 3,52 \times 10^{22}\ \text{N}
  $$

  > **2. Démarche.** La distance entre l’élève et le centre de la Terre est égale au rayon terrestre, que l’on convertit en mètres.

  $$
  F = G\,\frac{M_\mathrm{T}\,m}{R_\mathrm{T}^2} = 6,67 \times 10^{-11} \times \frac{5,97 \times 10^{24} \times 60}{(6,37 \times 10^{6})^2} \approx 589\ \text{N}
  $$

  Le poids vaut $P = 60 \times 9,81 \approx 589$ N : c’est la même valeur. Le poids d’un objet à la surface de la Terre est, en très bonne approximation, la force d’attraction gravitationnelle exercée par la Terre.

  > **3. Démarche.** On applique la même loi avec les masses des deux élèves.

  $$
  F = 6,67 \times 10^{-11} \times \frac{60 \times 60}{1,0^2} \approx 2,4 \times 10^{-7}\ \text{N}
  $$

  C’est environ $2 \times 10^{9}$ fois moins que leur poids : une force bien trop faible pour être perçue ou pour mettre les élèves en mouvement, compte tenu des frottements.

  **À retenir.** La force gravitationnelle n’est importante que si l’une des masses au moins est énorme, comme celle d’un astre. Le poids est la force d’attraction de la Terre.
---
